import React from "react";

interface SearchPanelProps {
  query: string;
  setQuery: (val: string) => void;
  onGenerate: () => void;
  loading: boolean;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({
  query,
  setQuery,
  onGenerate,
  loading,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onGenerate();
    }
  };

  return (
    <div className="control-panel">
      <input
        type="text"
        placeholder="Design Netflix / Uber / WhatsApp..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        className="search-input"
        disabled={loading}
      />

      <button
        onClick={onGenerate}
        className="generate-btn"
        disabled={loading || !query.trim()}
      >
        {loading ? "Generating..." : "Generate"}
      </button>
    </div>
  );
};