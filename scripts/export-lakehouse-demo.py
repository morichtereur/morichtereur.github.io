"""Write src/data/lakehouse-demo.json from a built finance-lakehouse checkout.

    python scripts/export-lakehouse-demo.py <repo> <duckdb file>

Answers are the recorded ones of the latest evaluation on Databricks. The query
results next to them are read from the local DuckDB build of the same data.
"""

import json
import re
import sys
from pathlib import Path

repo, db = Path(sys.argv[1]).resolve(), sys.argv[2]
sys.path.insert(0, str(repo))
from agent.queries import QUERIES, to_facts  # noqa: E402
from agent.stores import DuckDBStore  # noqa: E402

store = DuckDBStore(db)
run = json.loads((repo / "evals/results/databricks-gpt-oss-120b.json").read_text())
cases = []
for c in run["cases"]:
    calls = []
    for call in c["calls"]:
        query = QUERIES[call["name"]]
        facts = to_facts(query, call["params"], store.run(query.sql, call["params"]))
        calls.append({"name": call["name"], "params": call["params"],
                      "sql": query.sql.replace("{schema}.", ""),
                      "facts": [[f.label, f.text()] for f in facts]})
    cases.append({**{k: c[k] for k in ("case", "group", "question", "answer", "passed", "problems",
                                       "refused", "rejected", "seconds")}, "calls": calls})

# Every figure printed in an answer has to be in the results shown next to it.
for c in cases:
    shown = {t.lstrip("+−") for call in c["calls"] for _, t in call["facts"]}
    for figure in re.findall(r"€?\d[\d,]*\.?\d*(?: days|%|m\b)|€\d[\d,]*", c["answer"]):
        assert c["refused"] or figure.lstrip("+−") in shown, (c["case"], figure)

status = store.run("select * from {schema}.ic_status_monthly order by month, seller, buyer", {})
items = store.run("select * from {schema}.ic_open_items order by month, seller, buyer, open_eur desc", {})
months = {}
for r in status:
    months.setdefault(r["month"], []).append({
        "seller": r["seller"], "buyer": r["buyer"], "volume": round(r["volume_ytd_eur"], 2),
        "open": round(r["open_eur"], 2), "pct": round(r["open_pct"], 4), "stops": r["over_tolerance"],
        "causes": [[i["cause"], round(i["open_eur"], 2)] for i in items
                   if (i["month"], i["seller"], i["buyer"]) == (r["month"], r["seller"], r["buyer"])]})

out = Path(__file__).parent.parent / "src/data/lakehouse-demo.json"
out.write_text(json.dumps({"when": run["when"], "model": run["model"], "cases": cases, "months": months},
                          ensure_ascii=False, indent=1) + "\n")
print(f"{len(cases)} answers, {len(months)} month ends")
