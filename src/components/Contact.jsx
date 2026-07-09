export default function Contact() {
  return (
    <section id="contact" className="notebook py-20">
      <div className="max-w-5xl mx-auto px-8" style={{textAlign:'center'}}>
        <p className="serif" style={{fontStyle:'italic', color:'#3b6fd4', fontSize:'18px', marginBottom:'8px'}}>
          Don't be shy
        </p>
        <h2 className="serif" style={{
          fontSize:'clamp(52px,9vw,88px)',
          fontWeight:900,
          lineHeight:1,
          marginBottom:'20px',
        }}>
          <span style={{color:'#1a2456'}}>SAY </span>
          <span style={{color:'#3b6fd4'}}>HELLO</span>
        </h2>
        <p style={{color:'#1a2456', fontSize:'15px', marginBottom:'36px', lineHeight:1.7}}>
          Chat with my AI twin in the corner ↘ or reach out the old-fashioned way.
        </p>

        <div style={{display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap'}}>
          <a
            href="mailto:mayank.knit@gmail.com"
            style={{
              border:'2px solid #1a2456',
              color:'#1a2456',
              padding:'12px 24px',
              borderRadius:'999px',
              fontSize:'11px',
              fontWeight:800,
              letterSpacing:'0.08em',
              textTransform:'uppercase',
              textDecoration:'none',
              display:'inline-flex',
              alignItems:'center',
              gap:'8px',
              transition:'all 0.2s',
            }}
          >
            ✉ MAYANK.KNIT@GMAIL.COM
          </a>
          <a
            href="tel:+918904229674"
            style={{
              background:'#1a2456',
              color:'white',
              padding:'12px 24px',
              borderRadius:'999px',
              fontSize:'11px',
              fontWeight:800,
              letterSpacing:'0.08em',
              textTransform:'uppercase',
              textDecoration:'none',
              display:'inline-flex',
              alignItems:'center',
              gap:'8px',
            }}
          >
            📱 +918904229674
          </a>
        </div>
      </div>
    </section>
  )
}
