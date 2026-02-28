import React from 'react';

interface MainDisplayProps {
  temp: number;
  city: string;
  description: string;
  icon: string;
}

const MainDisplay: React.FC<MainDisplayProps> = ({ temp, city, description }) => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('en-GB', { 
    weekday: 'long', day: 'numeric', month: 'short', year: '2-digit' 
  });

  return (
    <div className="main-display">
      <div className="logo" style={{ fontSize: '24px', fontWeight: 'bold' }}>the.weather</div>
      
      <div className="weather-info">
        <h1 className="temp">{temp}°</h1>
        <div className="location-details">
          <h2 className="city">{city}</h2>
          <p style={{ margin: 0, opacity: 0.8 }}>{timeStr} - {dateStr}</p>
        </div>
        <div className="condition" style={{ marginLeft: '20px', textAlign: 'center' }}>
          <p style={{ margin: 0 }}>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default MainDisplay;