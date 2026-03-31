require('dotenv').config();

const axios = require('axios');

const apiKey = process.env.API_KEY;
const city = process.argv[2];

if (!city) {
  console.log('Usage: node index.js <city>');
  process.exit(1);
}

async function getWeather(city) {
  try {
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const { name, main: { temp }, weather: [{ description }] } = response.data;
    console.log(`Weather in ${name}: ${temp}°C, ${description.charAt(0).toUpperCase() + description.slice(1)}`);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log(`City "${city}" not found. Please check the city name and try again.`);
    } else {
      console.log('An error occurred while fetching the weather data. Please try again later.');
    }
  }
}

getWeather(city);