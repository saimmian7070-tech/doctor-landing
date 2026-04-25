export default function Services() {
  const data = ["General Checkup", "Cardiology", "Dental Care", "Neurology"]

  return (
    <section>
      <h2>Our Services</h2>

      <div style={styles.grid}>
        {data.map((item, i) => (
          <div key={i} style={styles.card}>
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "30px"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    textAlign: "center",
    fontWeight: 500
  }
}