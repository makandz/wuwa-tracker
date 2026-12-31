import { createTrackerDocument, type TrackerData } from "./documents";

export {
  createTrackerDocument,
  DEFAULT_TRACKER_PREFERENCES,
  parseTrackerDocument,
} from "./documents";
export type {
  ParsedImportedTrackerData,
  TrackerData,
  TrackerDocument,
  TrackerPreferences,
} from "./documents";
export { parseImportedTrackerData } from "./imports";
export { CURRENT_SCHEMA_VERSION } from "./keys";
export {
  hasNewerTrackerDocumentRevision,
  readStoredTrackerDocument,
  restoreStoredTrackerDocument,
  TrackerStorageRevisionConflictError,
  writeStoredTrackerDocument,
  writeStoredTrackerDocumentWithRevisionGuard,
} from "./recovery";
export type { ReadTrackerDocumentResult, TrackerStorageStatus } from "./recovery";

/**
 * Downloads a complete validated unified save as JSON.
 * @param data - The full save, including fields retained for compatibility.
 */
export function exportTrackerData(data: TrackerData) {
  const document = createTrackerDocument(data);
  const blob = new Blob([JSON.stringify(document, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = window.document.createElement("a");

  link.href = url;
  link.download = `wuwa-tracker-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
