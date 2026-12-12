"use client";

import { useEffect, useState } from "react";
import { useLive } from "./use-live";

/**
 * Clarity in miniature: a question, the SQL it turned into, the checks the
 * query passed and the rows that came back. Sample sites and figures.
 */
const asks = [
  { question: "Which sites ran warmest last week?", sql: ["SELECT site, round(avg(temp_c), 1) AS avg_temp", "FROM readings WHERE ts > now() - interval '7 days'", "GROUP BY site ORDER BY avg_temp DESC LIMIT 3"], head: ["Site", "Average"], rows: [["Harbour Road", "6.4 °C"], ["Mill Street", "5.9 °C"], ["Northgate", "5.7 °C"]] },
  { question: "How many alarms did each site raise yesterday?", sql: ["SELECT site, count(*) AS alarms", "FROM alarms WHERE raised_at::date = current_date - 1", "GROUP BY site ORDER BY alarms DESC LIMIT 3"], head: ["Site", "Alarms"], rows: [["Mill Street", "14"], ["Quay West", "9"], ["Harbour Road", "2"]] },
];
const CHECKS = ["Read-only role", "Tables allowed", "Row limit"];

export function AskClarity() {
  const { ref, running, reduced } = useLive<HTMLDivElement>();
  const [ask, setAsk] = useState(0);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState(0); // 0 typing, 1 sql, 2 checks, 3 answer
  const item = asks[ask];
  const typed = reduced ? item.question.length : chars;
  const shown = reduced ? 3 : phase;

  useEffect(() => {
    if (!running) return;
    const typing = phase === 0 && chars < item.question.length;
    const timer = setTimeout(() => {
      if (typing) setChars(chars + 1);
      else if (phase < 3) setPhase(phase + 1);
      else { setAsk((ask + 1) % asks.length); setChars(0); setPhase(0); }
    }, typing ? 38 : phase === 0 ? 500 : phase === 3 ? 4600 : 1000);
    return () => clearTimeout(timer);
  }, [running, ask, chars, phase, item.question.length]);

  return <div ref={ref} className="live live-ask">
    <p className="ask-question"><span>{item.question.slice(0, typed)}</span>{typed < item.question.length && <i aria-hidden />}</p>
    <pre className="ask-sql" data-shown={shown >= 1}><code>{item.sql.join("\n")}</code></pre>
    <ul className="ask-checks" data-shown={shown >= 2} aria-label="Checks the query passed">{CHECKS.map(check => <li key={check}>{check}</li>)}</ul>
    <table className="ask-answer" data-shown={shown >= 3}><thead><tr>{item.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{item.rows.map(row => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td></tr>)}</tbody></table>
  </div>;
}
