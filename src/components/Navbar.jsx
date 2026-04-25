export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Dr. Willian Li</h2>

      <div style={styles.links}>
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      <button>Book Appointment</button>
    </nav>
  )
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 10%",
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    position: "sticky",
    top: 0,
    borderBottom: "1px solid #e5e7eb",
    zIndex: 10
  },
  logo: { fontWeight: 700 },
  links: {
    display: "flex",
    gap: "20px"
  }
}