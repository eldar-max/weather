import axios from "axios";
import { useEffect, useState } from "react";
import MainDisplay from "./components/MaiDispiay";
import Sidebar from "./components/Sidebar";
import Loading from "./components/Loading";


const API_BASE = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "2a44318a88c074e4bdbd09721e9f08b6";

const App = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  
  const fetchWeather = (cityName: string) => {
    setLoading(true);
    
    axios
      .get(`${API_BASE}?q=${cityName}&appid=${API_KEY}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка:", err);
        alert("Город не найден!");
        setLoading(false);
      });
  };


  useEffect(() => {
    fetchWeather("Bishkek");
  }, []);

  if (loading && !data) return <Loading />;

  return (
    <div className="app-container">
      <div className="overlay">
        {data && (
          <>
            
            <MainDisplay
              temp={Math.round(data.main.temp - 273.15)}
              city={data.name}
              description={data.weather[0].description}
              icon={data.weather[0].icon}
            />

            
            <Sidebar
              clouds={data.clouds.all}
              humidity={data.main.humidity}
              wind={data.wind.speed}
              rain={data.weather?.[0].main || ""}
              onSearch={fetchWeather} 
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;