import React, { useState } from 'react';

interface SidebarProps {
  clouds: number;
  humidity: number;
  wind: number;
  rain: string;
  onSearch: (city: string) => void; 
}

const Sidebar: React.FC<SidebarProps> = ({ clouds, humidity, wind, onSearch }) => {
  
  const [cityInput, setCityInput] = useState("");

  const popularCities = ["Birmingham", "Manchester", "New York", "Osh"];

  const handleSearchClick = () => {
    if (cityInput.trim()) {
      onSearch(cityInput);
      setCityInput("");    
    }
  };

  return (
    <div className="sidebar">
      <div className="search-section">
        <input 
          type="text" 
          placeholder="Another location" 
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
        />
        <button className="search-btn" onClick={handleSearchClick}>
          🔍
        </button>
      </div>

     
      <ul className="location-list">
        {popularCities.map((city) => (
          <li key={city} onClick={() => onSearch(city)}>
            {city}
          </li>
        ))}
      </ul>

      <div className="details">
        <h4 style={{ marginBottom: '20px', textTransform: 'uppercase' }}>Weather Details</h4>
        
        <div className="detail-row">
          <span>Cloudy</span>
          <span>{clouds}%</span>
        </div>
        
        <div className="detail-row">
          <span>Humidity</span>
          <span>{humidity}%</span>
        </div>
        
        <div className="detail-row">
          <span>Wind</span>
          <span>{wind} km/h</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;