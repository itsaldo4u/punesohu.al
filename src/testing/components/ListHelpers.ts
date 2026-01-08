// src/components/lists/ListHelpers.ts
export const getName = (name: string | Record<string, any>) => {
  if (typeof name === "string") return name;
  if (typeof name === "object" && name !== null) {
    // merr vlerën e parë të objektit nëse është objekt
    return Object.values(name)[0] ?? "";
  }
  return "";
};
