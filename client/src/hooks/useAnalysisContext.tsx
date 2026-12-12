import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AnalysisHistoryItem,
  AnalysisRequestPayload,
  AnalysisResult,
  ApiHealthStatus,
  CommunicationFormState,
  SavedReport,
  TestCaseValidationRecord,
} from '../types';
import { EMPTY_FORM_STATE } from '../data/formOptions';
import {
  analyzeCommunicationRequest,
  ApiClientError,
  fetchApiHealth,
} from '../services/api';
import {
  loadAnalysisHistory,
  loadSavedReports,
  loadTestValidations,
  persistAnalysisHistory,
  persistSavedReports,
  persistTestValidations,
  resolveFormFieldValues,
} from '../utils/storage';

type AnalysisStatus = 'idle' | 'loading' | 'success' | 'error';

interface ActiveTestCaseMeta {
  testCaseId: string;
  title: string;
}

interface AnalysisContextValue {
  formState: CommunicationFormState;
  setFormState: React.Dispatch<React.SetStateAction<CommunicationFormState>>;
  lastSubmittedPayload: AnalysisRequestPayload | null;
  analysisStatus: AnalysisStatus;
  analysisResult: AnalysisResult | null;
  analysisError: string | null;
  analysisErrorCode: string | null;
  analysisModel: string;
  analysisGeneratedAt: string | null;
  isSubmitting: boolean;
  savedReports: SavedReport[];
  analysisHistory: AnalysisHistoryItem[];
  testValidations: Record<string, TestCaseValidationRecord>;
  activeTestCase: ActiveTestCaseMeta | null;
  apiHealth: ApiHealthStatus | null;
  refreshApiHealth: () => Promise<void>;
  submitAnalysis: (overrideForm?: CommunicationFormState, testMeta?: ActiveTestCaseMeta | null) => Promise<void>;
  retryAnalysis: () => Promise<void>;
  loadFormState: (state: CommunicationFormState, testMeta?: ActiveTestCaseMeta | null) => void;
  resetForm: () => void;
  saveCurrentReport: () => SavedReport | null;
  deleteSavedReport: (id: string) => void;
  openSavedReport: (report: SavedReport) => void;
  isCurrentResultSaved: boolean;
  updateTestValidation: (
    testCaseId: string,
    patch: Partial<TestCaseValidationRecord>
  ) => void;
}

const AnalysisContext = createContext<AnalysisContextValue | undefined>(undefined);

