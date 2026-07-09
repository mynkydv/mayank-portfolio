const techs = ['Databricks','✦','Azure ML','✦','Spark','✦','Delta Lake','✦','MLflow','✦','GenAI','✦','Python','✦','R','✦','SQL','✦','Power BI','✦','Palantir Foundry','✦']

export default function TechStack() {
  return (
    <section id="stack" style={{background:'#1a2456', padding:'18px 0', overflow:'hidden'}}>
      <div className="marquee-track">
        {[...techs,...techs,...techs].map((t,i) => (
          <span key={i} style={{
            color:'white',
            fontWeight:800,
            fontSize:'15px',
            letterSpacing:'0.1em',
            textTransform:'uppercase',
            marginRight:'32px',
            flexShrink:0,
            fontFamily:'Inter, sans-serif',
          }}>
            {t}
          </span>
        ))}
      </div>
    </section>
  )
}
