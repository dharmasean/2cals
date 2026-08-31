import { useEffect, useRef, useState } from 'react'
import CalendarPage from './components/CalendarPage.jsx'

const YEARS = [2024, 2025, 2026, 2027, 2028]
const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월',
                '7월', '8월', '9월', '10월', '11월', '12월']

export default function App() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [loading, setLoading] = useState(false)
  const [scale, setScale] = useState(1)
  const pageRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth
      setScale(vw < 826 ? (vw - 32) / 794 : 1)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  async function handleDownloadPDF() {
    if (!pageRef.current) return
    setLoading(true)
    try {
      const { default: html2canvas } = await import('html2canvas')
      const { default: jsPDF } = await import('jspdf')

      const canvas = await html2canvas(pageRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfW = pdf.internal.pageSize.getWidth()
      const pdfH = pdf.internal.pageSize.getHeight()
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH)

      const m2 = month === 11 ? 0 : month + 1
      const y2 = month === 11 ? year + 1 : year
      pdf.save(`calendar-${year}-${String(month + 1).padStart(2, '0')}_${y2}-${String(m2 + 1).padStart(2, '0')}.pdf`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 16px', gap: 32 }}>
      {/* Controls */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'white', borderRadius: 10,
        padding: '12px 20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        fontSize: 14, color: '#444',
      }}>
        <label style={{ fontWeight: 500 }}>연도</label>
        <select
          value={year}
          onChange={e => setYear(Number(e.target.value))}
          style={selectStyle}
        >
          {YEARS.map(y => (
            <option key={y} value={y}>{y}년</option>
          ))}
        </select>

        <label style={{ fontWeight: 500 }}>월</label>
        <select
          value={month}
          onChange={e => setMonth(Number(e.target.value))}
          style={selectStyle}
        >
          {MONTHS.map((m, i) => (
            <option key={i} value={i}>{m}</option>
          ))}
        </select>

        <button onClick={handleDownloadPDF} disabled={loading} style={btnStyle}>
          {loading ? '생성 중...' : 'PDF 다운로드'}
        </button>
      </div>

      {/* Calendar */}
      <div style={{
        width: 794,
        transformOrigin: 'top center',
        transform: `scale(${scale})`,
        marginBottom: (scale - 1) * 1123,
      }}>
        <CalendarPage year={year} month={month} pageRef={pageRef} />
      </div>
    </div>
  )
}

const selectStyle = {
  border: '1px solid #ddd', borderRadius: 6,
  padding: '6px 10px', fontSize: 14,
  fontFamily: 'inherit', background: 'white',
  cursor: 'pointer', color: '#222',
}

const btnStyle = {
  marginLeft: 8, background: '#111', color: 'white',
  border: 'none', borderRadius: 6,
  padding: '8px 18px', fontSize: 13,
  fontFamily: 'inherit', fontWeight: 500,
  cursor: 'pointer', letterSpacing: 0.3,
}
