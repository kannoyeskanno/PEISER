export const toUpperCaseDeep = (value) => {
  if (typeof value === "string") return value.toUpperCase();

  if (Array.isArray(value)) {
    return value.map(toUpperCaseDeep);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [
        key,
        toUpperCaseDeep(val),
      ]),
    );
  }

  return value;
};