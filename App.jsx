import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

/* ---------- Small Layout Wrapper ---------- */
const Page = ({ title, desc }) => {
  return (
    <div style={styles.card}>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.text}>{desc}</p>
    </div>
  );
};

/* ---------- Pages (Experiments) ---------- */
function Home() {
  return <Page title="🏠 Home Page" desc="Welcome to SPA Routing Lab Manual UI." />;
}

function About() {
  return <Page title="📘 About Page" desc="Basic Client Side Routing using React Router." />;
}

function Contact() {
  return <Page title="📞 Contact Page" desc="Navigation using Link Component." />;
}

function Dashboard() {
  return <Page title="📊 Dashboard" desc="Multi-Page SPA Example." />;
}

function Profile() {
  return <Page title="👤 Profile" desc="User Profile inside SPA routing." />;
}

function NotFound() {
  return <Page title="⚠️ 404" desc="Page Not Found (Fallback Route)." />;
}

/* ================== APP ================== */
export default function App() {
  return (
    <BrowserRouter>
      <div style={styles.container}>
        
        {/* 🔥 Header */}
        <h1 style={styles.header}> SPA Routing Lab Manual</h1>

        {/* 🔗 Navigation (Experiment 2) */}
        <nav style={styles.nav}>
          <Link style={styles.link} to="/">Home</Link>
          <Link style={styles.link} to="/about">About</Link>
          <Link style={styles.link} to="/contact">Contact</Link>
          <Link style={styles.link} to="/dashboard">Dashboard</Link>
          <Link style={styles.link} to="/profile">Profile</Link>
        </nav>

        {/* 📍 Routes (Experiment 1,3,4) */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

/* ---------- Styles (Beautiful UI) ---------- */
const styles = {
  container: {
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    padding: "30px",
    color: "white",
    textAlign: "center",
  },
  header: {
    fontSize: "32px",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  nav: {
    background: "rgba(255,255,255,0.08)",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    backdropFilter: "blur(8px)",
  },
  link: {
    textDecoration: "none",
    color: "#38bdf8",
    fontWeight: "bold",
    padding: "6px 10px",
    borderRadius: "8px",
    transition: "0.3s",
  },
  card: {
    maxWidth: "600px",
    margin: "auto",
    padding: "40px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.08)",
    boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
    backdropFilter: "blur(10px)",
  },
  title: {
    fontSize: "28px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "18px",
    opacity: 0.9,
  },
};
