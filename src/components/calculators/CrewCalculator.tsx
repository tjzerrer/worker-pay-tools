import { useState } from "react";
import { formatMoney, formatNumber, parseNumberInput } from "./numberFormat";
import ResultActions from "./ResultActions";

type Entry = { hours: string; rate: string };
const empty = () => ({hours: "", rate: ""});

function wages(entry: Entry) {
  const hours = parseNumberInput(entry.hours);
  const rate = parseNumberInput(entry.rate);
  const ot = Math.max(0, hours - 40);
  const regular = hours - ot;
  const gross = Math.round((regular + 1.5 * ot) * rate * 100 + 1e-8) / 100;
  return { hours, rate, regular, ot, gross };
}

export default function CrewCalculator() {
  const [entries, setEntries] = useState<Entry[]>([empty(), empty()]);
  const [output, setOutput] = useState<ReturnType<typeof wages>[]>([]);
  const [error, setError] = useState("");
  const sum = (key: "hours" | "ot" | "gross" | "regular") =>
    output.reduce((total, item) => total + item[key], 0);

  function update(rows: Entry[]) {
    setEntries(rows);
    setError("");
    setOutput([]);
  }

  function calculate() {
    const rows = entries.map(wages);
    const bad = rows.findIndex(r => !(r.hours > 0 && r.hours <= 168 && r.rate > 0));
    if (bad !== -1) {
      setError("Worker " + (bad + 1) + " needs a positive rate and hours above 0 and up to 168. Remove unused rows.");
      return;
    }
    setOutput(rows);
  }

  return (
    <section className="calc-grid crew">
      <form className="calc-panel" onSubmit={event => {event.preventDefault(); calculate();}}>
        <h2>One workweek</h2>
        <p>Enter each person’s hours after unpaid breaks. Use decimal hours, such as 7.5 for 7 hours and 30 minutes.</p>
        {error && <p className="validation-alert" role="alert">{error}</p>}
        {entries.map((row,i) => (
          <fieldset key={i}>
            <legend>Worker {i+1}</legend>
            {(["hours","rate"] as const).map(field =>
              <label key={field} className="calc-field">
                <span>{field === "hours" ? "Hours" : "Hourly rate ($)"}</span>
                <input type="text" inputMode="decimal" aria-label={`Worker ${i+1} ${field}`} value={row[field]}
                  onChange={e => update(entries.map((r,j) => i===j ? {...row, [field]:e.target.value} : r))} />
              </label>)}
            <button className="remove" type="button" aria-label={`Remove worker ${i+1}`}
              disabled={entries.length===1} onClick={() => update(entries.filter((_,j) => j!==i))}>×</button>
          </fieldset>
        ))}
        <div className="calc-actions">
          <button type="button" className="secondary-button" disabled={entries.length>=50} onClick={() => update([...entries,empty()])}>Add worker</button>
          <button type="button" className="secondary-button" onClick={() => update([empty(),empty()])}>Reset</button>
          <button className="primary-button">Calculate wages</button>
        </div>
      </form>
      <div className="calc-panel" aria-live="polite">
        <h2>Weekly wages</h2>
        {output.length === 0 ? <p>Each worker earns 1.5× their rate after 40 hours. Only direct gross wages are included. Add benefits, payroll taxes and overhead separately when budgeting a job.</p> :
          <>
            <div className="result-card"><span>Total gross wages</span><strong>{formatMoney(sum("gross"))}</strong></div>
            <p>{formatNumber(sum("hours"))} hours including {formatNumber(sum("ot"))} overtime hours</p>
            <table><thead><tr><th>Worker</th><th>OT hours</th><th>Gross pay</th></tr></thead>
              <tbody>{output.map((r,i) => <tr key={i}><th>{i+1}</th><td>{formatNumber(r.ot)}</td><td>{formatMoney(r.gross)}</td></tr>)}</tbody>
            </table>
            <ResultActions resultName="crew wages" csv={[
              ["Worker","Hours","Rate USD","Regular hours","OT hours","Gross USD"],
              ...output.map((r,i) => [i+1,r.hours,r.rate,r.regular.toFixed(4),r.ot.toFixed(4),r.gross.toFixed(2)]),
              ["Total",sum("hours").toFixed(4),"",sum("regular").toFixed(4),sum("ot").toFixed(4),sum("gross").toFixed(2)]
            ]}/>
          </>}
      </div>
    </section>
  );
}
