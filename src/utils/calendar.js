export function pad2(n) {
  return String(n).padStart(2, '0')
}

export function isoWeek(year, month, day) {
  const d = new Date(Date.UTC(year, month, day))
  const dow = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dow)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7)
}

export function buildCells(year, month) {
  const firstDow = new Date(year, month, 1).getDay()
  const offset = (firstDow + 6) % 7
  const dim = new Date(year, month + 1, 0).getDate()
  const prevDim = new Date(year, month, 0).getDate()

  const cells = []

  for (let i = offset - 1; i >= 0; i--) {
    const m = month === 0 ? 11 : month - 1
    const y = month === 0 ? year - 1 : year
    cells.push({ d: prevDim - i, m, y, other: true })
  }

  for (let d = 1; d <= dim; d++) {
    cells.push({ d, m: month, y: year, other: false })
  }

  let nd = 1
  while (cells.length % 7 !== 0) {
    const m = month === 11 ? 0 : month + 1
    const y = month === 11 ? year + 1 : year
    cells.push({ d: nd++, m, y, other: true })
  }

  const weeks = []
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7))
  }
  return weeks
}