export const AnalysisProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [formState, setFormState] = useState<CommunicationFormState>(EMPTY_FORM_STATE);
  const [lastSubmittedPayload, setLastSubmittedPayload] =
    useState<AnalysisRequestPayload | null>(null);
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>('idle');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisErrorCode, setAnalysisErrorCode] = useState<string | null>(null);
  const [analysisModel, setAnalysisModel] = useState<string>('');
  const [analysisGeneratedAt, setAnalysisGeneratedAt] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [currentReportId, setCurrentReportId] = useState<string | null>(null);

  const [savedReports, setSavedReports] = useState<SavedReport[]>(() => loadSavedReports());
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisHistoryItem[]>(() =>
    loadAnalysisHistory()
  );
  const [testValidations, setTestValidations] = useState<
    Record<string, TestCaseValidationRecord>
  >(() => loadTestValidations());
  const [activeTestCase, setActiveTestCase] = useState<ActiveTestCaseMeta | null>(null);
  const [apiHealth, setApiHealth] = useState<ApiHealthStatus | null>(null);

  const refreshApiHealth = useCallback(async () => {
    try {
      const health = await fetchApiHealth();
      setApiHealth(health);
    } catch {
      setApiHealth(null);
    }
  }, []);

  useEffect(() => {
    void refreshApiHealth();
  }, [refreshApiHealth]);

  const updateTestValidation = useCallback(
    (testCaseId: string, patch: Partial<TestCaseValidationRecord>) => {
      setTestValidations((prev) => {
        const existing = prev[testCaseId] || {
          testCaseId,
          recommendedTool: '',
          recommendationReason: '',
          actualAiOutput: '',
          validationStatus: 'Pending' as const,
          reviewerNotes: '',
        };
        const updated: Record<string, TestCaseValidationRecord> = {
          ...prev,
          [testCaseId]: {
            ...existing,
            ...patch,
          },
        };
        persistTestValidations(updated);
        return updated;
      });
    },
    []
  );

  const executeAnalysis = useCallback(
    async (
      payload: AnalysisRequestPayload,
      testMeta: ActiveTestCaseMeta | null
    ) => {
      setIsSubmitting(true);
      setAnalysisStatus('loading');
      setAnalysisError(null);
      setAnalysisErrorCode(null);
      setAnalysisResult(null);
      setCurrentReportId(null);

      try {
        const response = await analyzeCommunicationRequest(payload);
        setAnalysisResult(response.analysis);
        setAnalysisModel(response.model);
        setAnalysisGeneratedAt(response.generatedAt);
        setAnalysisStatus('success');

        const topTool = response.analysis.recommendedTools[0];
        const historyItem: AnalysisHistoryItem = {
          id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          createdAt: response.generatedAt,
          communicationType: response.analysis.communicationType,
          audience: response.analysis.audience,
          purpose: response.analysis.purpose,
          confidentialityLevel: response.analysis.confidentialityLevel,
          topTool: topTool?.toolName || 'N/A',
          topScore: topTool?.suitabilityScore || 0,
        };

        setAnalysisHistory((prev) => {
          const next = [historyItem, ...prev].slice(0, 50);
          persistAnalysisHistory(next);
          return next;
        });

        // If running a test scenario, record actual AI output without auto-marking as Pass
        if (testMeta?.testCaseId) {
          updateTestValidation(testMeta.testCaseId, {
            recommendedTool: topTool?.toolName || '',
            recommendationReason: topTool?.reason || '',
            actualAiOutput: response.analysis.finalRecommendation || response.analysis.requestSummary,
            lastRunAt: response.generatedAt,
          });
        }
      } catch (err) {
        setAnalysisStatus('error');
        if (err instanceof ApiClientError) {
          setAnalysisErrorCode(err.code);
          setAnalysisError(err.message);
        } else if (err instanceof Error) {
          setAnalysisErrorCode('NETWORK_ERROR');
          setAnalysisError(err.message);
        } else {
          setAnalysisErrorCode('UNKNOWN_ERROR');
          setAnalysisError('An unexpected error occurred while analysing the request.');
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [updateTestValidation]
  );

  const submitAnalysis = useCallback(
    async (
      overrideForm?: CommunicationFormState,
      testMeta?: ActiveTestCaseMeta | null
    ) => {
      if (isSubmitting) return;
      const targetForm = overrideForm || formState;
      if (overrideForm) {
        setFormState(overrideForm);
      }
      const nextTestMeta = testMeta !== undefined ? testMeta : activeTestCase;
      if (testMeta !== undefined) {
        setActiveTestCase(testMeta);
      }
      const resolved = resolveFormFieldValues(targetForm);
      setLastSubmittedPayload(resolved);
      await executeAnalysis(resolved, nextTestMeta);
    },
    [isSubmitting, formState, activeTestCase, executeAnalysis]
  );

  const retryAnalysis = useCallback(async () => {
    if (isSubmitting) return;
    const payload = lastSubmittedPayload || resolveFormFieldValues(formState);
    await executeAnalysis(payload, activeTestCase);
  }, [isSubmitting, lastSubmittedPayload, formState, activeTestCase, executeAnalysis]);

  const loadFormState = useCallback(
    (state: CommunicationFormState, testMeta: ActiveTestCaseMeta | null = null) => {
      setFormState(state);
      setActiveTestCase(testMeta);
    },
    []
  );

  const resetForm = useCallback(() => {
    setFormState(EMPTY_FORM_STATE);
    setActiveTestCase(null);
  }, []);

  const saveCurrentReport = useCallback((): SavedReport | null => {
    if (!analysisResult) return null;
    if (currentReportId) {
      const existing = savedReports.find((r) => r.id === currentReportId);
      if (existing) return existing;
    }

    const resolved = lastSubmittedPayload || resolveFormFieldValues(formState);
    const report: SavedReport = {
      id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: analysisGeneratedAt || new Date().toISOString(),
      formState: { ...formState },
      resolvedPayload: resolved,
      result: analysisResult,
      model: analysisModel || 'Gemini',
    };

    setSavedReports((prev) => {
      const next = [report, ...prev];
      persistSavedReports(next);
      return next;
    });
    setCurrentReportId(report.id);
    return report;
  }, [
    analysisResult,
    currentReportId,
    savedReports,
    lastSubmittedPayload,
    formState,
    analysisGeneratedAt,
    analysisModel,
  ]);

  const deleteSavedReport = useCallback(
    (id: string) => {
      setSavedReports((prev) => {
        const next = prev.filter((r) => r.id !== id);
        persistSavedReports(next);
        return next;
      });
      if (currentReportId === id) {
        setCurrentReportId(null);
      }
    },
    [currentReportId]
  );

  const openSavedReport = useCallback((report: SavedReport) => {
    setFormState(report.formState);
    setLastSubmittedPayload(report.resolvedPayload);
    setAnalysisResult(report.result);
    setAnalysisModel(report.model);
    setAnalysisGeneratedAt(report.createdAt);
    setAnalysisStatus('success');
    setAnalysisError(null);
    setAnalysisErrorCode(null);
    setCurrentReportId(report.id);
    setActiveTestCase(null);
  }, []);

  const isCurrentResultSaved = Boolean(
    currentReportId && savedReports.some((r) => r.id === currentReportId)
  );

  return (
    <AnalysisContext.Provider
      value={{
        formState,
        setFormState,
        lastSubmittedPayload,
        analysisStatus,
        analysisResult,
        analysisError,
        analysisErrorCode,
        analysisModel,
        analysisGeneratedAt,
        isSubmitting,
        savedReports,
        analysisHistory,
        testValidations,
        activeTestCase,
        apiHealth,
        refreshApiHealth,
        submitAnalysis,
        retryAnalysis,
        loadFormState,
        resetForm,
        saveCurrentReport,
        deleteSavedReport,
        openSavedReport,
        isCurrentResultSaved,
        updateTestValidation,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
};

export function useAnalysisContext(): AnalysisContextValue {
  const ctx = useContext(AnalysisContext);
  if (!ctx) {
    throw new Error('useAnalysisContext must be used inside AnalysisProvider');
  }
  return ctx;
}
