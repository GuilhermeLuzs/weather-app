import './WeatherCard.css';

const WeatherCard = ({ title, value, icon, unit }) => {
  return (
    <div className="weather-detail-card">
      <div className="card-content">
        <p className="card-title">{title}</p>
        <div className="card-value">
          <div className="icon-container">
            <span className="material-icons">{icon}</span>
          </div>
          <h3>
            {value} {unit && <span className="unit">{unit}</span>}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;