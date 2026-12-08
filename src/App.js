import React, { useState } from "react";
import Axios from "axios";
import { WeatherIcons } from "./WeatherIcons";
import WeatherComponent from "./components/WeatherComponent";
import CityComponent from "./components/CityComponent";
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container'
function App() {
  const [city, updateCity] = useState();
  const [weather, updateWeather] = useState();
  const [error, setError] = useState("");
  const fetchWeather = async (e) => {
    e.preventDefault();
    const APIKEY = "9dafacfc1d68121c655e935765d57df7";
    try{
    const response = await Axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`,
    );
    updateWeather(response.data);
    setError("")
}
catch(err){
    setError("Error occurs please provide the correct city")
}
  };
  return (
    <Container>
      <h3 className="text-center">XENO WEATHER APP</h3>
      {city && weather ? (
        <WeatherComponent weather={weather} city={city} />
      ) : (
        <CityComponent updateCity={updateCity} fetchWeather={fetchWeather} />
      )}

      {error && (
  <Modal show={true} onHide={() => setError("")}>
    <Modal.Header closeButton>
      <Modal.Title>Error</Modal.Title>
    </Modal.Header>

    <Modal.Body>{error}</Modal.Body>

    <Modal.Footer>
      <Button variant="secondary" onClick={() => setError("")}>
        Close
      </Button>
    </Modal.Footer>
  </Modal>
)}
    </Container>
  );
}

export default App;
