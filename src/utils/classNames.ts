export type ClassValue = string | number | false | null | undefined;

export const classNames = (...values: ClassValue[]) =>
  values.filter(Boolean).join(" ");
