import styles from './GranolaSearch.module.css';

type GranolaSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onClear: () => void;
  totalCount: number;
  visibleCount: number;
};

export function GranolaSearch({
  query,
  onQueryChange,
  onClear,
  totalCount,
  visibleCount,
}: GranolaSearchProps) {
  const trimmed = query.trim();

  return (
    <form
      className={styles.form}
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="visually-hidden" htmlFor="granola-search">
        Pretraži granole
      </label>
      <div className={styles.row}>
        <input
          id="granola-search"
          className={styles.input}
          type="search"
          value={query}
          placeholder="Pretraži granole…"
          autoComplete="off"
          onChange={(event) => onQueryChange(event.target.value)}
        />
        {query !== '' && (
          <button type="button" className={styles.clear} onClick={onClear}>
            Očisti
          </button>
        )}
      </div>

      {trimmed !== '' && visibleCount === 0 && (
        <p className={styles.noResults} role="status">
          Nema proizvoda koji odgovaraju pretrazi „{trimmed}“.
        </p>
      )}

      {trimmed !== '' && visibleCount > 0 && (
        <p className={styles.resultCount} aria-live="polite">
          Prikazano {visibleCount} od {totalCount} proizvoda.
        </p>
      )}
    </form>
  );
}
