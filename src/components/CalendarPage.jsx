import MonthBlock from './MonthBlock.jsx'

export default function CalendarPage({ year, month, pageRef }) {
  const m2 = month === 11 ? 0 : month + 1
  const y2 = month === 11 ? year + 1 : year

  return (
    <div
      ref={pageRef}
      style={{
        width: 794,
        minHeight: 1123,
        background: 'white',
        padding: '52px 56px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        boxShadow: '0 4px 24px rgba(0,0,0,0.14)',
      }}
    >
      <MonthBlock year={year} month={month} />

      <div style={{ height: 28, display: 'flex', alignItems: 'center' }}>
        <div style={{ width: '100%', height: '0.75px', background: '#EBEBEB' }} />
      </div>

      <MonthBlock year={y2} month={m2} />
    </div>
  )
}
