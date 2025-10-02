export type FeaturePayload = {
  "Registration Number"?: string
  course1_marks: number
  course2_marks: number
  course3_marks: number
  course4_marks: number
  course5_marks: number
  studyHours: number
  totalcredithours: number
  previousCGPA: number
  currentCGPA: number
}

export type SingleResult = {
  reg_no: string
  inputs: FeaturePayload
  pred_next_semester_CGPA: number
  pred_recommendation: string
  probabilities: Record<string, number>
}

export type BatchResult = {
  output_df: any[]
  counts: Record<string, number>
  gpa_hist: Record<string, number>
}

export type ChartsBundle = {
  risk_dist: Record<string, number>
  gpa_dist: Record<string, number>
  factor_tbl: { Attribute: string; Average: number|null; "Impact Level": string }[]
}
