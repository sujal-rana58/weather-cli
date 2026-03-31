// Weather CLI App
// This script fetches and displays the current weather for a given city using the OpenWeatherMap API.

// Load environment variables from .env file
require('dotenv').config();

// Import axios for making HTTP requests
const axios = require('axios');

// Retrieve API key from environment variables
const apiKey = process.env.API_KEY;
// Get city name from command-line arguments (third element in argv array)
const city = process.argv[2];

// Check if city is provided; if not, show usage and exit
if (!city) {
  console.log('Usage: node index.js <city>');
  process.exit(1);
}

// Asynchronous function to fetch weather data
async function getWeather(city) {
  try {
    // Make GET request to OpenWeatherMap API with city, API key, and metric units
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

    // Destructure the response data to extract city name, temperature, and weather description
    const { name, main: { temp }, weather: [{ description }] } = response.data;

    // Capitalize the first letter of the weather description
    const capitalizedDescription = description.charAt(0).toUpperCase() + description.slice(1);

    // Log the weather information using the API's city name
    console.log(`Weather in ${name}: ${temp}°C, ${capitalizedDescription}`);
  } catch (error) {
    // Handle specific error for city not found (404 status)
    if (error.response && error.response.status === 404) {
      console.log(`City "${city}" not found. Please check the city name and try again.`);
    } else {
      // Handle general errors (network issues, API errors, etc.)
      console.log('An error occurred while fetching the weather data. Please try again later.');
    }
  }
}

// Call the function with the provided city
getWeather(city);