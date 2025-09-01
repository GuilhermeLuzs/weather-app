import './SearchBar.css';

const SearchBar = ({ location, setLocation, onSearch, onLocationClick, loading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-container">
        <span className="material-icons search-icon">location_on</span>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Ex: São Paulo, BR"
          className="search-input"
          disabled={loading}
        />
      </div>
      
      <div className="search-buttons">
        <button 
          type="submit" 
          className="search-button"
          disabled={loading}
        >
          <span className="material-icons">search</span>
          Buscar
        </button>
        
        <button 
          type="button" 
          className="location-button"
          onClick={onLocationClick}
          disabled={loading}
        >
          <span className="material-icons">my_location</span>
          Minha Localização
        </button>
      </div>
    </form>
  );
};

export default SearchBar;