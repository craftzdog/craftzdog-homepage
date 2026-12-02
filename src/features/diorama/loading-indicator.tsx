const RING_CELLS: ReadonlyArray<{ column: number; row: number }> = [
  { column: 1, row: 1 },
  { column: 2, row: 1 },
  { column: 3, row: 1 },
  { column: 3, row: 2 },
  { column: 3, row: 3 },
  { column: 2, row: 3 },
  { column: 1, row: 3 },
  { column: 1, row: 2 },
];

const STEP_SECONDS = 0.1;

/** A pixel spinner and "Loading" in the middle of the screen, shown until the diorama is ready. */
export function LoadingIndicator() {
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center gap-4"
    >
      <div aria-hidden className="grid grid-cols-3 grid-rows-3 gap-1">
        {RING_CELLS.map(({ column, row }, index) => (
          <span
            key={`${column}-${row}`}
            className="pixel-loader-cell size-3 bg-campfire"
            style={{
              gridColumn: column,
              gridRow: row,
              animationDelay: `${(index - RING_CELLS.length) * STEP_SECONDS}s`,
            }}
          />
        ))}
      </div>
      <p className="font-pixel text-lg text-campfire">Loading</p>
    </div>
  );
}
