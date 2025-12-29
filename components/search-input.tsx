"use client";

import * as React from "react";
import { useState, useCallback, useRef } from "react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchInputProps {
  placeholder?: string;
  onSearch: (query: string) => void;
}

export function SearchInput({
  placeholder = "Cari...",
  onSearch,
}: SearchInputProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setQuery(value);
      onSearch(value);
    },
    [onSearch]
  );

  const handleClear = useCallback(() => {
    setQuery("");
    onSearch("");
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [onSearch]);

  const showClear = query.trim().length > 0;

  return (
    <div className="relative w-full max-w-md mx-auto">
      <Input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        className="h-10 w-full pr-10 border-slate-200 focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
      />

      <div className="absolute inset-y-0 right-0 flex items-center pr-2">
        <button
          type="button"
          onClick={handleClear}
          disabled={!showClear}
          className={[
            "rounded-full p-1 transition",
            showClear
              ? "text-muted-foreground hover:text-foreground hover:bg-slate-100"
              : "opacity-0 pointer-events-none",
          ].join(" ")}
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
