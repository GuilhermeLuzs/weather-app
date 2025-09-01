import './MainWeatherCard.css';

const MainWeatherCard = ({ weatherData }) => {
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('pt-BR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="main-weather-card">
      <div className="weather-header">
        <div>
          <h2 className="location">
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <p className="date">{formatDate(weatherData.dt)}</p>
        </div>
        <div className="feels-like">
          <p>Sensação: {Math.round(weatherData.main.feels_like)}°C</p>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <img 
            src={getWeatherIcon(weatherData.weather[0].icon)} 
            alt={weatherData.weather[0].description} 
            className="weather-icon"
          />
          <div className='div-temp'>
            <h1 className="temperature">
              {Math.round(weatherData.main.temp)}°
            </h1>
            <p className="weather-description">
              {weatherData.weather[0].description}
            </p>
          </div>
        </div>

        <div className="min-max-temp">
          <div className="temp-card min-temp">
            <span className="material-icons">nights_stay</span>
            <div>
              <p>Mínima</p>
              <h3>{Math.round(weatherData.main.temp_min)}°C</h3>
            </div>
          </div>
          <div className="temp-card max-temp">
            <span className="material-icons">wb_sunny</span>
            <div>
              <p>Máxima</p>
              <h3>{Math.round(weatherData.main.temp_max)}°C</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainWeatherCard;