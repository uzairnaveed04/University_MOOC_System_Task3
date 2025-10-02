import { useRef } from "react"

export default function UploadCsv({ onFile }:{ onFile:(file:File)=>void }){
  const ref = useRef<HTMLInputElement|null>(null)
  return (
    <div className="form">
      <div className="row">
        <input ref={ref} type="file" accept=".csv"
          onChange={e=>{
            const f = e.target.files?.[0]
            if (f) onFile(f)
          }}
        />
      </div>
    </div>
  )
}
