import React, { useState } from 'react';
import { Button } from '@mui/material';

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "d19d7e9c61e8bc8ce2b54cab903987c1";

  const search = async () => {
    if (city === "") {
      alert("Please enter a city name");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
        
        
      );
    //   console.log(response);
      const data = await response.json();

      if (data.cod === "404") {
        alert("City not found!");
        setWeather(null);
        return;
      }

      setWeather(data);
      setCity(""); 
    } catch (error) {
      console.error("Error fetching weather data:", error);
      alert("Something went wrong!");
    }
  };

  const reset = () => {
    setCity("");
    setWeather(null);
  };

  return (
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "#9caddcff" }}
    >
      <div className="card shadow p-3 text-center" style={{ width: "320px" }}>
        <div className="d-flex flex-column gap-2">
          <input
            type="text"
            placeholder="Enter city"
            className="form-control form-control-sm"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <div className="d-flex gap-2 justify-content-center">
            <Button size="small" variant="contained" color="primary" onClick={search}>
              Search
            </Button>
            <Button size="small" variant="contained" color="primary" onClick={reset}>
              Reset
            </Button>
          </div>

          <div>
            <img
              style={{ width: "70px" }}
              src="https://img.freepik.com/premium-vector/weather-icons-design-weatherrelated-png-icons-like-suns-clouds-raindrops-snowflakes_1076610-8265.jpg"
              alt="weather icon"
            />
          </div>

          <div>
            <h5 className="fw-bold mb-1">{weather?.name || "City Name"}</h5>
            <p className="text-muted small mb-0">
              {weather ? weather.weather[0].description : "Description"}
            </p>
          </div>

          <div>
            <p className="h2 text-primary fw-bold mb-1">
              {weather ? Math.round(weather.main.temp - 273.15) + "°C" : "25°C"}
            </p>
            <p className="text-muted small mb-0">
              Feels like {weather ? Math.round(weather.main.feels_like - 273.15) + "°C" : "27°C"}
            </p>
          </div>

          <div className="row g-2 mt-2">
            <div className="col-6">
              <div className="p-2 rounded bg-light small">
                <p className="mb-1 fw-semibold">Humidity</p>
                <p className="mb-0">{weather?.main.humidity || "60"}%</p>
              </div>
            </div>
            <div className="col-6">
              <div className="p-2 rounded bg-light small">
                <p className="mb-1 fw-semibold">Clouds</p>
                <p className="mb-0">{weather?.clouds.all || "20"}%</p>
              </div>
            </div>
            <div className="col-6">
              <div className="p-2 rounded bg-light small">
                <p className="mb-1 fw-semibold">Wind</p>
                <p className="mb-0">{weather?.wind.speed || "5"} m/s</p>
              </div>
            </div>
            <div className="col-6">
              <div className="p-2 rounded bg-light small">
                <p className="mb-1 fw-semibold">Visibility</p>
                <p className="mb-0">{weather ? weather.visibility / 1000 + " km" : "10 km"}</p>
              </div>
            </div>
            <div className="col-12">
              <div className="p-2 rounded bg-light small">
                <p className="mb-1 fw-semibold">Coordinates</p>
                <p className="mb-0">
                  {weather ? weather.coord.lon + " / " + weather.coord.lat : "72.8 / 19.1"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Weather;
