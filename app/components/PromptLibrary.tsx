"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { samplePrompts } from "@/lib/sample-prompts";
import {
  hasStoredData,
  loadPrompts,
  loadTheme,
  savePrompts,
  saveTheme,
} from "@/lib/storage";
import { Prompt } from "@/lib/types";
import type { Theme } from "@/lib/storage";

function applyTheme(newTheme: Theme) {
  const root = document.documentElement;
  if (newTheme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export default function PromptLibrary() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [theme, setTheme] = useState<Theme>("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const isFirstRun = !hasStoredData();
    const storedPrompts = isFirstRun ? samplePrompts : loadPrompts();

    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating client-only localStorage state on mount
    setPrompts(storedPrompts);
    if (isFirstRun) {
      savePrompts(samplePrompts);
    }
    setTheme(loadTheme());
    setHydrated(true);
  }, []);

  useEffect(() => {
    applyTheme(theme);
    if (hydrated) {
      saveTheme(theme);
    }
  }, [theme, hydrated]);

  function toggleTheme() {
    setTheme((prev) => {
      const nextTheme = prev === "light" ? "dark" : "light";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
      return nextTheme;
    });
  }

  const filteredPrompts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return prompts;
    }

    return prompts.filter((prompt) => {
      const searchableText = [
        prompt.title,
        prompt.content,
        prompt.category,
        prompt.tags.join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [prompts, searchQuery]);

  function handleAddPrompt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      return;
    }

    const now = new Date().toISOString();
    const newPrompt: Prompt = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      content: trimmedContent,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      category: "Custom",
      isFavorite: false,
      createdAt: now,
      updatedAt: now,
    };

    const updated = [newPrompt, ...prompts];
    setPrompts(updated);
    savePrompts(updated);
    setTitle("");
    setContent("");
    setTags("");
  }

  function toggleFavorite(promptId: string) {
    const updated = prompts.map((prompt) =>
      prompt.id === promptId
        ? {
            ...prompt,
            isFavorite: !prompt.isFavorite,
            updatedAt: new Date().toISOString(),
          }
        : prompt
    );
    setPrompts(updated);
    savePrompts(updated);
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Prompt Library
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Search, save, and favorite reusable prompts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </Button>
        </div>

        <label className="w-full sm:max-w-sm">
          <span className="sr-only">Search prompts</span>
          <input
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/30"
            placeholder="Search prompts..."
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </label>
      </div>

      <form
        className="mb-8 rounded-lg border border-border bg-card p-4 shadow-sm"
        onSubmit={handleAddPrompt}
      >
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <label className="space-y-2">
            <span className="text-sm font-medium text-foreground">Title</span>
            <input
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/30"
              placeholder="Prompt title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-foreground">Tags</span>
            <input
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/30"
              placeholder="writing, research, coding"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
            />
          </label>
        </div>

        <label className="mt-4 block space-y-2">
          <span className="text-sm font-medium text-foreground">Prompt</span>
          <textarea
            className="min-h-28 w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/30"
            placeholder="Paste or write the prompt..."
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
        </label>

        <div className="mt-4 flex justify-end">
          <Button type="submit">Add prompt</Button>
        </div>
      </form>

      <div className="space-y-4">
        {filteredPrompts.length > 0 ? (
          filteredPrompts.map((prompt) => (
            <article
              className="rounded-lg border border-border bg-card p-4 shadow-sm transition hover:border-ring/40"
              key={prompt.id}
            >
              <div className="flex gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-foreground">
                      {prompt.title}
                    </h2>
                    {prompt.category ? (
                      <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                        {prompt.category}
                      </span>
                    ) : null}
                  </div>

                  {prompt.tags.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {prompt.tags.map((tag) => (
                        <span
                          className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <Button
                  aria-label={
                    prompt.isFavorite
                      ? `Remove ${prompt.title} from favorites`
                      : `Add ${prompt.title} to favorites`
                  }
                  aria-pressed={prompt.isFavorite}
                  className={
                    prompt.isFavorite
                      ? "text-yellow-600 hover:text-yellow-700"
                      : undefined
                  }
                  size="icon"
                  type="button"
                  variant="outline"
                  onClick={() => toggleFavorite(prompt.id)}
                >
                  <span aria-hidden="true">{prompt.isFavorite ? "★" : "☆"}</span>
                </Button>
              </div>

              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg bg-muted p-3 text-sm leading-6 text-muted-foreground">
                {prompt.content}
              </pre>
            </article>
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No prompts match your search.
          </div>
        )}
      </div>
    </section>
  );
}
