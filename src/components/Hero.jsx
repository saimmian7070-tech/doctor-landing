export default function Hero() {
  return (
    <section style={styles.hero}>
      <div>
        <h1>Modern Healthcare for a Better Life</h1>
        <p>
          Trusted medical care with professional doctors and advanced facilities.
        </p>
        <button>Get Started</button>
      </div>

      <div style={styles.card}>
        <img
          src="https://images.unsplash.com/photo-1580281657527-47f249e8f5f0"
          style={styles.img}
        />
      </div>
    </section>
  )
}

const styles = {
  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "40px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
  },
  img: {
    width: "400px",
    borderRadius: "15px"
  }
}