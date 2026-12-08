import { useState } from "react";
import { Check, GripVertical, RotateCcw } from "lucide-react";

export default function ExportColumnSelector({
  columns,
  selectedColumns,
  onToggleColumn,
  onSelectAll,
  onClearAll,
  onRestore,
  onReorderColumns,
}) {
  const [draggedKey, setDraggedKey] = useState(null);
  const [dragOverKey, setDragOverKey] = useState(null);

  const selectedCount = selectedColumns.length;

  const handleDragStart = (event, column) => {
    setDraggedKey(column.key);

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", column.key);
  };

  const handleDragOver = (event, column) => {
    event.preventDefault();

    if (draggedKey && draggedKey !== column.key) {
      setDragOverKey(column.key);
    }
  };

  const handleDrop = (event, targetColumn) => {
    event.preventDefault();

    const sourceKey = draggedKey || event.dataTransfer.getData("text/plain");

    if (!sourceKey || sourceKey === targetColumn.key) {
      handleDragEnd();
      return;
    }

    const reorderedColumns = [...columns];

    const sourceIndex = reorderedColumns.findIndex(
      (column) => column.key === sourceKey,
    );

    const targetIndex = reorderedColumns.findIndex(
      (column) => column.key === targetColumn.key,
    );

    if (sourceIndex === -1 || targetIndex === -1) {
      handleDragEnd();
      return;
    }

    const [movedColumn] = reorderedColumns.splice(sourceIndex, 1);

    reorderedColumns.splice(targetIndex, 0, movedColumn);

    onReorderColumns?.(reorderedColumns);

    handleDragEnd();
  };

  const handleDragEnd = () => {
    setDraggedKey(null);
    setDragOverKey(null);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-gray-200 px-5 py-4">
        <h3 className="text-sm font-semibold text-gray-900">Export columns</h3>

        <p className="mt-1 text-xs text-gray-500">
          Choose the fields to export. Drag columns to arrange their order.
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600">
            {selectedCount} of {columns.length} selected
          </span>

          <button
            type="button"
            onClick={onRestore}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-peso-700 transition hover:text-peso-900"
          >
            <RotateCcw size={13} />
            Restore default
          </button>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Select all
          </button>

          <button
            type="button"
            onClick={onClearAll}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3">
        <div className="space-y-1">
          {columns.map((column) => {
            const checked = selectedColumns.some(
              (item) => item.key === column.key,
            );

            const isDragging = draggedKey === column.key;
            const isDragOver = dragOverKey === column.key;

            return (
              <div
                key={column.key}
                draggable
                onDragStart={(event) => handleDragStart(event, column)}
                onDragOver={(event) => handleDragOver(event, column)}
                onDrop={(event) => handleDrop(event, column)}
                onDragEnd={handleDragEnd}
                className={`group flex cursor-grab items-center gap-2 rounded-lg border px-2 py-2.5 transition active:cursor-grabbing ${
                  isDragging
                    ? "border-peso-300 bg-peso-50 opacity-50"
                    : isDragOver
                      ? "border-peso-400 bg-peso-50"
                      : "border-transparent hover:border-gray-200 hover:bg-gray-50"
                }`}
              >
                <span
                  className="shrink-0 cursor-grab text-gray-400 transition group-hover:text-gray-600 active:cursor-grabbing"
                  title="Drag to reorder"
                >
                  <GripVertical size={17} />
                </span>

                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleColumn(column)}
                    onClick={(event) => event.stopPropagation()}
                    className="h-4 w-4 shrink-0 rounded border-gray-300 text-peso-600 focus:ring-peso-500"
                  />

                  <span className="min-w-0 flex-1 text-sm text-gray-700">
                    {column.label}
                  </span>
                </label>

                {checked && (
                  <Check size={15} className="shrink-0 text-peso-600" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-gray-200 px-5 py-3">
        <p className="text-xs text-gray-500">
          Unselected columns will not be included in the downloaded file. Drag
          the handle to change the Excel column order.
        </p>
      </div>
    </div>
  );
}
