import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'aurel_estates_saved_properties_v1';

interface SavedPropertiesContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  clearSaved: () => void;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextValue | null>(null);

function loadInitialSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function SavedPropertiesProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(loadInitialSaved);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [savedIds]);

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds]
  );

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const clearSaved = useCallback(() => {
    setSavedIds([]);
  }, []);

  return (
    <SavedPropertiesContext.Provider value={{ savedIds, isSaved, toggleSaved, clearSaved }}>
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSavedProperties(): SavedPropertiesContextValue {
  const ctx = useContext(SavedPropertiesContext);
  if (!ctx) {
    throw new Error('useSavedProperties must be used inside SavedPropertiesProvider');
  }
  return ctx;
}
