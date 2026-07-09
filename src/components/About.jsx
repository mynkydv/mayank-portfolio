const PHOTO = "https://mayank-yadav21.lovable.app/__l5e/assets-v1/4055a6b8-d406-429b-8076-03221cb5f759/mayank.jpg"
const PLAYFAIR = "'Playfair Display', Georgia, serif"

export default function About() {
  return (
    <section id="about" style={{background:'#dce8f7', backgroundImage:'repeating-linear-gradient(transparent, transparent 31px, #b8d0ef 31px, #b8d0ef 32px)', padding:'80px 0'}}>
      <div style={{maxWidth:'900px', margin:'0 auto', padding:'0 32px'}}>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px', alignItems:'start'}}>
          <div>
            <div style={{background:'white', padding:'10px 10px 44px 10px', boxShadow:'3px 5px 20px rgba(0,0,0,0.18)', display:'inline-block'}}>
              <img src={PHOTO} alt="Mayank Yadav" style={{width:'180px', height:'220px', objectFit:'cover', display:'block'}} />
            </div>
          </div>
          <div>
            <p style={{fontFamily:PLAYFAIR, fontStyle:'italic', color:'#3b6fd4', fontSize:'18px', marginBottom:'6px'}}>Meet Mayank</p>
            <h2 style={{fontFamily:PLAYFAIR, fontSize:'clamp(36px,5vw,56px)', fontWeight:900, color:'#1a2456', textTransform:'uppercase', lineHeight:1, marginBottom:'24px'}}>ABOUT ME</h2>
            <p style={{color:'#1a2456', fontSize:'14px', lineHeight:1.8, marginBottom:'16px'}}>I sit at the seam between the boardroom and the whiteboard — architecting data platforms on Databricks & Azure, building global Centres of Excellence, and shipping AI/ML that earns its keep on a multi-billion-dollar book.</p>
            <p style={{color:'#1a2456', fontSize:'14px', lineHeight:1.8, marginBottom:'20px'}}>Started as a Systems Engineer at Aviva UK, then a long run at Swiss Re from analyst to Vice President. Based in Bangalore, powered by absurd amounts of filter coffee.</p>
            <p style={{fontFamily:PLAYFAIR, fontStyle:'italic', color:'#3b6fd4', fontSize:'14px'}}>Fun fact — I once de-risked USD 20B of exposure in a single quarter.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
