type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassArray

type ClassDictionary = Record<string, boolean | null | undefined>
type ClassArray = ClassValue[]

function classNames(input: ClassValue): string {
  if (!input) return ""
  if (typeof input === "string" || typeof input === "number") {
    return String(input)
  }
  if (Array.isArray(input)) {
    return input.map(classNames).filter(Boolean).join(" ")
  }
  return Object.entries(input)
    .filter(([, value]) => Boolean(value))
    .map(([key]) => key)
    .join(" ")
}

export function cn(...inputs: ClassValue[]) {
  return inputs.map(classNames).filter(Boolean).join(" ")
}

export function formatNumber(value: number | string): string {
  return Number(value).toLocaleString("pt-BR")
}
