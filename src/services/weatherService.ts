
import { WeatherData, DailyForecast } from '../types';

const getWeatherCondition = (code: number): string => {
  if (code === 0) return 'Clear';
  if (code >= 1 && code <= 3) return 'Cloudy';
  if (code >= 45 && code <= 48) return 'Fog';
  if (code >= 51 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 99) return 'Storm';
  return 'Unknown';
};

export const getCoordinates = async (city: string, lang: string = 'en'): Promise<{lat: number, lon: number, name: string} | null> => {
  if (!city) return null;
  try {
    // Pass the language to the API to get localized city names (e.g., "Shanghai" vs "上海市")
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${lang}&format=json`);
    const data = await response.json();
    if (data.results && data.results.length > 0) {
        return {
            lat: data.results[0].latitude,
            lon: data.results[0].longitude,
            name: data.results[0].name
        };
    }
    return null;
  } catch (e) {
    console.error("Geocoding failed", e);
    return null;
  }
};

export const getWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
  try {
    // Using Open-Meteo free API with daily forecast parameters
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`
    );
    const data = await response.json();
    
    // Process Daily Data
    const dailyData: DailyForecast[] = [];
    if (data.daily && data.daily.time) {
        // We take the next 7 days
        for (let i = 0; i < Math.min(7, data.daily.time.length); i++) {
            const dateObj = new Date(data.daily.time[i]);
            const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' }); // Mon, Tue
            
            dailyData.push({
                date: data.daily.time[i],
                dayName: i === 0 ? 'Today' : dayName,
                maxTemp: Math.round(data.daily.temperature_2m_max[i]),
                minTemp: Math.round(data.daily.temperature_2m_min[i]),
                iconCode: data.daily.weathercode[i],
                conditionText: getWeatherCondition(data.daily.weathercode[i])
            });
        }
    }

    return {
      temp: Math.round(data.current_weather.temperature),
      conditionText: getWeatherCondition(data.current_weather.weathercode),
      iconCode: data.current_weather.weathercode,
      city: 'Local Weather',
      daily: dailyData
    };
  } catch (error) {
    console.error("Failed to fetch weather", error);
    throw error;
  }
};

export const getUserLocation = (): Promise<{ lat: number; lon: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      // Default to New York if no geolocation support
      resolve({ lat: 40.7128, lon: -74.0060 });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      () => {
        // Default to New York on error/deny
        resolve({ lat: 40.7128, lon: -74.0060 });
      }
    );
  });
};
