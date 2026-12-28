import { shiftMinutes } from "./numberFormat";
import { useMemo, useState } from "react";
import ResultActions from "./ResultActions";
import SavedTimesheet, {validTime,validNumberText} from "./SavedTimesheet";
import { formatMoney, formatNumber, formatNumberInput, parseNumberInput } from "./numberFormat";

type DayEntry = {
  start: string;
  end: string;
  breakMinutes: string;
};

type PayBreakdown = {
  regularHours: string;
  overtimeHours: string;
  regularPay: string;
  overtimePay: string;
};

type OvertimeRule = "weekly40" | "daily8";

const emptyDay = (): DayEntry => ({
  start: "",
  end: "",
  breakMinutes: "0"
});

export default function TimeCardCalculator() {
  const [days, setDays] = useState<DayEntry[]>([
    emptyDay(),
    emptyDay(),
    emptyDay(),
    emptyDay(),
    emptyDay()
  ]);

  const [hourlyRate, setHourlyRate] = useState("");
  const [overtimeRule, setOvertimeRule] = useState<OvertimeRule>("weekly40");
  const [totalHours, setTotalHours] = useState("");
  const [grossPay, setGrossPay] = useState("");
  const [breakdown, setBreakdown] = useState<PayBreakdown | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function updateDay(index: number, field: keyof DayEntry, value: string) {
    setFieldErrors((current) => {
      const next = { ...current };
      delete next.days;
      return next;
    });
    setDays((prev) =>
      prev.map((day, i) => (i === index ? { ...day, [field]: value } : day))
    );
  }

  function copyFirstShift() {
    setDays(rows => rows.map(row => !row.start && !row.end && parseNumberInput(row.breakMinutes) === 0
      ? { ...rows[0] } : row));
    setTotalHours("");
    setFieldErrors({});
  }

  function addDay() {
    if (days.length >= 7) return;
    setTotalHours(""); setFieldErrors({});
    setDays((prev) => [...prev, emptyDay()]);
  }

  function removeDay(index: number) {
    if (days.length === 1) return;
    setTotalHours(""); setFieldErrors({});
    setDays((prev) => prev.filter((_, i) => i !== index));
  }

  function resetCalculator() {
    setDays([emptyDay(), emptyDay(), emptyDay(), emptyDay(), emptyDay()]);
    setHourlyRate("");
    setOvertimeRule("weekly40");
    setTotalHours("");
    setGrossPay("");
    setBreakdown(null);
    setFieldErrors({});
  }

  // Use the same unrounded daily figures for the summary, table and CSV.
  let elapsedMinutes = 0;
  const daily = days.flatMap((d,i) => {
    if (!d.start || !d.end) return [];
    const rest = parseNumberInput(d.breakMinutes);
    const minutes = shiftMinutes(d.start,d.end) - rest;
    const limit = overtimeRule === "daily8" ? 480 : Math.max(0,2400 - elapsedMinutes);
    const regular = Math.min(minutes,limit);
    elapsedMinutes += minutes;
    return [{day:i+1, start:d.start, end:d.end, rest, hours:minutes/60, regular:regular/60, ot:(minutes-regular)/60}];
  });

  function calculate() {
    const completeDays = days.filter((day) => day.start && day.end);
    const hasPartialDay = days.some((day) => (day.start && !day.end) || (!day.start && day.end));
    const errors: Record<string, string> = {};

    if (hasPartialDay) {
      errors.days = "Finish both the start and end time for each day you enter.";
    } else if (completeDays.length === 0) {
      errors.days = "Enter at least one day with a start and end time.";
    }

    if (hourlyRate && parseNumberInput(hourlyRate) <= 0) {
      errors.hourlyRate = "Enter an hourly rate to estimate pay.";
    }

    for (const [index, day] of days.entries()) {
      const rest = parseNumberInput(day.breakMinutes);
      if (!Number.isFinite(rest) || (!day.start && rest > 0) ||
          (day.start && day.end && rest >= shiftMinutes(day.start, day.end))) {
        errors.days = `Day ${index+1} needs a distinct start and end with an unpaid break shorter than the shift.`;
        break;
      }
    }
    if ([hourlyRate].some(value => !Number.isFinite(parseNumberInput(value)))) {
      errors.form = "Use nonnegative numbers with a decimal point. Check for extra symbols or misplaced commas.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setTotalHours("");
      setGrossPay("");
      setBreakdown(null);
      return;
    }

    setFieldErrors({});
    const total = elapsedMinutes / 60;
    const regularHours = daily.reduce((sum,d) => sum+d.regular,0);
    const overtimeHours = daily.reduce((sum,d) => sum+d.ot,0);
    const rate = parseNumberInput(hourlyRate);

    const regularPay = regularHours * rate;
    const overtimePay = overtimeHours * rate * 1.5;
    const totalPay = regularPay + overtimePay;

    setTotalHours(formatNumber(total));
    setGrossPay(formatMoney(totalPay));
    setBreakdown({
      regularHours: formatNumber(regularHours),
      overtimeHours: formatNumber(overtimeHours),
      regularPay: formatMoney(regularPay),
      overtimePay: formatMoney(overtimePay)
    });
  }

  const usedDays = useMemo(
    () => days.filter((day) => day.start && day.end).length,
    [days]
  );

  const overtimeLabel =
    overtimeRule === "daily8"
      ? "Overtime after 8 hours per day"
      : "Overtime after 40 hours per week";

  return (
    <div className="calculator-block" onChangeCapture={() => { setTotalHours(""); setBreakdown(null); setFieldErrors({}); }}>
      <style>{`
        .tc-wrap {
          margin-top: 1.5rem;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 2rem;
          align-items: start;
        }

        .tc-card {
          border: 1px solid rgba(216, 226, 239, 0.94);
          border-radius: 18px;
          padding: 1.15rem;
          background: rgba(255, 255, 255, 0.82);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
          backdrop-filter: blur(12px);
        }

        .tc-heading {
          margin-top: 0;
          margin-bottom: 0.35rem;
        }

        .tc-subtle {
          font-size: 0.92rem;
          color: #555;
          margin-top: 0;
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .tc-grid-head,
        .tc-grid-row {
          display: grid;
          grid-template-columns: 68px 1fr 1fr 78px 34px;
          gap: 0.45rem;
          align-items: center;
        }

        .tc-grid-head {
          font-weight: 700;
          font-size: 0.95rem;
          margin-bottom: 0.45rem;
        }

        .tc-grid-row {
          margin-bottom: 0.65rem;
        }

        .tc-day-label {
          font-weight: 600;
        }

        .tc-input {
          width: 100%;
          box-sizing: border-box;
          height: 40px;
          border: 1px solid rgba(195, 210, 227, 0.96);
          border-radius: 12px;
          background: rgba(247, 250, 253, 0.92);
          padding: 0.45rem 0.6rem;
          color: #0f172a;
        }

        .tc-remove {
          width: 34px;
          height: 34px;
          padding: 0;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(195, 210, 227, 0.98);
          cursor: pointer;
          line-height: 1;
        }

        .tc-remove:disabled {
          background: #ddd;
          cursor: not-allowed;
        }

        .tc-actions {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-top: 1rem;
        }

        .tc-secondary-btn {
          padding: 0.72rem 1rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(195, 210, 227, 0.98);
          cursor: pointer;
        }

        .tc-primary-btn {
          margin-top: 1rem;
          padding: 0.78rem 1.15rem;
          border-radius: 999px;
          background: #0f766e;
          color: #fff;
          border: none;
          cursor: pointer;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
        }

        .tc-field {
          margin-top: 1rem;
        }

        .tc-radio-group {
          display: grid;
          gap: 0.45rem;
          margin-top: 0.45rem;
        }

        .tc-radio-option {
          display: flex;
          gap: 0.5rem;
          align-items: flex-start;
          max-width: 330px;
          line-height: 1.35;
        }

        .tc-radio-option input {
          margin-top: 0.18rem;
        }

        .tc-radio-option span {
          font-weight: 600;
        }

        .tc-rate-input {
          margin-top: 0.35rem;
          width: 140px;
          max-width: 100%;
          height: 40px;
          border: 1px solid rgba(195, 210, 227, 0.96);
          border-radius: 12px;
          background: rgba(247, 250, 253, 0.92);
          padding: 0.45rem 0.65rem;
          box-sizing: border-box;
          color: #0f172a;
        }

        .tc-results-empty {
          color: #555;
        }

        .tc-results-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-top: 1rem;
          margin-bottom: 1rem;
        }

        .tc-stat {
          border: 1px solid rgba(187, 230, 213, 0.98);
          border-radius: 18px;
          background: linear-gradient(180deg, rgba(241, 252, 248, 0.96), rgba(236, 249, 244, 0.88));
          padding: 0.95rem;
        }

        .tc-stat-label {
          font-size: 0.85rem;
          color: #666;
          margin-bottom: 0.25rem;
        }

        .tc-stat-value {
          font-size: 1.15rem;
          font-weight: 700;
          color: #18794e;
        }

        .tc-breakdown p {
          margin: 0.45rem 0;
        }

        .tc-total-pay {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #d9e2ec;
          font-size: 1.2rem;
        }

        .tc-helper {
          margin-top: 2rem;
          border: 1px solid rgba(216, 226, 239, 0.94);
          border-radius: 18px;
          padding: 1.15rem;
          background: rgba(255, 255, 255, 0.78);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
        }

        .tc-helper h3 {
          margin-top: 0;
        }

        .tc-error-message {
          display: block;
          margin-top: 0.35rem;
          color: #b91c1c;
          font-size: 0.88rem;
          font-weight: 600;
          line-height: 1.4;
        }

        .tc-validation-alert {
          margin-bottom: 1rem;
          padding: 0.85rem 0.95rem;
          border: 1px solid rgba(220, 38, 38, 0.22);
          border-radius: 12px;
          background: rgba(254, 242, 242, 0.96);
          color: #991b1b;
          font-weight: 600;
          line-height: 1.45;
        }

        .tc-input.tc-input-error,
        .tc-rate-input.tc-input-error {
          border-color: #dc2626;
          box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.12);
          background: rgba(254, 242, 242, 0.95);
        }

        .tc-badge-row {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .tc-badge {
          display: inline-block;
          padding: 0.34rem 0.65rem;
          border: 1px solid rgba(195, 210, 227, 0.98);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.88);
          font-size: 0.85rem;
        }

        @media (max-width: 900px) {
          .tc-wrap {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .tc-grid-head {
            display: none;
          }

          .tc-grid-row {
            grid-template-columns: 1fr;
            gap: 0.45rem;
            border: 1px solid rgba(216, 226, 239, 0.94);
            border-radius: 16px;
            padding: 0.75rem;
            margin-bottom: 0.85rem;
            background: rgba(255, 255, 255, 0.84);
          }

          .tc-mobile-label {
            display: block;
            font-size: 0.82rem;
            color: #666;
            margin-bottom: 0.2rem;
          }

          .tc-remove {
            width: 100%;
            height: 34px;
          }

          .tc-results-top {
            grid-template-columns: 1fr;
          }

          .tc-rate-input {
            width: 100%;
          }
        }

        @media (min-width: 641px) {
          .tc-mobile-label {
            display: none;
          }
        }
      `}</style>

      <div className="tc-wrap">
        <div className="tc-card">
          <h3 className="tc-heading">Enter Hours</h3>
          <p className="tc-subtle">
            Use one row per day. Leave your rate blank to total hours only. An earlier end time means the following day.
          </p>

          {Object.keys(fieldErrors).length > 0 && (
            <div className="tc-validation-alert" role="alert">
              {Object.values(fieldErrors).join(" ")}
            </div>
          )}

          <SavedTimesheet slot="weekly" value={{days,hourlyRate,overtimeRule}} restore={(raw)=>{
            if(!raw||typeof raw!=="object")return false;
            const x=raw as {days:DayEntry[];hourlyRate:string;overtimeRule:OvertimeRule};
            if(!Array.isArray(x.days)||x.days.length<1||x.days.length>7||!x.days.every(d=>d&&validTime(d.start)&&validTime(d.end)&&validNumberText(d.breakMinutes))||!validNumberText(x.hourlyRate)||!["weekly40","daily8"].includes(x.overtimeRule))return false;
            setDays(x.days.map(d=>({start:d.start,end:d.end,breakMinutes:d.breakMinutes})));setHourlyRate(x.hourlyRate);setOvertimeRule(x.overtimeRule);setTotalHours("");setGrossPay("");setBreakdown(null);setFieldErrors({});return true;
          }} />
          <div className="tc-grid-head">
            <div>Day</div>
            <div>Start</div>
            <div>End</div>
            <div>Break (min)</div>
            <div></div>
          </div>

          {days.map((day, i) => (
            <div key={i} className="tc-grid-row">
              <div className="tc-day-label">Day {i + 1}</div>

              <div>
                <span className="tc-mobile-label">Start</span>
                <input
                  className={`tc-input${fieldErrors.days ? " tc-input-error" : ""}`}
                  type="time"
                  aria-label={`Day ${i + 1} start time`}
                  value={day.start}
                  onChange={(e) => updateDay(i, "start", e.target.value)}
                />
              </div>

              <div>
                <span className="tc-mobile-label">End</span>
                <input
                  className={`tc-input${fieldErrors.days ? " tc-input-error" : ""}`}
                  type="time"
                  aria-label={`Day ${i + 1} end time`}
                  value={day.end}
                  onChange={(e) => updateDay(i, "end", e.target.value)}
                />
              </div>

              <div>
                <span className="tc-mobile-label">Break (min)</span>
                <input
                  className="tc-input"
                  type="text"
                  inputMode="decimal"
                  aria-label={`Day ${i + 1} unpaid break in minutes`}
                  value={day.breakMinutes}
                  onChange={(e) =>
                    updateDay(i, "breakMinutes", formatNumberInput(e.target.value))
                  }
                  placeholder="0"
                />
              </div>

              <div>
                <span className="tc-mobile-label">Remove</span>
                <button
                  type="button"
                  onClick={() => removeDay(i)}
                  disabled={days.length === 1}
                  className="tc-remove"
                  aria-label={`Remove day ${i + 1}`}
                  title={`Remove day ${i + 1}`}
                >
                  ×
                </button>
              </div>
            </div>
          ))}

          {fieldErrors.days && <small className="tc-error-message">{fieldErrors.days}</small>}

          <div className="tc-actions">
            <button type="button" className="tc-secondary-btn" onClick={copyFirstShift}
              disabled={!days[0].start || !days[0].end || !days.some(d => !d.start && !d.end && parseNumberInput(d.breakMinutes) === 0)}>
              Copy day 1 to blank days
            </button>
            <button type="button" disabled={days.length >= 7} onClick={addDay} className="tc-secondary-btn">
              Add Day
            </button>

            <button
              type="button"
              onClick={resetCalculator}
              className="tc-secondary-btn"
            >
              Reset
            </button>
          </div>

          <div className="tc-field">
            <label htmlFor="hourlyRate">
              <strong>Hourly Rate ($, optional)</strong>
            </label>
            <br />
            <input
              id="hourlyRate"
              className={`tc-rate-input${fieldErrors.hourlyRate ? " tc-input-error" : ""}`}
              type="text"
              inputMode="decimal"
              value={hourlyRate}
              onChange={(e) => {
                setHourlyRate(formatNumberInput(e.target.value));
                setFieldErrors((current) => {
                  const next = { ...current };
                  delete next.hourlyRate;
                  return next;
                });
              }}
            />
            {fieldErrors.hourlyRate && (
              <small className="tc-error-message">{fieldErrors.hourlyRate}</small>
            )}
          </div>

          <fieldset className="tc-field" style={{ border: 0, padding: 0 }}>
            <legend>
              <strong>Overtime Rule</strong>
            </legend>
            <div className="tc-radio-group">
              <label className="tc-radio-option">
                <input
                  type="radio"
                  name="overtimeRule"
                  value="weekly40"
                  checked={overtimeRule === "weekly40"}
                  onChange={() => setOvertimeRule("weekly40")}
                />
                <span>Over 40 hours per week</span>
              </label>
              <label className="tc-radio-option">
                <input
                  type="radio"
                  name="overtimeRule"
                  value="daily8"
                  checked={overtimeRule === "daily8"}
                  onChange={() => setOvertimeRule("daily8")}
                />
                <span>Over 8 hours per day</span>
              </label>
            </div>
          </fieldset>

          <button onClick={calculate} className="tc-primary-btn">
            Calculate
          </button>
        </div>

        <div className="tc-card" aria-live="polite">
          <h3 className="tc-heading">Results</h3>

          {!totalHours && (
            <p className="tc-results-empty">Enter your hours and click calculate.</p>
          )}

          {totalHours && (
            <>
              <div className="tc-badge-row">
                <span className="tc-badge">Days used: {usedDays}</span>
                <span className="tc-badge">{overtimeLabel}</span>
              </div>

              <div className="tc-results-top">
                <div className="tc-stat">
                  <div className="tc-stat-label">Total Hours</div>
                  <div className="tc-stat-value">{totalHours}</div>
                </div>

                <div className="tc-stat">
                  <div className="tc-stat-label">Estimated Pay</div>
                  <div className="tc-stat-value">{hourlyRate ? grossPay : "—"}</div>
                </div>
              </div>

              {breakdown && (
                <div className="tc-breakdown">
                  <p>Regular Hours: {breakdown.regularHours}</p>
                  <p>Overtime Hours: {breakdown.overtimeHours}</p>
                  {hourlyRate && <><p>Regular Pay: {breakdown.regularPay}</p>
                  <p>Overtime Pay: {breakdown.overtimePay}</p></>}
                </div>
              )}

              {!hourlyRate && <p>Enter an hourly rate to include estimated gross pay.</p>}

              <table className="shift-totals">
                <caption>Paid hours by day</caption>
                <thead><tr><th>Day</th><th>Regular</th><th>Overtime</th><th>Total</th></tr></thead>
                <tbody>{daily.map(d => <tr key={d.day}><th scope="row">{d.day}</th><td>{formatNumber(d.regular)}</td><td>{formatNumber(d.ot)}</td><td>{formatNumber(d.hours)}</td></tr>)}</tbody>
              </table>
              <ResultActions resultName="time card result" csv={[
                ["Day","Start","End","Unpaid minutes","Hours","Regular hours","Overtime hours"],
                ...daily.map(d => [d.day,d.start,d.end,d.rest,d.hours.toFixed(4),d.regular.toFixed(4),d.ot.toFixed(4)]),
                ["Total hours",totalHours],["Rule",overtimeLabel],["Regular hours",breakdown?.regularHours ?? ""],["Overtime hours",breakdown?.overtimeHours ?? ""],
                ...(hourlyRate ? [["Rate",parseNumberInput(hourlyRate)],["Gross pay",grossPay.replace(/[$,]/g,"")]] : [])
              ]} />
            </>
          )}
        </div>
      </div>

      <div className="tc-helper">
        <h3>How we calculate this</h3>
        <p>
          For each day, we subtract your unpaid break from the total time between
          your start and end times. Then we add up all daily hours for the week.
        </p>
        <p>
          Choose the overtime rule that applies to your situation. Weekly
          overtime counts hours above 40 in the week. Daily overtime counts
          hours above 8 on each day. Overtime is estimated at 1.5 times your
          hourly rate.
        </p>
      </div>
    </div>
  );
}
