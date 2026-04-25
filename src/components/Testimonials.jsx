export default function Testimonials() {
  return (
    <section>
      <h2>What Patients Say</h2>

      <div style={styles.row}>
        <div style={styles.card}>“Amazing service and care!”</div>
        <div style={styles.card}>“Very professional doctors.”</div>
        <div style={styles.card}>“Highly recommended clinic.”</div>
      </div>
    </section>
  )
}

const styles = {
  row: {
    display: "flex",
    gap: "20px",
    marginTop: "30px",
    flexWrap: "wrap"
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    flex: 1,
    minWidth: "200px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  }
}