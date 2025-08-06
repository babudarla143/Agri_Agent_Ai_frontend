import React from 'react';
import './WeatherBox.css';
import {
  getStates,
  getDistricts,
  getSubDistricts,
  getVillages,
  getVillageLatLon,
} from '../api/locationApi';
export default function WeatherBox({
  rainfall = "--",
  temperatureMin = "--",
  temperatureMax = "--",
  humidity = "--",
  windSpeed = "--",
  windDirection = "--",
  soilMoisture = "--",
  soilTemp = "--"
}) {
  return (
    <div className="weather-card">
      <h2>Weather Forecast</h2>
      <div className="weather-grid">
        <div className="weather-item">🌧️ Rainfall: {rainfall ?? "--"} mm</div>
        <div className="weather-item">🌡️ Temp Min: {temperatureMin ?? "--"}°C</div>
        <div className="weather-item">🌡️ Temp Max: {temperatureMax ?? "--"}°C</div>
        <div className="weather-item">💧 Humidity: {humidity ?? "--"}%</div>
        <div className="weather-item">🌬️ Wind Speed: {windSpeed ?? "--"} m/s</div>
        <div className="weather-item">🧭 Wind Direction: {windDirection ?? "--"}°</div>
        <div className="weather-item">🌱 Soil Moisture: {soilMoisture ?? "--"}%</div>
        <div className="weather-item">🌡️ Soil Temp: {soilTemp ?? "--"}°C</div>
      </div>
    </div>
  );
}
