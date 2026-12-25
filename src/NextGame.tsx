import { MetalText } from 'metal-fx'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const size = Math.round(Math.min(280, innerWidth * 0.4))

export default function NextGame() {
  return (
    <div className="next-card">
      {still
        ? <span style={{ font: `800 ${size}px/1 var(--font)` }}>?</span>
        : <MetalText font={`800 ${size}px/1 'Archivo Variable'`} color="#e2e2e2" theme="dark">?</MetalText>}
    </div>
  )
}
