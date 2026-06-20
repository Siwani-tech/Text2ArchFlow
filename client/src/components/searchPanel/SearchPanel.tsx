import './searchPanel.css';
interface SearchPanelProps {
  query: string;
  setQuery: (value: string) => void;
  onGenerate: () => void;
  loading: boolean;
}

export function SearchPanel({
  query,
  setQuery,
  onGenerate,
  loading,
}: SearchPanelProps) {
  return (
    <div className="control-panel">
      <input
        className="search-input"
        placeholder="Design Netflix / Uber / WhatsApp..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        className="generate-btn"
        onClick={onGenerate}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate"}
      </button>
    </div>
  );
}