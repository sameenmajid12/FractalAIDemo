export default function CityResult({ cities, error }) {
  console.log(cities);
  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!cities) {
    return null;
  }

  return (
    <div style={styles.card}>
      {cities.map((city)=>{
        return(        <h2>{city}</h2>
)
      })}
    </div>
  );
}

const styles = {
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#f9f9f9",
  },
};
