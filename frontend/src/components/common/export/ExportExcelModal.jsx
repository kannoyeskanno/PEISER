import { useEffect, useMemo, useState } from "react";
import { Download, FileSpreadsheet, X } from "lucide-react";

import ExportColumnSelector from "./ExportColumnSelector";
import ExportPreviewTable from "./ExportPreviewTable";
import { exportToExcel } from "./exportExcelUtils";

// Get only columns selected by default
const getDefaultSelectedColumns = (columns) =>
  columns.filter((column) => column.defaultSelected === true);

export default function ExportExcelModal({
  open,
  onClose,
  title = "Export to Excel",
  data = [],
  filteredData = [],
  columns = [],
  fileName = "export",
  sheetName = "Report",
  allowFilteredExport = false,
}) {
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [customFileName, setCustomFileName] = useState(fileName);
  const [includeFiltered, setIncludeFiltered] = useState(false);
  const [exportError, setExportError] = useState("");
  const [orderedColumns, setOrderedColumns] = useState(columns);

  // Initialize default columns whenever modal opens
  useEffect(() => {
    if (!open) return;

    setOrderedColumns(columns);
    setSelectedColumns(
      columns.filter((column) => column.defaultSelected === true),
    );
    setCustomFileName(fileName);
    setIncludeFiltered(false);
    setExportError("");
  }, [open, columns, fileName]);
  // Export data
  const exportData = useMemo(() => {
    return allowFilteredExport && includeFiltered ? filteredData : data;
  }, [allowFilteredExport, includeFiltered, filteredData, data]);

  // Toggle individual column
  const toggleColumn = (column) => {
    setSelectedColumns((current) => {
      const exists = current.some((item) => item.key === column.key);

      return exists
        ? current.filter((item) => item.key !== column.key)
        : [...current, column].sort(
            (a, b) =>
              columns.findIndex((item) => item.key === a.key) -
              columns.findIndex((item) => item.key === b.key),
          );
    });

    setExportError("");
  };

  // Select all columns
  const handleSelectAll = () => {
    setSelectedColumns(columns);
    setExportError("");
  };

  // Clear all columns
  const handleClearAll = () => {
    setSelectedColumns([]);
    setExportError("");
  };

  // Restore default columns
  const handleRestore = () => {
    setSelectedColumns(getDefaultSelectedColumns(columns));
    setCustomFileName(fileName);
    setExportError("");
  };
  const handleReorderColumns = (reorderedColumns) => {
    setColumns(reorderedColumns);

    setSelectedColumns((current) => {
      const selectedKeys = new Set(current.map((column) => column.key));

      return reorderedColumns.filter((column) => selectedKeys.has(column.key));
    });
  };
  // Export Excel
  const handleExport = () => {
    try {
      setExportError("");

      if (selectedColumns.length === 0) {
        throw new Error("Please select at least one column.");
      }

      if (!customFileName.trim()) {
        throw new Error("Please enter a file name.");
      }

      exportToExcel({
        data: exportData,
        columns: selectedColumns,
        fileName: customFileName,
        sheetName,
      });
    } catch (error) {
      setExportError(error.message || "Unable to generate Excel file.");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-2 sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-[calc(100dvh-32px)] w-full max-w-[96vw] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-peso-50 text-peso-700">
              <FileSpreadsheet size={21} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-gray-900">
                {title}
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                Customize the columns before downloading your report.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close export modal"
          >
            <X size={20} />
          </button>
        </div>
        {/* MAIN CONTENT */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="flex min-h-0 flex-col border-b border-gray-200 lg:border-b-0 lg:border-r">
            <div className="border-b border-gray-200 px-5 py-4">
              <label
                htmlFor="export-file-name"
                className="mb-2 block text-xs font-semibold text-gray-700"
              >
                File name
              </label>

              <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 focus-within:border-peso-500 focus-within:ring-2 focus-within:ring-peso-100">
                <input
                  id="export-file-name"
                  type="text"
                  value={customFileName}
                  onChange={(event) => setCustomFileName(event.target.value)}
                  placeholder="Enter file name"
                  className="min-w-0 flex-1 border-0 px-3 py-2.5 text-sm text-gray-800 outline-none focus:ring-0"
                />

                <span className="border-l border-gray-200 bg-gray-50 px-3 py-2.5 text-xs text-gray-500">
                  .xlsx
                </span>
              </div>
            </div>

            {allowFilteredExport && (
              <div className="border-b border-gray-200 px-5 py-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={includeFiltered}
                    onChange={(event) =>
                      setIncludeFiltered(event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-peso-600 focus:ring-peso-500"
                  />

                  <span>
                    <span className="block text-sm font-medium text-gray-800">
                      Export filtered results only
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">
                      {filteredData.length.toLocaleString()} filtered records
                      available.
                    </span>
                  </span>
                </label>
              </div>
            )}

            {/* COLUMN SELECTOR */}
            <div className="min-h-0 flex-1">
              <ExportColumnSelector
                columns={orderedColumns}
                selectedColumns={selectedColumns}
                onToggleColumn={toggleColumn}
                onSelectAll={() => setSelectedColumns(orderedColumns)}
                onClearAll={() => setSelectedColumns([])}
                onRestore={handleRestore}
                onReorderColumns={(reordered) => {
                  setOrderedColumns(reordered);

                  setSelectedColumns((current) => {
                    const selectedKeys = new Set(
                      current.map((column) => column.key),
                    );

                    return reordered.filter((column) =>
                      selectedKeys.has(column.key),
                    );
                  });
                }}
              />
            </div>
          </div>
          {/* RIGHT PREVIEW PANEL */}
          <div className="flex min-h-0 flex-col bg-white">
            <ExportPreviewTable data={exportData} columns={selectedColumns} />
          </div>
        </div>
        {/* FOOTER */}
        <div className="flex shrink-0 flex-col gap-3 border-t border-gray-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            {exportError ? (
              <p className="text-xs font-medium text-red-600">{exportError}</p>
            ) : (
              <p className="text-xs text-gray-500">
                {exportData.length.toLocaleString()} records ·{" "}
                {selectedColumns.length} columns selected
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleExport}
              disabled={exportData.length === 0 || selectedColumns.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-peso-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-peso-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download size={16} />
              Download Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
