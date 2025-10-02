import { useState } from "react";
import UploadCsv from "../components/UploadCsv";
import BarChart from "../components/BarChart";
import FactorTable from "../components/FactorTable";
import { generateAnalytics } from "../utils/mlModels";
import type { ChartsBundle } from "../types";

export default function Analytics(){
  const [charts, setCharts] = useState<ChartsBundle | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>("");

  async function handleFile(file: File){
    setErr(""); setBusy(true);
    try {
      const data = await generateAnalytics(file);
      setCharts(data);
    } catch(e:any){
      setErr(e?.message || String(e));
    } finally { setBusy(false); }
  }

  return (
    <>
      <h1>Analytics</h1>
      <p>Upload a CSV containing raw rows (we will predict) or a CSV that already includes <code>pred_next_semester_CGPA</code> and <code>pred_recommendation</code>.</p>

      <UploadCsv onFile={handleFile}/>
      {busy && <div className="alert">Generating analytics...</div>}
      {err && <div className="alert danger">{err}</div>}

      {charts && (
        <>
          <div className="grid" style={{marginTop:"1rem"}}>
            <div className="card">
              <h3>Risk Level Distribution</h3>
              <BarChart title="Risk Level Distribution" data={charts.risk_dist}/>
            </div>
            <div className="card">
              <h3>GPA Grade Distribution</h3>
              <BarChart title="GPA Grade Distribution" data={charts.gpa_dist}/>
            </div>
          </div>

          <div className="card" style={{marginTop:"1rem"}}>
            <h3>Under Performance Factor Analysis</h3>
            <FactorTable rows={charts.factor_tbl}/>
          </div>
        </>
      )}
    </>
  );
}
