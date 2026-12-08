import { Eye } from "lucide-react";
import { formatExportValue, getExportValue } from "./exportExcelUtils";

export default function ExportPreviewTable({ data, columns }) {
  const previewRows =
    data.length <= 6 ? data : [...data.slice(0, 3), null, ...data.slice(-3)];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Excel preview</h3>

          <p className="mt-1 text-xs text-gray-500">
            Preview of the selected columns and sample records.
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-600">
          <Eye size={13} />
          Preview
        </div>
      </div>

      {columns.length === 0 ? (
        <div className="flex flex-1 items-center justify-center p-8 text-center">
          <div>
            <p className="text-sm font-medium text-gray-700">
              No columns selected
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Select at least one column to preview your export.
            </p>
          </div>
        </div>
      ) : data.length === 0 ? (
        <div className="flex flex-1 items-center justify-center p-8 text-center">
          <p className="text-sm text-gray-500">
            No records available for preview.
          </p>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-auto">
          <table className="min-w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 bg-gray-100">
              <tr>
                <th className="whitespace-nowrap border-b border-r border-gray-200 px-3 py-3 font-semibold text-gray-600">
                  #
                </th>

                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="min-w-36 whitespace-nowrap border-b border-r border-gray-200 px-3 py-3 font-semibold text-gray-700"
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {previewRows.map((record, index) => {
                if (record === null) {
                  return (
                    <tr key="preview-gap">
                      <td
                        colSpan={columns.length + 1}
                        className="border-b border-gray-200 bg-gray-50 px-3 py-3 text-center text-xs text-gray-400"
                      >
                        ···
                        <span className="mx-2">
                          Additional records not shown
                        </span>
                        ···
                      </td>
                    </tr>
                  );
                }

                const originalIndex =
                  data.length <= 6
                    ? index
                    : index < 3
                      ? index
                      : data.length - 3 + (index - 4);
                return (
                  <tr
                    key={`${record._id || "record"}-${originalIndex}`}
                    className="hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap border-b border-r border-gray-100 px-3 py-3 text-gray-400">
                      {originalIndex + 1}
                    </td>

                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className="max-w-64 border-b border-r border-gray-100 px-3 py-3 text-gray-600"
                      >
                        <div
                          className="max-h-20 min-w-32 overflow-hidden text-ellipsis"
                          title={formatExportValue(
                            getExportValue(record, column),
                          )}
                        >
                          {formatExportValue(
                            getExportValue(record, column),
                          ) || <span className="text-gray-300">—</span>}
                        </div>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="border-t border-gray-200 px-5 py-3">
        <p className="text-xs text-gray-500">
          Showing a sample of {Math.min(data.length, 6)} out of{" "}
          {data.length.toLocaleString()} records.
        </p>
      </div>
    </div>
  );
}
