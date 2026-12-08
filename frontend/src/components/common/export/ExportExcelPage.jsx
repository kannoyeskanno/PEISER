import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Download, FileSpreadsheet } from "lucide-react";

import ExportColumnSelector from "./ExportColumnSelector";
import ExportPreviewTable from "./ExportPreviewTable";
import { exportToExcel } from "./exportExcelUtils";

const getDefaultSelectedColumns = (columns) =>
  columns.filter((column) => column.defaultSelected === true);

export default function ExportExcelPage({
  onBack,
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

  useEffect(() => {
    setOrderedColumns(columns);
    setSelectedColumns(getDefaultSelectedColumns(columns));
    setCustomFileName(fileName);
    setIncludeFiltered(false);
    setExportError("");
  }, [columns, fileName]);

  const exportData = useMemo(
    () => (allowFilteredExport && includeFiltered ? filteredData : data),
    [allowFilteredExport, includeFiltered, filteredData, data],
  );

  const toggleColumn = (column) => {
    setSelectedColumns((current) => {
      const exists = current.some((item) => item.key === column.key);

      if (exists) {
        return current.filter((item) => item.key !== column.key);
      }

      return orderedColumns.filter(
        (item) =>
          item.key === column.key ||
          current.some((selected) => selected.key === item.key),
      );
    });

    setExportError("");
  };

  const handleSelectAll = () => {
    setSelectedColumns(orderedColumns);
    setExportError("");
  };

  const handleClearAll = () => {
    setSelectedColumns([]);
    setExportError("");
  };

  const handleRestore = () => {
    setOrderedColumns(columns);
    setSelectedColumns(getDefaultSelectedColumns(columns));
    setCustomFileName(fileName);
    setExportError("");
  };

  const handleReorderColumns = (reorderedColumns) => {
    setOrderedColumns(reorderedColumns);

    setSelectedColumns((current) => {
      const selectedKeys = new Set(current.map((column) => column.key));

      return reorderedColumns.filter((column) => selectedKeys.has(column.key));
    });
  };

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

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-30 flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Go back"
          >
            <ArrowLeft size={19} />
          </button>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-peso-50 text-peso-700">
            <FileSpreadsheet size={22} />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-slate-900">
              {title}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Configure your columns and preview your Excel report.
            </p>
          </div>
        </div>

        <span className="hidden rounded-lg bg-peso-50 px-3 py-2 text-xs font-semibold text-peso-700 sm:inline-flex">
          Excel Export
        </span>
      </header>

      {/* MAIN WORKSPACE */}
      <main className="mx-auto flex w-full max-w-[1800px] flex-1 flex-col p-4 sm:p-6 lg:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Export Configuration
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Select, arrange, and preview the columns included in your report.
            </p>
          </div>

          <p className="text-xs text-slate-500">
            {exportData.length.toLocaleString()} records available
          </p>
        </div>

        <div className="grid min-h-[650px] flex-1 grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* CONFIGURATION PANEL */}
          <aside className="flex min-h-[500px] flex-col border-b border-slate-200 lg:min-h-0 lg:border-b-0 lg:border-r">
            <div className="border-b border-slate-200 p-5">
              <label
                htmlFor="export-file-name"
                className="mb-2 block text-xs font-semibold text-slate-700"
              >
                File name
              </label>

              <div className="flex overflow-hidden rounded-lg border border-slate-300 focus-within:border-peso-500 focus-within:ring-2 focus-within:ring-peso-100">
                <input
                  id="export-file-name"
                  type="text"
                  value={customFileName}
                  onChange={(event) => setCustomFileName(event.target.value)}
                  placeholder="Enter file name"
                  className="min-w-0 flex-1 border-0 px-3 py-2.5 text-sm text-slate-800 outline-none focus:ring-0"
                />

                <span className="border-l border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-500">
                  .xlsx
                </span>
              </div>
            </div>

            {allowFilteredExport && (
              <div className="border-b border-slate-200 p-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={includeFiltered}
                    onChange={(event) =>
                      setIncludeFiltered(event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-peso-600 focus:ring-peso-500"
                  />

                  <span>
                    <span className="block text-sm font-medium text-slate-800">
                      Export filtered results only
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      {filteredData.length.toLocaleString()} filtered records
                      available.
                    </span>
                  </span>
                </label>
              </div>
            )}

            <div className="min-h-[400px] flex-1 lg:min-h-0">
              <ExportColumnSelector
                columns={orderedColumns}
                selectedColumns={selectedColumns}
                onToggleColumn={toggleColumn}
                onSelectAll={handleSelectAll}
                onClearAll={handleClearAll}
                onRestore={handleRestore}
                onReorderColumns={handleReorderColumns}
              />
            </div>
          </aside>

          {/* PREVIEW PANEL */}
          <section className="flex min-h-[500px] min-w-0 flex-col bg-white lg:min-h-0">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Report Preview
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Preview of the selected Excel columns.
                </p>
              </div>

              <span className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                {selectedColumns.length} columns
              </span>
            </div>

            <div className="min-h-0 flex-1">
              <ExportPreviewTable data={exportData} columns={selectedColumns} />
            </div>
          </section>
        </div>
      </main>

      {/* FIXED FOOTER */}
      <footer className="sticky bottom-0 z-30 flex shrink-0 flex-col gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          {exportError ? (
            <p className="text-xs font-medium text-red-600">{exportError}</p>
          ) : (
            <p className="text-xs text-slate-500">
              {exportData.length.toLocaleString()} records ·{" "}
              {selectedColumns.length} columns selected
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Back
          </button>

          <button
            type="button"
            onClick={handleExport}
            disabled={exportData.length === 0 || selectedColumns.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-peso-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-peso-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={16} />
            Download Excel
          </button>
        </div>
      </footer>
    </div>
  );
}
