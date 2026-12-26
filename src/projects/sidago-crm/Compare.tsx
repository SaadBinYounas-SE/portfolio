const rows = [
  ["Data", "One shared no-code base", "A purpose-built relational database"],
  ["Background work", "Dozens of scripts, plus a separate automation server", "A dedicated service with a message queue and scheduled jobs"],
  ["Access", "The platform’s own permissions", "Roles separated by brand, with an audit trail"],
  ["Scale", "Three brands", "Six brands, with a seventh on the way"],
] as const;

/* Rows are laid out with CSS grid so the table can stack on phones. The explicit roles
   keep it a table for screen readers even though the display type has changed. */
const rowGrid = "grid grid-cols-2 sm:grid-cols-[minmax(9rem,0.8fr)_2fr_2fr]";
const before = "border-ink/25 pr-4 text-rock sm:border-t sm:pr-8";
const after = "border-snow/20 bg-ink px-4 text-snow sm:border-t sm:px-6";

/** Before and after: the Airtable base against the system that replaced it. */
export default function Compare() {
  return (
    <table role="table" className="block w-full border-b-2 border-ink text-left text-ink">
      <caption className="sr-only">Sidago before and after the rebuild</caption>
      <thead role="rowgroup" className="block">
        <tr role="row" className={`${rowGrid} border-t-2 border-ink`}>
          <th role="columnheader" scope="col" className="max-sm:sr-only">
            <span className="sr-only">Area</span>
          </th>
          <th role="columnheader" scope="col" className="data py-3 pr-4 font-normal text-rock sm:pr-8">
            On Airtable
          </th>
          <th role="columnheader" scope="col" className="data bg-ink px-4 py-3 font-normal text-snow sm:px-6">
            On Sidago CRM
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="block">
        {rows.map(([area, was, now]) => (
          <tr key={area} role="row" className={rowGrid}>
            <th
              role="rowheader"
              scope="row"
              className="data col-span-2 border-t border-ink/25 pt-4 pb-2 font-normal sm:col-span-1 sm:py-6 sm:pr-6"
            >
              {area}
            </th>
            <td role="cell" className={`${before} pt-3 pb-5 text-base leading-snug sm:py-6 sm:text-lg`}>
              {was}
            </td>
            <td
              role="cell"
              className={`${after} pt-3 pb-5 text-base leading-snug font-medium sm:py-6 sm:text-xl`}
            >
              {now}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
