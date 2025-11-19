import { useState } from "react";

export default function WeatherSearch({ onSearch, getCities }) {
  const [city, setCity] = useState("");

  const handleSearchWeather = (e) => {
    e.preventDefault();
    if (city.trim() === "") return;
    onSearch(city);
  };

  return (
    <div style={styles.form}>
      <input
        type="text"
        placeholder="Enter a city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleSearchWeather} type="submit" style={styles.button}>
        Get Weather
      </button>
      <button onClick={getCities} style={styles.cityButton}>Get available cities</button>
      </div>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4e8cff",
    color: "white",
    cursor: "pointer",
  },
  cityButton:{
      padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    color: "#4e8cff",
    border:"1px solid #4e8cff",
    cursor: "pointer",
  }
};
