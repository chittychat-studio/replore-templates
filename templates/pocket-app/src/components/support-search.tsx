"use client";
/*
  SupportSearch: filters every FAQ answer by words typed and by topic. Every word must appear in
  the question or the answer. Shows a count (announced politely) and an empty state with a way
  to write to a person.
*/
import { useId, useMemo, useState } from "react";
import { site } from "@/config/site";
import { FaqList } from "@/components/faq";
import { SearchIcon } from "@/components/icons";

type Topic = (typeof site.support.topics)[number];

export function SupportSearch() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic>("All");
  const inputId = useId();

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return site.faq.filter((item) => {
      if (topic !== "All" && item.topic !== topic) return false;
      const hay = `${item.q} ${item.a}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [query, topic]);

  const total = site.faq.length;

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={inputId} className="sr-only">
          Search the answers
        </label>
        <div className="search">
          <SearchIcon />
          <input
            id={inputId}
            type="search"
            placeholder="Search, for example: bank, cancel, export"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            enterKeyHint="search"
            autoComplete="off"
          />
        </div>
      </form>
      <div className="topics" role="group" aria-label="Filter by topic">
        {site.support.topics.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="results-count" aria-live="polite">
        {results.length === total
          ? `All ${total} answers`
          : `${results.length} of ${total} ${total === 1 ? "answer" : "answers"}`}
      </p>
      {results.length > 0 ? (
        <FaqList items={results} />
      ) : (
        <div className="empty">
          <p className="empty__title">No answers match {query ? `"${query}"` : "this topic"}.</p>
          <p>Try fewer or shorter words, pick All, or ask us directly.</p>
          <a className="btn btn--ink" href={`mailto:${site.email}?subject=${encodeURIComponent(`Question: ${query}`)}`}>
            Write to us
          </a>
        </div>
      )}
    </div>
  );
}
