export default function Projects() {
  const projects = [
    { title: "Green Portfolio", tech: "Vue → Next migration", year: 2025, desc: "Made it cleaner and faster." },
    { title: "SpaceX Crew Explorer", tech: "React + Fetch", year: 2025, desc: "Uses SpaceX public API." },
    { title: "CIFAR-10 Playground", tech: "Python + PyTorch", year: 2025, desc: "Training experiments and visualizations." },
  ];
  return (
    <main>
      <h2>Projects</h2>
      <div style={{display:"grid", gap:16, gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))"}}>
        {projects.map((p, i) => (
          <article key={i} style={{background:"#0f172a", border:"1px solid #1c2740", borderRadius:16, padding:16}}>
            <h3 style={{marginTop:0, color:"#c6d4ff"}}>{p.title}</h3>
            <p style={{margin:"6px 0", color:"#a9b4d0"}}>{p.desc}</p>
            <p style={{margin:0, fontSize:14, color:"#8fb3ff"}}>{p.tech} • {p.year}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
