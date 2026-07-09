const PHOTO = "/photo.jpg"
const PLAYFAIR = "'Playfair Display', Georgia, serif"

export default function Hero() {
  return (
    <section style={{
      background:'#dce8f7',
      backgroundImage:'repeating-linear-gradient(transparent, transparent 31px, #b8d0ef 31px, #b8d0ef 32px)',
      paddingTop:'80px',
      minHeight:'100vh',
      position:'relative',
      overflow:'hidden',
    }}>
      <div style={{maxWidth:'900px', margin:'0 auto', padding:'40px 32px 0', position:'relative'}}>

        {/* Stickers scattered */}
        <div style={{position:'absolute', top:'20px', left:'0', zIndex:10}}>
          <span style={{background:'#e91e8c', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(-4deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>Databricks</span>
        </div>
        <div style={{position:'absolute', top:'14px', left:'210px', zIndex:10}}>
          <span style={{background:'#4a1060', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(2deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>GenAI ✨</span>
        </div>
        <div style={{position:'absolute', top:'20px', right:'0', zIndex:10}}>
          <span style={{background:'#2d1060', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(3deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>Portfolio Risk</span>
        </div>
        <div style={{position:'absolute', top:'240px', left:'0', zIndex:10}}>
          <span style={{background:'#2d1060', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(-3deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>Azure ML</span>
        </div>
        <div style={{position:'absolute', top:'270px', right:'20px', zIndex:10}}>
          <span style={{background:'#e91e8c', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(2deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>MLOps</span>
        </div>
        <div style={{position:'absolute', top:'350px', right:'0', zIndex:10}}>
          <span style={{background:'#2d1060', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(-2deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>Spark ⚡</span>
        </div>
        <div style={{position:'absolute', bottom:'160px', left:'170px', zIndex:10}}>
          <span style={{background:'#e91e8c', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(3deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>Python 🐍</span>
        </div>
        <div style={{position:'absolute', bottom:'140px', right:'20px', zIndex:10}}>
          <span style={{background:'#e91e8c', color:'white', padding:'7px 16px', borderRadius:'999px', fontWeight:800, fontSize:'11px', letterSpacing:'0.06em', textTransform:'uppercase', display:'inline-block', transform:'rotate(-2deg)', boxShadow:'2px 3px 8px rgba(0,0,0,0.2)'}}>Power BI 📊</span>
        </div>

        {/* Centered polaroid photo */}
        <div style={{display:'flex', justifyContent:'center', paddingTop:'60px', paddingBottom:'24px', position:'relative', zIndex:5}}>
          <div style={{background:'white', padding:'6px 6px 30px 6px', boxShadow:'3px 5px 20px rgba(0,0,0,0.18)', display:'inline-block'}}>
            <img 
              src={PHOTO} 
              alt="Mayank Yadav" 
              style={{
                width:'220px', 
                height:'260px', 
                objectFit:'cover', 
                objectPosition:'center top',
                display:'block',
                imageRendering:'auto',
              }} 
            />
          </div>
        </div>

        {/* Name */}
        <div style={{textAlign:'center', position:'relative', zIndex:5}}>
          <div style={{fontFamily:PLAYFAIR, fontSize:'clamp(72px,13vw,128px)', fontWeight:900, fontStyle:'italic', lineHeight:0.95, color:'#1a2456'}}>
            Mayank
          </div>
          <div style={{fontFamily:PLAYFAIR, fontSize:'clamp(72px,13vw,128px)', fontWeight:900, fontStyle:'italic', lineHeight:0.95, color:'#3b6fd4'}}>
            Yadav<span style={{color:'#e91e8c'}}>♥</span>
          </div>

          <p style={{fontFamily:PLAYFAIR, fontStyle:'italic', color:'#3b6fd4', fontSize:'20px', marginTop:'16px', marginBottom:'16px'}}>
            Turning data into decisions
          </p>

          <p style={{color:'#1a2456', fontSize:'15px', lineHeight:1.7, maxWidth:'400px', margin:'0 auto', paddingBottom:'40px'}}>
            VP of AI, Data & Advanced Analytics at Swiss Re. 16+ years turning messy underwriting problems into enterprise platforms that <em>actually</em> ship.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div style={{background:'#1a2456', padding:'14px 0', overflow:'hidden'}}>
        <div style={{display:'flex', animation:'marquee 35s linear infinite', whiteSpace:'nowrap'}}>
          {['AI','✦','DATA','✦','COFFEE','✦','UNDERWRITING','✦','ANALYTICS','✦','MACHINE LEARNING','✦',
            'AI','✦','DATA','✦','COFFEE','✦','UNDERWRITING','✦','ANALYTICS','✦','MACHINE LEARNING','✦',
            'AI','✦','DATA','✦','COFFEE','✦','UNDERWRITING','✦','ANALYTICS','✦','MACHINE LEARNING','✦'].map((item, i) => (
            <span key={i} style={{color:'white', fontWeight:800, fontSize:'13px', letterSpacing:'0.12em', textTransform:'uppercase', marginRight:'28px', flexShrink:0}}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
