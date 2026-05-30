import { cn } from "@/lib/utils";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import type { DataTableData } from "@/content/types";

interface DataTableProps {
  data: DataTableData;
}

/** Heuristic: right-align cells that look numeric (digits, %, commas, decimals). */
function looksNumeric(value: string): boolean {
  return /^[\s\d,.'%+\-–×x₹$€£]+$/.test(value.trim());
}

export function DataTable({ data }: DataTableProps): React.ReactElement {
  const { caption, headers, rows, note } = data;

  return (
    <div className="w-full">
      {/* ── Desktop table (md+) ── */}
      <div className="hidden md:block overflow-x-auto rounded-[var(--radius-card)] border border-border">
        <table className="w-full border-collapse text-sm">
          {caption && (
            <caption className="px-6 py-3 text-left text-base font-semibold text-text bg-surface-2 border-b border-border">
              {caption}
            </caption>
          )}
          <thead>
            <tr className="bg-surface-2">
              {headers.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={cn(
                    "font-display px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-muted border-b border-border",
                    i > 0 && looksNumeric(h) ? "text-right" : i > 0 ? "text-left" : "text-left",
                  )}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={ri}
                className={cn(
                  "border-b border-border last:border-0 transition-colors duration-[var(--duration)] hover:bg-surface-2",
                  ri % 2 === 0 ? "bg-surface" : "bg-surface/40",
                )}
              >
                {row.cells.map((cell, ci) => (
                  <td
                    key={ci}
                    className={cn(
                      "px-5 py-3.5 text-text",
                      ci > 0 && looksNumeric(cell) ? "text-right tabular-nums" : "text-left",
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Mobile stacked cards (< md) ── */}
      <div className="flex flex-col gap-4 md:hidden">
        {caption && (
          <p className="text-base font-semibold text-text">{caption}</p>
        )}
        {rows.map((row, ri) => (
          <SurfaceCard key={ri} className="p-5">
            <dl className="flex flex-col gap-3">
              {headers.map((h, ci) => (
                <div key={ci} className="flex items-start justify-between gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted shrink-0">
                    {h}
                  </dt>
                  <dd
                    className={cn(
                      "text-sm text-text text-right",
                      looksNumeric(row.cells[ci] ?? "") && "tabular-nums",
                    )}
                  >
                    {row.cells[ci] ?? "—"}
                  </dd>
                </div>
              ))}
            </dl>
          </SurfaceCard>
        ))}
      </div>

      {/* Note */}
      {note && (
        <p className="mt-3 text-xs italic text-muted">{note}</p>
      )}
    </div>
  );
}
