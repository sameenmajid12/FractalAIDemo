export default function WeatherResult({ weather }) {

  if (!weather) {
    return null;
  }

  return (
    <div style={styles.card}>
      <h2>{weather.city}</h2>
      <p>Temperature: {weather.temp}°F</p>
      <p>Condition: {weather.condition}</p>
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
