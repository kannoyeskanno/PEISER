    import * as XLSX from "xlsx-js-style";

    // --------------------------------------------------
    // EXCEL STYLES
    // --------------------------------------------------

    const FONT = {
    name: "Arial",
    sz: 10,
    color: { rgb: "333333" },
    };

    const HEADER_STYLE = {
    font: {
        name: "Arial",
        sz: 10,
        bold: true,
        color: { rgb: "333333" },
    },
    alignment: {
        horizontal: "center",
        vertical: "center",
        wrapText: true,
    },
    border: {
        bottom: {
        style: "thin",
        color: { rgb: "D1D5DB" },
        },
    },
    };

    const DATA_STYLE = {
    font: FONT,
    alignment: {
        horizontal: "left",
        vertical: "center",
        wrapText: true,
        indent: 1,
    },
    border: {
        bottom: {
        style: "hair",
        color: { rgb: "D9E1F2" },
        },
    },
    };

    export const formatExportValue = (value) => {
    if (value === null || value === undefined || value === "") {
        return "";
    }

    if (typeof value === "boolean") {
        return value ? "Yes" : "No";
    }

    if (value instanceof Date) {
        return Number.isNaN(value.getTime())
        ? ""
        : value.toLocaleDateString("en-PH");
    }

    if (Array.isArray(value)) {
        return value
        .map((item) => formatExportValue(item))
        .filter(Boolean)
        .join(", ");
    }

    if (typeof value === "object") {
        return Object.entries(value)
        .filter(([, item]) => item !== null && item !== undefined && item !== "")
        .map(([key, item]) => {
            const label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (character) => character.toUpperCase());

            return `${label}: ${formatExportValue(item)}`;
        })
        .join("; ");
    }

    return String(value);
    };

    // --------------------------------------------------
    // NESTED FIELD ACCESS
    // --------------------------------------------------

    export const getExportValue = (record, column) => {
    if (typeof column.accessor === "function") {
        return column.accessor(record);
    }

    if (!column.accessor) {
        return "";
    }

    return column.accessor
        .split(".")
        .reduce((current, key) => current?.[key], record);
    };

    // --------------------------------------------------
    // EXPORT ROW MAPPING
    // --------------------------------------------------

    export const mapExportRows = (data, columns) => {
    return data.map((record) => {
        const row = {};

        columns.forEach((column) => {
        row[column.label] = formatExportValue(getExportValue(record, column));
        });

        return row;
    });
    };

    // --------------------------------------------------
    // COLUMN ALIGNMENT
    // --------------------------------------------------

    const isCenteredColumn = (label) => {
    const normalized = label.toLowerCase().trim();

    return (
        normalized.includes("date") ||
        normalized === "sex" ||
        normalized === "gender"
    );
    };

    // --------------------------------------------------
    // COLUMN WIDTH
    // --------------------------------------------------

    const getColumnWidth = (label, values) => {
    const normalized = label.toLowerCase().trim();

    if (normalized.includes("date")) {
        return { wch: 19 };
    }

    if (normalized === "sex" || normalized === "gender") {
        return { wch: 12 };
    }

    if (normalized.includes("email")) {
        return { wch: 30 };
    }

    if (
        normalized.includes("remarks") ||
        normalized.includes("address") ||
        normalized.includes("experience") ||
        normalized.includes("skills") ||
        normalized.includes("disability") ||
        normalized.includes("position")
    ) {
        return { wch: 30 };
    }

    const longestValue = Math.max(
        label.length,
        ...values.map((value) => String(value ?? "").length),
    );

    return {
        wch: Math.min(Math.max(longestValue + 3, 14), 35),
    };
    };

    // --------------------------------------------------
    // ROW HEIGHT
    // --------------------------------------------------

    const getRowHeight = (row, columns) => {
    let maxLines = 1;

    columns.forEach((column) => {
        const value = String(row[column.label] ?? "");
        const width = getColumnWidth(column.label, [value]).wch;

        const estimatedLines = Math.ceil(value.length / Math.max(width - 3, 1));

        maxLines = Math.max(maxLines, estimatedLines);
    });

    return {
        hpt: Math.min(Math.max(maxLines * 15 + 10, 23), 90),
    };
    };

    // --------------------------------------------------
    // EXCEL FILE GENERATION
    // --------------------------------------------------

    export const exportToExcel = ({
    data,
    columns,
    fileName = "export",
    sheetName = "Report",
    }) => {
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error("There are no records to export.");
    }

    if (!Array.isArray(columns) || columns.length === 0) {
        throw new Error("Please select at least one column.");
    }

    const rows = mapExportRows(data, columns);

    // Generate worksheet with headers
    const worksheet = XLSX.utils.json_to_sheet(rows, {
        header: columns.map((column) => column.label),
    });

    const range = XLSX.utils.decode_range(worksheet["!ref"]);

    // --------------------------------------------------
    // APPLY CELL FORMATTING
    // --------------------------------------------------

    for (let rowIndex = range.s.r; rowIndex <= range.e.r; rowIndex++) {
        for (let colIndex = range.s.c; colIndex <= range.e.c; colIndex++) {
        const cellAddress = XLSX.utils.encode_cell({
            r: rowIndex,
            c: colIndex,
        });

        const cell = worksheet[cellAddress];

        if (!cell) continue;

        // Header row
        if (rowIndex === 0) {
            cell.s = HEADER_STYLE;
            continue;
        }

        const column = columns[colIndex];

        const centered = isCenteredColumn(column.label);

        cell.s = {
            ...DATA_STYLE,
            alignment: {
            ...DATA_STYLE.alignment,
            horizontal: centered ? "center" : "left",
            indent: centered ? 0 : 1,
            },
        };
        }
    }

    // --------------------------------------------------
    // COLUMN WIDTHS
    // --------------------------------------------------

    worksheet["!cols"] = columns.map((column) => {
        const values = rows.map((row) => row[column.label] ?? "");

        return getColumnWidth(column.label, values);
    });

    // --------------------------------------------------
    // ROW HEIGHTS
    // --------------------------------------------------

    worksheet["!rows"] = [
        { hpt: 36 },
        ...rows.map((row) => getRowHeight(row, columns)),
    ];

    // --------------------------------------------------
    // FREEZE HEADER ROW
    // --------------------------------------------------

    worksheet["!freeze"] = {
        xSplit: 0,
        ySplit: 1,
        topLeftCell: "A2",
        activePane: "bottomLeft",
        state: "frozen",
    };

    // --------------------------------------------------
    // AUTO FILTER
    // --------------------------------------------------

    worksheet["!autofilter"] = {
        ref: XLSX.utils.encode_range({
        s: { r: 0, c: 0 },
        e: {
            r: rows.length,
            c: columns.length - 1,
        },
        }),
    };

    // --------------------------------------------------
    // WORKBOOK GENERATION
    // --------------------------------------------------

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName.slice(0, 31));

    const safeFileName = fileName
        .trim()
        .replace(/[<>:"/\\|?*]+/g, "-")
        .replace(/\s+/g, "-");

    XLSX.writeFile(workbook, `${safeFileName || "export"}.xlsx`);
    };
