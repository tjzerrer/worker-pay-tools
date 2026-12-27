import { useState } from "react";
import ResultActions from "./ResultActions";
import {
  formatMoney,
  formatNumberInput,
  formatNumber,
  parseNumberInput
} from "./numberFormat";

type Results = {
  hourly: string;
  weekly: string;
  monthly: string;
  annual: string;
  hoursPerYear: string;
};

export default function SalaryToHourlyCalculator() {
  const [period, setPeriod] = useState("Annual");
  const [salary, setSalary] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [results, setResults] = useState<Results | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function calculate() {
    const amount = parseNumberInput(salary);
    const weeklyHours = parseNumberInput(hoursPerWeek);
    const paidWeeks = parseNumberInput(weeksPerYear);
    const errors: Record<string, string> = {};

    if (amount <= 0) {
      errors.salary = "Enter a positive gross pay amount.";
    }

    if (weeklyHours <= 0) {
      errors.hoursPerWeek = "Enter hours per week greater than zero.";
    }

    if (paidWeeks <= 0) {
      errors.weeksPerYear = "Enter paid weeks per year greater than zero.";
    }


    if (weeklyHours > 168) errors.hoursPerWeek = "A week has at most 168 hours.";
    if (paidWeeks > 52) errors.weeksPerYear = "Use up to 52 paid weeks for this annual estimate.";
    if ([salary, hoursPerWeek, weeksPerYear].some(value => !Number.isFinite(parseNumberInput(value)))) {
      errors.form = "Use nonnegative numbers with a decimal point. Check for extra symbols or misplaced commas.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setResults(null);
      return;
    }

    setFieldErrors({});
    const annualSalary = amount * (period === "Weekly" ? paidWeeks :
      period === "Biweekly" ? paidWeeks / 2 : period === "Monthly" ? 12 : 1);
    const annualHours = weeklyHours * paidWeeks;
    const hourly = annualHours > 0 ? annualSalary / annualHours : 0;

    setResults({
      hourly: formatMoney(hourly),
      weekly: formatMoney(annualSalary / paidWeeks),
      monthly: formatMoney(annualSalary / 12),
      annual: formatMoney(annualSalary),
      hoursPerYear: formatNumber(annualHours)
    });
  }

  function reset() {
    setPeriod("Annual");
    setSalary("");
    setHoursPerWeek("40");
    setWeeksPerYear("52");
    setResults(null);
    setFieldErrors({});
  }

  return (
    <div className="calculator-block" onChangeCapture={() => { setResults(null); setFieldErrors({}); }}>
      <div className="calc-grid">
        <div className="calc-panel">
          <h3>Enter Salary Details</h3>

          {Object.keys(fieldErrors).length > 0 && (
            <div className="validation-alert" role="alert">
              {Object.values(fieldErrors).join(" ")}
            </div>
          )}

          <label className="calc-field">
            <span>Pay period</span>
            <select value={period} onChange={e => { setPeriod(e.target.value); setSalary(""); }}>
              <option>Annual</option>
              <option>Monthly</option>
              <option value="Biweekly">Biweekly (two paid weeks)</option>
              <option>Weekly</option>
            </select>
          </label>
          <label className={`calc-field${fieldErrors.salary ? " has-error" : ""}`} htmlFor="annualSalary">
            <span>{period} gross pay ($)</span>
            <input
              id="annualSalary"
              type="text"
              inputMode="decimal"
              value={salary}
              onChange={(event) => {
                setSalary(formatNumberInput(event.target.value));
                setFieldErrors((current) => {
                  const next = { ...current };
                  delete next.salary;
                  return next;
                });
              }}
            />
            {fieldErrors.salary && <small className="error-message">{fieldErrors.salary}</small>}
          </label>

          <label className={`calc-field${fieldErrors.hoursPerWeek ? " has-error" : ""}`} htmlFor="salaryHoursPerWeek">
            <span>Hours per Week</span>
            <input
              id="salaryHoursPerWeek"
              type="text"
              inputMode="decimal"
              value={hoursPerWeek}
              onChange={(event) => {
                setHoursPerWeek(formatNumberInput(event.target.value));
                setFieldErrors((current) => {
                  const next = { ...current };
                  delete next.hoursPerWeek;
                  return next;
                });
              }}
            />
            {fieldErrors.hoursPerWeek && (
              <small className="error-message">{fieldErrors.hoursPerWeek}</small>
            )}
          </label>

          <label className={`calc-field${fieldErrors.weeksPerYear ? " has-error" : ""}`} htmlFor="salaryWeeksPerYear">
            <span>Paid Weeks per Year</span>
            <input
              id="salaryWeeksPerYear"
              type="text"
              inputMode="decimal"
              value={weeksPerYear}
              onChange={(event) => {
                setWeeksPerYear(formatNumberInput(event.target.value));
                setFieldErrors((current) => {
                  const next = { ...current };
                  delete next.weeksPerYear;
                  return next;
                });
              }}
            />
            {fieldErrors.weeksPerYear && (
              <small className="error-message">{fieldErrors.weeksPerYear}</small>
            )}
          </label>

          <div className="calc-actions">
            <button type="button" className="primary-button" onClick={calculate}>
              Calculate
            </button>
            <button type="button" className="secondary-button" onClick={reset}>
              Reset
            </button>
          </div>
        </div>

        <div className="calc-panel" aria-live="polite">
          <h3>Results</h3>

          {!results && <p className="muted">Enter your salary details and click calculate.</p>}

          {results && (
            <>
              <div className="result-card">
                <span>Estimated Hourly Wage</span>
                <strong>{results.hourly}</strong>
              </div>

              <dl className="result-list">
                <div>
                  <dt>Per paid week</dt>
                  <dd>{results.weekly}</dd>
                </div>
                <div>
                  <dt>Average monthly pay</dt>
                  <dd>{results.monthly}</dd>
                </div>
                <div>
                  <dt>Annual pay</dt>
                  <dd>{results.annual}</dd>
                </div>
                <div>
                  <dt>Hours per year</dt>
                  <dd>{results.hoursPerYear}</dd>
                </div>
              </dl>

              <div className="summary-panel">
                Annual gross pay of <strong>{results.annual}</strong> works out
                to about <strong>{results.hourly}</strong> per hour when spread
                across <strong>{results.hoursPerYear}</strong> paid work hours
                per year.
              </div>

              <ResultActions resultName="salary to hourly result" />
            </>
          )}
        </div>
      </div>

      <section className="helper-panel">
        <h3>How we calculate this</h3>
        <p>
          Weekly gross pay divided by weekly hours gives the hourly equivalent. For a two-week paycheck we divide by twice those hours. For monthly pay we multiply by 12, then divide annual pay by hours per week times paid weeks. Use regular gross pay before deductions and exclude bonuses or overtime when comparing base rates.
        </p>
      </section>
    </div>
  );
}
