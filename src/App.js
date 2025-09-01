import { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import MainWeatherCard from './components/MainWeatherCard/MainWeatherCard';
import WeatherCard from './components/WeatherCard/WeatherCard';
import './App.css';

const API_KEY = '14d4d4e75e08f774d5488f847a356fca';

function App() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt`
      );
      if (!response.ok) {
        throw new Error('Erro ao buscar dados climáticos');
      }
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByAddress = async () => {
    if (!location.trim()) {
      setError('Por favor, insira um endereço válido.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const geoResponse = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${API_KEY}`
      );
      
      if (!geoResponse.ok) {
        throw new Error('Erro ao buscar localização');
      }
      
      const geoData = await geoResponse.json();
      
      if (geoData.length === 0) {
        throw new Error('Localização não encontrada.');
      }
      
      const { lat, lon } = geoData[0];
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt`
      );
      
      if (!weatherResponse.ok) {
        throw new Error('Erro ao buscar dados climáticos');
      }
      
      const weatherData = await weatherResponse.json();
      setWeatherData(weatherData);
    } catch (err) {
      setError(err.message || 'Erro ao buscar dados climáticos. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          setError('Não foi possível obter sua localização. Permita o acesso à geolocalização ou insira um endereço manualmente.');
          setLoading(false);
          console.error(err);
        }
      );
    } else {
      setError('Geolocalização não é suportada pelo seu navegador.');
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="app">
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">Previsão do Tempo</h1>
          
          <SearchBar 
            location={location}
            setLocation={setLocation}
            onSearch={fetchWeatherByAddress}
            onLocationClick={handleGeolocation}
            loading={loading}
          />
          
          {error && <div className="error-message">{error}</div>}
        </div>

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        )}

        {weatherData && !loading && (
          <div className="weather-content">
            <MainWeatherCard weatherData={weatherData} />
            
            <div className="weather-details">
              <WeatherCard 
                title="Umidade" 
                value={weatherData.main.humidity} 
                icon="water_drop" 
                unit="%" 
              />
              <WeatherCard 
                title="Vento" 
                value={(weatherData.wind.speed * 3.6).toFixed(1)} 
                icon="air" 
                unit="km/h" 
              />
              <WeatherCard 
                title="Pressão" 
                value={weatherData.main.pressure} 
                icon="compress" 
                unit="hPa" 
              />
              <WeatherCard 
                title="Visibilidade" 
                value={(weatherData.visibility / 1000).toFixed(1)} 
                icon="visibility" 
                unit="km" 
              />
              <WeatherCard 
                title="Nascer do Sol" 
                value={formatTime(weatherData.sys.sunrise)} 
                icon="wb_sunny" 
              />
              <WeatherCard 
                title="Pôr do Sol" 
                value={formatTime(weatherData.sys.sunset)} 
                icon="nights_stay" 
              />
              <WeatherCard 
                title="Nuvens" 
                value={weatherData.clouds.all} 
                icon="cloud" 
                unit="%" 
              />
            </div>
          </div>
        )}
      </div>
      
      <link 
        href="https://fonts.googleapis.com/icon?family=Material+Icons" 
        rel="stylesheet"
      />
    </div>
  );
}

export default App;