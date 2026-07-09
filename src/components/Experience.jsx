const PLAYFAIR = "'Playfair Display', Georgia, serif"
const BG = {background:'#dce8f7', backgroundImage:'repeating-linear-gradient(transparent, transparent 31px, #b8d0ef 31px, #b8d0ef 32px)', padding:'80px 0'}

const experiences = [
  { period:'2024 — NOW', color:'#e91e8c', title:'VP, Head — Casualty Treaty Analytics', company:'SWISS RE · BANGALORE',
    highlights:['Owns analytics for a ~USD 2B annual premium portfolio (EMEA, Americas, global Liability).','Led the LED (Loss & Exposure Database / Casualty ADM) — the unified casualty data platform.','Drove Large Corporate Risk de-risking: ~72% exposure reduction (USD 27B → 7.5B).','Built the Casualty Centre of Excellence — 50+ engineers, scientists, actuaries.'] },
  { period:'2022 — 2023', color:'#3b6fd4', title:'VP, Head — IT Service Continuity Management', company:'SWISS RE · NETHERLANDS',
    highlights:['Led enterprise-wide ITSCM remediation following Mandiant (Google) assessment.','Authored the new enterprise Backup Standard, approved by Design Authority.'] },
  { period:'2019 — 2022', color:'#e91e8c', title:'VP, Head of Data Curation — P&C Analytics', company:'SWISS RE · BANGALORE',
    highlights:['Built CorSo Analytical Data Model on Databricks — enterprise single source of truth.','Delivered curated datasets powering the Smart Circle insights platform.'] },
  { period:'2016 — 2019', color:'#3b6fd4', title:'AVP — Casualty Treaty Pricing & Analytics', company:'SWISS RE · BANGALORE',
    highlights:['Led 8–10 pricing analysts and actuaries across Property, Engineering, Marine.','Architected Falcon — bespoke automated pricing tool for North America Auto Liability.'] },
]

export default function Experience() {
  return (
    <section id="experience" style={BG}>
      <div style={{maxWidth:'900px', margin:'0 auto', padding:'0 32px'}}>
        <div style={{textAlign:'center', marginBottom:'48px'}}>
          <p style={{fontFamily:PLAYFAIR, fontStyle:'italic', color:'#3b6fd4', fontSize:'18px', marginBottom:'8px'}}>The résumé bit</p>
          <h2 style={{fontFamily:PLAYFAIR, fontSize:'clamp(52px,9vw,88px)', fontWeight:900, color:'#1a2456', textTransform:'uppercase', lineHeight:1}}>HIGHLIGHTS</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px'}}>
          {experiences.map((exp, idx) => (
            <div key={idx} style={{background:'white', borderRadius:'16px', padding:'24px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
              <span style={{background:exp.color, color:'white', fontSize:'11px', fontWeight:800, padding:'4px 12px', borderRadius:'999px', display:'inline-block', marginBottom:'12px', letterSpacing:'0.04em'}}>{exp.period}</span>
              <h3 style={{fontFamily:PLAYFAIR, fontStyle:'italic', fontWeight:700, color:'#1a2456', fontSize:'17px', lineHeight:1.3, marginBottom:'4px'}}>{exp.title}</h3>
              <p style={{fontSize:'10px', fontWeight:700, letterSpacing:'0.1em', color:'#9ca3af', marginBottom:'14px'}}>{exp.company}</p>
              <ul style={{listStyle:'none', padding:0, margin:0}}>
                {exp.highlights.map((h, hIdx) => (
                  <li key={hIdx} style={{display:'flex', gap:'8px', marginBottom:'8px', fontSize:'13px', color:'#1a2456', lineHeight:1.6}}>
                    <span style={{color:'#e91e8c', flexShrink:0, marginTop:'2px'}}>●</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
