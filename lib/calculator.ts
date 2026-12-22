export const calculatorFields = [
  { id: "starters", label: "New starters a year", min: 5, max: 150, step: 5, unit: "" },
  { id: "hours", label: "Experienced staff hours spent training each one", min: 1, max: 40, step: 1, unit: " h" },
  { id: "admin", label: "Repetitive admin across the team, per week", min: 0, max: 80, step: 1, unit: " h" },
  { id: "rate", label: "Average cost of that time, per hour", min: 10, max: 50, step: 1, unit: "" },
  { id: "percent", label: "How much of that you think could be saved", min: 5, max: 70, step: 5, unit: "%" },
] as const

type Inputs = Record<(typeof calculatorFields)[number]["id"], number>

export function estimateSavings(inputs: Inputs) {
  const training = inputs.starters * inputs.hours * inputs.percent / 100
  const admin = inputs.admin * 52 * inputs.percent / 100
  const total = training + admin
  return { training, admin, total, weeks: total / 37.5, value: total * inputs.rate }
}
