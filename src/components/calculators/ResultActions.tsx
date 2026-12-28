import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

type ResultActionsProps = {
  resultName: string;
  csv?: (string | number)[][];
};

export default function ResultActions({ resultName, csv }: ResultActionsProps) {
  useEffect(() => {
    track("Calculated", { tool: resultName });
  }, [resultName]);

  const [copyStatus,setCopyStatus]=useState("");
  async function copy() {
    if(!csv)return;
    try{await navigator.clipboard.writeText(csv.map(row=>row.map(cell=>String(cell).replace(/[\t\r\n]/g," ")).join("\t")).join("\n"));setCopyStatus("Copied. Paste into Excel or Google Sheets.");track("Result copied",{tool:resultName})}catch{setCopyStatus("Clipboard unavailable. Use Download CSV.")}
  }
  function download() {
    if (!csv) return;
    const data = csv.map(row => row.map(cell =>
      '"' + String(cell).replaceAll('"','""') + '"'
    ).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = resultName.replaceAll(" ", "-") + ".csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    track("CSV download", { tool: resultName });
  }

  function printResult() {
    track("Print opened", { tool: resultName });
    window.print();
  }

  return (
    <div className="result-actions" aria-label={`${resultName} export actions`}>
      <style>{`
        .result-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #d9e2ec;
        }

        .result-action-btn {
          display: inline-flex;
          min-height: 40px;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          padding: 0.62rem 0.9rem;
          font: inherit;
          font-weight: 750;
          cursor: pointer;
        }

        .result-action-print {
          border: 0;
          background: #155e75;
          color: #fff;
        }

        @media print {
          .result-actions {
            display: none;
          }
        }
      `}</style>

      {csv && <button type="button" className="result-action-btn result-action-print" onClick={download}>Download CSV</button>}
      {csv && <button type="button" className="result-action-btn result-action-print" onClick={copy}>Copy results</button>}
      <span role="status">{copyStatus}</span>
      <button
        type="button"
        className="result-action-btn result-action-print"
        onClick={printResult}
      >
        Print or Save as PDF
      </button>
    </div>
  );
}
