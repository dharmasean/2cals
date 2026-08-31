import HOLIDAYS from '../data/holidays.js'
import MonthIcon from './MonthIcon.jsx'
import { pad2, isoWeek, buildCells } from '../utils/calendar.js'

const MONTH_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const DAY_HDR = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

const today = new Date()
const todayStr = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`

export default function MonthBlock({ year, month }) {
  const weeks = buildCells(year, month)
  const mNum = pad2(month + 1)

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingBottom: 10, borderBottom: '1.5px solid #111', marginBottom: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flex: 1 }}>
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1, color: '#111', lineHeight: 1 }}>
            {MONTH_EN[month]}
          </span>
          <span style={{ fontSize: 14, fontWeight: 400, color: '#999', letterSpacing: 0.5 }}>
            {year}
          </span>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', opacity: 0.55 }}>
          <MonthIcon month={month} />
        </div>
        <span style={{ fontSize: 48, fontWeight: 300, color: '#e0e0e0', lineHeight: 1, letterSpacing: -2 }}>
          {mNum}
        </span>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '32px repeat(7, 1fr)',
        flex: 1,
      }}>
        {/* Header row */}
        <div style={styles.hdrWk}>WK</div>
        {DAY_HDR.map((d, i) => (
          <div key={d} style={{ ...styles.hdrDay, color: i === 5 ? '#3B82F6' : i === 6 ? '#EF4444' : '#888' }}>
            {d}
          </div>
        ))}

        {/* Week rows */}
        {weeks.map((week, wi) => {
          const thu = week[3]
          const wk = isoWeek(thu.y, thu.m, thu.d)
          return [
            <div key={`wk-${wi}`} style={styles.wkNum}>W{wk}</div>,
            ...week.map((c, i) => {
              const ds = `${c.y}-${pad2(c.m + 1)}-${pad2(c.d)}`
              const holiday = HOLIDAYS[ds]
              const isSat = i === 5
              const isSun = i === 6
              const isToday = ds === todayStr && !c.other

              let numColor = '#222'
              if (c.other) numColor = '#DDD'
              else if (holiday || isSun) numColor = '#EF4444'
              else if (isSat) numColor = '#3B82F6'

              return (
                <div key={`${wi}-${i}`} style={{ ...styles.dayCell, textAlign: 'right' }}>
                  <div style={{
                    ...styles.dayNum,
                    color: isToday ? 'white' : numColor,
                    ...(isToday ? styles.todayBadge : {}),
                  }}>
                    {c.d}
                  </div>
                  {holiday && !c.other && (
                    <div style={styles.holidayTag}>{holiday}</div>
                  )}
                </div>
              )
            }),
          ]
        })}
      </div>

      <div style={styles.memoArea}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} style={styles.memoLine} />
        ))}
      </div>
    </div>
  )
}

const styles = {
  hdrWk: {
    fontSize: 8, fontWeight: 600, letterSpacing: 0.8,
    color: '#ccc', textAlign: 'center', padding: '8px 0 6px',
    textTransform: 'uppercase',
  },
  hdrDay: {
    fontSize: 9, fontWeight: 600, letterSpacing: 0.8,
    textAlign: 'right', padding: '8px 6px 6px 0',
    textTransform: 'uppercase',
  },
  wkNum: {
    fontSize: 8, fontWeight: 500, color: '#CCC',
    textAlign: 'center', paddingTop: 8, letterSpacing: 0.2,
  },
  dayCell: {
    borderTop: '0.75px solid #EBEBEB',
    padding: '7px 6px 4px 0',
    minHeight: 52,
  },
  dayNum: {
    fontSize: 12, fontWeight: 500, lineHeight: 1,
    display: 'inline-block',
  },
  todayBadge: {
    background: '#111', color: 'white',
    width: 20, height: 20, borderRadius: '50%',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 11,
  },
  holidayTag: {
    marginTop: 3, fontSize: 7.5, color: '#EF4444',
    fontWeight: 400, lineHeight: 1.3, opacity: 0.85,
  },
  memoArea: {
    height: 76,
    marginTop: 8,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  memoLine: {
    width: '100%',
    borderTop: '0.75px dashed #E8E8E8',
  },
}
