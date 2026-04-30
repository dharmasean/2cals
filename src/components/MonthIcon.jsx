const ICONS = [
  // 0 Jan – snowflake
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
    <line x1="22" y1="5" x2="22" y2="39"/><line x1="5" y1="22" x2="39" y2="22"/>
    <line x1="9.9" y1="9.9" x2="34.1" y2="34.1"/><line x1="34.1" y1="9.9" x2="9.9" y2="34.1"/>
    <line x1="22" y1="12" x2="17" y2="7"/><line x1="22" y1="12" x2="27" y2="7"/>
    <line x1="22" y1="32" x2="17" y2="37"/><line x1="22" y1="32" x2="27" y2="37"/>
    <line x1="12" y1="22" x2="7" y2="17"/><line x1="12" y1="22" x2="7" y2="27"/>
    <line x1="32" y1="22" x2="37" y2="17"/><line x1="32" y1="22" x2="37" y2="27"/>
  </svg>,
  // 1 Feb – heart
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 36C22 36 6 26 6 15c0-5 4-8 8-8 3 0 6 2 8 5 2-3 5-5 8-5 4 0 8 3 8 8 0 11-16 21-16 21z"/>
  </svg>,
  // 2 Mar – sprout
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="38" x2="22" y2="16"/>
    <path d="M22 22C22 22 13 20 11 9c7 0 13 5 11 13z"/>
    <path d="M22 28C22 28 31 26 33 15c-7 0-13 5-11 13z"/>
  </svg>,
  // 3 Apr – cherry blossom
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="22" cy="22" r="2.5"/>
    <ellipse cx="22" cy="13.5" rx="3.5" ry="5.5"/>
    <ellipse cx="22" cy="13.5" rx="3.5" ry="5.5" transform="rotate(72 22 22)"/>
    <ellipse cx="22" cy="13.5" rx="3.5" ry="5.5" transform="rotate(144 22 22)"/>
    <ellipse cx="22" cy="13.5" rx="3.5" ry="5.5" transform="rotate(216 22 22)"/>
    <ellipse cx="22" cy="13.5" rx="3.5" ry="5.5" transform="rotate(288 22 22)"/>
  </svg>,
  // 4 May – butterfly
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="9" x2="22" y2="35"/>
    <path d="M22 19C18 14 7 12 7 20c0 7 11 6 15 4z"/>
    <path d="M22 19C26 14 37 12 37 20c0 7-11 6-15 4z"/>
    <path d="M22 27C18 23 7 25 9 31c2 5 11 2 13 0z"/>
    <path d="M22 27C26 23 37 25 35 31c-2 5-11 2-13 0z"/>
  </svg>,
  // 5 Jun – sun
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
    <circle cx="22" cy="22" r="7"/>
    <line x1="22" y1="5" x2="22" y2="10"/><line x1="22" y1="34" x2="22" y2="39"/>
    <line x1="5" y1="22" x2="10" y2="22"/><line x1="34" y1="22" x2="39" y2="22"/>
    <line x1="9.4" y1="9.4" x2="13" y2="13"/><line x1="31" y1="31" x2="34.6" y2="34.6"/>
    <line x1="34.6" y1="9.4" x2="31" y2="13"/><line x1="13" y1="31" x2="9.4" y2="34.6"/>
  </svg>,
  // 6 Jul – wave
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
    <path d="M4 14c4-5 8-5 12 0s8 5 12 0 8-5 12 0"/>
    <path d="M4 22c4-5 8-5 12 0s8 5 12 0 8-5 12 0"/>
    <path d="M4 30c4-5 8-5 12 0s8 5 12 0 8-5 12 0"/>
  </svg>,
  // 7 Aug – watermelon
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 34A20 20 0 0 1 36 34Z"/>
    <line x1="8" y1="34" x2="36" y2="34"/>
    <line x1="22" y1="14" x2="22" y2="34"/>
    <line x1="14" y1="18" x2="10" y2="34"/>
    <line x1="30" y1="18" x2="34" y2="34"/>
    <circle cx="17" cy="26" r="1.2" fill="currentColor"/>
    <circle cx="27" cy="24" r="1.2" fill="currentColor"/>
    <circle cx="22" cy="29" r="1.2" fill="currentColor"/>
  </svg>,
  // 8 Sep – ginkgo leaf
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="38" x2="22" y2="26"/>
    <path d="M22 30C22 30 7 28 6 13c8-1 15 6 16 17z"/>
    <path d="M22 30C22 30 37 28 38 13c-8-1-15 6-16 17z"/>
  </svg>,
  // 9 Oct – crescent moon + star
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M30 9C22 11 16 17 16 25c0 8 6 14 14 15-10 0-20-7-20-17S20 7 30 9z"/>
    <line x1="33" y1="10" x2="33" y2="14"/><line x1="31" y1="12" x2="35" y2="12"/>
  </svg>,
  // 10 Nov – maple leaf
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="38" x2="22" y2="28"/>
    <path d="M22 28L18 32 16 26 10 28 14 22 8 18l8 1 1-7 5 5 5-5 1 7 8-1-6 4 4 6-6-2z"/>
  </svg>,
  // 11 Dec – snowman
  <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="22" cy="29" r="8"/>
    <circle cx="22" cy="16" r="5"/>
    <line x1="12" y1="26" x2="7" y2="23"/>
    <line x1="32" y1="26" x2="37" y2="23"/>
    <circle cx="20" cy="15" r="0.8" fill="currentColor"/>
    <circle cx="24" cy="15" r="0.8" fill="currentColor"/>
    <line x1="19" y1="18" x2="25" y2="18"/>
    <line x1="22" y1="8" x2="22" y2="5"/>
    <line x1="19" y1="9" x2="17" y2="7"/>
    <line x1="25" y1="9" x2="27" y2="7"/>
  </svg>,
]

export default function MonthIcon({ month }) {
  return (
    <span style={{ display: 'inline-flex', width: 44, height: 44, color: '#bbb' }}>
      {ICONS[month]}
    </span>
  )
}
