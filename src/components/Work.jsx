const PLAYFAIR = "'Playfair Display', Georgia, serif"

export default function Work() {
  return (
    <section id="work" style={{background:'#dce8f7', backgroundImage:'repeating-linear-gradient(transparent, transparent 31px, #b8d0ef 31px, #b8d0ef 32px)', padding:'80px 0'}}>
      <div style={{maxWidth:'900px', margin:'0 auto', padding:'0 32px'}}>
        <div style={{textAlign:'center', marginBottom:'48px'}}>
          <p style={{fontFamily:PLAYFAIR, fontStyle:'italic', color:'#3b6fd4', fontSize:'18px', marginBottom:'8px'}}>Ready to nerd out?</p>
          <h2 style={{fontFamily:PLAYFAIR, fontSize:'clamp(52px,9vw,88px)', fontWeight:900, color:'#1a2456', textTransform:'uppercase', lineHeight:1}}>THE WORK</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px'}}>
          <div style={{borderRadius:'16px', overflow:'hidden', background:'white', boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
            <div style={{background:'linear-gradient(135deg, #f9a8d4 0%, #ec4899 100%)', padding:'32px 28px', minHeight:'160px', display:'flex', alignItems:'flex-end'}}>
              <h3 style={{fontFamily:PLAYFAIR, fontStyle:'italic', fontWeight:700, color:'white', fontSize:'24px'}}>LED · Casualty ADM</h3>
            </div>
            <div style={{padding:'20px 24px'}}>
              <p style={{color:'#1a2456', fontSize:'14px', lineHeight:1.7}}>Unified casualty data platform on Databricks powering pricing, underwriting and portfolio steering across a ~USD 2B book.</p>
            </div>
          </div>
          <div style={{borderRadius:'16px', overflow:'hidden', background:'white', boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
            <div style={{background:'linear-gradient(135deg, #c084fc 0%, #7c3aed 100%)', padding:'32px 28px', minHeight:'160px', display:'flex', alignItems:'flex-end'}}>
              <h3 style={{fontFamily:PLAYFAIR, fontStyle:'italic', fontWeight:700, color:'white', fontSize:'24px'}}>SMASH</h3>
            </div>
            <div style={{padding:'20px 24px'}}>
              <p style={{color:'#1a2456', fontSize:'14px', lineHeight:1.7}}>Automated parameterisation across 450+ portfolio parameters. Saved 2,500+ hours a year of manual toil.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
