import type { LedgerText } from "../content.ts";

export default function ExampleLedger({ t }: { t: LedgerText }) {
  return (
    <div className="mt-8 max-w-[42rem] overflow-x-auto">
      <table className="w-full border-collapse tabular-nums">
        <caption className="mb-3 text-left text-soft">{t.caption}</caption>
        <thead>
          <tr className="border-b-2 border-ink">
            {t.head.map((h, i) => (
              <th key={h} scope="col" className={`py-2 font-semibold ${i ? "pl-3 text-right" : "text-left"}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map(([step, ...cells]) => (
            <tr key={step} className="border-b border-rule">
              <th scope="row" className="py-2 text-left font-normal">{step}</th>
              {cells.map((c, i) => <td key={i} className="py-2 pl-3 text-right">{c}</td>)}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-b-4 border-double border-ink font-bold">
            <th scope="row" colSpan={3} className="py-2 text-left">{t.total[0]}</th>
            <td className="py-2 pl-3 text-right">{t.total[1]}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
