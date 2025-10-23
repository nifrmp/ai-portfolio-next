import FloatingChat from "./components/FloatingChat";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Nicole’s Green Portfolio",
  description: "Full-stack developer • AI tinkerer • maker of green things",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "'Segoe UI', sans-serif",
          backgroundColor: "#9caf88",
          color: "#f8d7da",
        }}
      >
        {/* HEADER + NAVBAR */}
        <header
          style={{
            textAlign: "center",
            padding: "1rem 0 0.5rem",
            backgroundColor: "#7c9473",
            color: "#f8d7da",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ marginBottom: "0.4rem" }}>🌿 Nicole’s Green Portfolio</h2>
          <p style={{ margin: 0, fontSize: "0.9rem" }}>
            full-stack • creative • AI tinkerer
          </p>

          {/* NAVBAR */}
          <nav
            style={{
              marginTop: "0.7rem",
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
            }}
          >
            <Link
              href="/projects"
              className="nav-link"
              style={{
                color: "#f8d7da",
                textDecoration: "none",
                fontWeight: "bold",
                transition: "color 0.3s",
              }}
            >
              Projects
            </Link>

            <Link
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              style={{
                color: "#f8d7da",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              GitHub
            </Link>

            <Link
              href="/"
              className="nav-link"
              style={{
                color: "#f8d7da",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              AI
            </Link>
          </nav>
        </header>

        {/* MAIN CONTENT */}
        <main style={{ minHeight: "80vh", padding: "2rem" }}>{children}</main>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            padding: "1rem",
            backgroundColor: "#7c9473",
            color: "#f8d7da",
            fontSize: "0.9rem",
            boxShadow: "0 -2px 10px rgba(0,0,0,0.2)",
          }}
        >
          © {new Date().getFullYear()} Nicole Frimpong • Made with 💗 and AI
        </footer>

        {/* 🌿 Floating Chat Bubble */}
        <FloatingChat />
      </body>
    </html>
  );
}

