import { useState } from "react";
import WeatherSearch from "./WeatherSearch";
import WeatherResult from "./WeatherResult";
import CityResult from "./CityResult";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [cities, setCities] = useState(null);
  const fetchWeather = async (city) => {
    setError("");
    setWeather(null);
    setCities(null);
    try {
      const res = await fetch(`http://localhost:3000/api/weather?city=${city}`);
      const data = await res.json();
      console.log(res.status);
      if (res.status !== 200) {
        setError("City not found!");
      } else {
        setWeather({ ...data, city });
      }
    } catch (err) {
      setError("Server error. Is your backend running?");
    }
  };
  const fetchCities = async () => {
    setError("");
    setWeather(null);
    setCities(null);
    try {
      const res = await fetch(`http://localhost:3000/api/cities`);
      const data = await res.json();
      if (res.status !== 200) {
        setError("No cities found!");
      } else {
        setCities(data);
      }
    } catch (err) {
      setError("Server error. Is your backend running?");
    }
  };
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Weather Lookup</h1>
      <WeatherSearch onSearch={fetchWeather} getCities={fetchCities} />
      {weather ? (
        <WeatherResult weather={weather} error={error} />
      ) : cities ? (
        <CityResult cities={cities} error={error}></CityResult>
      ) : null}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    padding: "40px",
    maxWidth: "400px",
    margin: "50px auto",
    textAlign: "center",
    border: "1px solid #ccc",
    borderRadius: "10px",
    paddingTop: "40px",
    marginTop: "200px",
  },
  title: {
    marginBottom: "20px",
  },
};
