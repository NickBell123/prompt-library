import { Prompt } from "./types";

const STORAGE_KEY = "prompt-library";
const STORAGE_VERSION = 1;

export type Theme = "light" | "dark";

interface StoredData {
  version: number;
  prompts: Prompt[];
  theme: Theme;
}

function getDefaultData(): StoredData {
  return {
    version: STORAGE_VERSION,
    prompts: [],
    theme: "light",
  };
}

function loadData(): StoredData {
  if (typeof window === "undefined") {
    return getDefaultData();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultData();
    }

    const parsed = JSON.parse(raw) as Partial<StoredData>;

    // Version check for future migrations
    if (parsed.version !== STORAGE_VERSION) {
      // Placeholder for migration logic
      return getDefaultData();
    }

    return {
      version: STORAGE_VERSION,
      prompts: Array.isArray(parsed.prompts) ? parsed.prompts : [],
      theme: parsed.theme === "dark" ? "dark" : "light",
    };
  } catch {
    return getDefaultData();
  }
}

function saveData(data: StoredData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function normalizePrompt(prompt: Prompt): Prompt {
  return {
    ...prompt,
    tags: Array.isArray(prompt.tags)
      ? prompt.tags.filter((tag): tag is string => typeof tag === "string")
      : [],
    isFavorite: Boolean(prompt.isFavorite),
  };
}

// Public API - all localStorage access goes through here
export function hasStoredData(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) !== null;
}

export function loadPrompts(): Prompt[] {
  return loadData().prompts.map(normalizePrompt);
}

export function savePrompts(prompts: Prompt[]): void {
  const data = loadData();
  data.prompts = prompts;
  saveData(data);
}

export function loadTheme(): Theme {
  return loadData().theme;
}

export function saveTheme(theme: Theme): void {
  const data = loadData();
  data.theme = theme;
  saveData(data);
}

export { STORAGE_VERSION };
