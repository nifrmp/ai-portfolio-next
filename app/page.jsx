export default function Projects() {
  const projects = [
    {
      title: "Green Portfolio",
      desc: "Made it cleaner and faster.",
      tech: "Vue → Next migration • 2025",
    },
    {
      title: "SpaceX Crew Explorer",
      desc: "Uses SpaceX public API.",
      tech: "React + Fetch • 2025",
    },
    {
      title: "CIFAR-10 Playground",
      desc: "Training experiments and visualizations.",
      tech: "Python + PyTorch • 2025",
    },
    {
      title: "House of the Dragon Game",
      desc: "A JavaScript canvas game featuring dragons dodging obstacles.",
      tech: "JS + Canvas • 2024",
    },
    {
      title: "Pokémon API App",
      desc: "Displays Pokémon images and data fetched using Axios.",
      tech: "Node.js + Express • 2024",
    },
    {
      title: "NASA Mars Grid Gallery",
      desc: "Shows NASA’s Mars Rover photos in a responsive CSS Grid layout.",
      tech: "Materialize CSS + NASA API • 2024",
    },
  ];

  return (
    <main
      style={{
        color: "#f1faee",
        backgroundColor: "#1b4332",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#f8d7da" }}>🌿 Projects</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        {projects.map((p, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "#0b1f1a",
              borderRadius: "12px",
              padding: "1rem",
              boxShadow: "0 0 10px rgba(0,0,0,0.4)",
            }}
          >
            <h3 style={{ color: "#95d5b2" }}>{p.title}</h3>
            <p>{p.desc}</p>
            <small style={{ color: "#a8dadc" }}>{p.tech}</small>
          </div>
        ))}
      </div>
    </main>
  );
}
