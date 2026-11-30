import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function combineClassNames(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export { combineClassNames as cn }
