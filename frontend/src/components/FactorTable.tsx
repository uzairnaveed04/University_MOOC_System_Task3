type Row = { Attribute: string; Average: number|null; "Impact Level": string }

export default function FactorTable({ rows }: { rows: Row[] }){
  return (
    <table className="table">
      <thead><tr><th>Attribute</th><th>Average score/Value</th><th>Impact Level</th></tr></thead>
      <tbody>
        {rows.map((r,i)=>(
          <tr key={i}>
            <td>{r.Attribute}</td>
            <td>{r.Average ?? "-"}</td>
            <td>{r["Impact Level"]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
