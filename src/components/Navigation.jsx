export default function Navigation({ onChatClick }) {
  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:50,
      background:'#dce8f7',
      borderBottom:'1px solid #b8d0ef',
    }}>
      <div style={{maxWidth:'900px', margin:'0 auto', padding:'16px 32px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{display:'flex', gap:'32px'}}>
          {['Work','About','Stack'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              fontSize:'11px', fontWeight:800, letterSpacing:'0.1em',
              textTransform:'uppercase', color:'#1a2456', textDecoration:'none',
              opacity:0.9,
            }}>{item}</a>
          ))}
        </div>

        <a href="#" style={{
          width:'36px', height:'36px', borderRadius:'50%',
          border:'2px solid #1a2456',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'9px', fontWeight:800, letterSpacing:'0.05em',
          color:'#1a2456', textDecoration:'none',
        }}>MY</a>

        <div style={{display:'flex', gap:'32px'}}>
          {[['Experience','#experience'],['Ask AI','#chat'],['Contact','#contact']].map(([label, href]) => (
            <a key={label} href={href}
              onClick={label === 'Ask AI' ? (e) => { e.preventDefault(); onChatClick() } : undefined}
              style={{
                fontSize:'11px', fontWeight:800, letterSpacing:'0.1em',
                textTransform:'uppercase', color:'#1a2456', textDecoration:'none',
                opacity:0.9, cursor:'pointer',
              }}
            >{label}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}
