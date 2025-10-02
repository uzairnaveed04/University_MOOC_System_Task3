import { Bar } from "react-chartjs-2"
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js"
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function BarChart({ title, data }: { title:string; data: Record<string,number> }){
  const labels = Object.keys(data)
  const values = Object.values(data)
  return (
    <Bar
      data={{ labels, datasets:[{ label:title, data:values }] }}
      options={{ responsive:true, plugins:{ legend:{ display:false } } }}
    />
  )
}
