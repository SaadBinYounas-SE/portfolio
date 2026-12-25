const rows = [
  ["Data", "16 tables, 489 fields", "27 PostgreSQL tables"],
  ["Background work", "40+ scripts, plus an n8n server", "Dedicated service, message queue, 18 scheduled jobs"],
  ["Access", "Airtable's own permissions", "Three roles, separated by brand, with an audit trail"],
] as const;

/** Before and after: the Airtable base against the system that replaced it. */
export default function Compare() {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">Sidago before and after the rebuild</caption>
      <thead>
        <tr className="data">
          <th scope="col" className="w-[22%] py-3 pr-4 font-normal"><span className="sr-only">Area</span></th>
          <th scope="col" className="w-[39%] py-3 pr-4 font-normal">On Airtable</th>
          <th scope="col" className="py-3 font-normal">On Sidago CRM</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, a, b]) => (
          <tr key={k} className="border-t border-current/25 align-top">
            <th scope="row" className="data py-5 pr-4 font-normal">{k}</th>
            <td className="py-5 pr-4 text-lg opacity-70">{a}</td>
            <td className="py-5 text-lg font-medium">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
