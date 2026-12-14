# WeatherWise – Weather Forecast App

## Course
SODV2205-02 – Mobile Application Development with React Native

## Team Name
WeatherWise

## Team Members
- Ramandeep Kaur
- Navdeep Singh

## Project Overview
WeatherWise is a React Native mobile application that
allows users to search for cities, check current weather
conditions, view a 7-day forecast, and explore detailed
weather information.

The application retrieves live weather data from the
Open-Meteo API without using a local database.

## Target Users
Students, commuters, travelers, and anyone who wants
to check weather conditions before planning their day.

## Features
- Search weather by city name
- Display current temperature and weather conditions
- View a 7-day weather forecast
- View detailed weather information
- Display humidity, wind speed and precipitation probability
- Display feels-like temperature
- Loading indicators
- Invalid city and network error handling
- Navigation between three screens

## Technologies Used
- React Native
- Expo
- JavaScript
- Axios
- Async/Await
- React Navigation
- useState
- useEffect
- Custom Hooks
- FlatList
- Expo Vector Icons
- Flexbox and StyleSheet

## API Used
Open-Meteo Weather API

https://open-meteo.com/

The application uses geocoding to find city coordinates
and the forecast API to retrieve weather information.

## Application Screens

### Home Screen
Allows users to search for a city and view current
weather conditions.

### Forecast Screen
Displays a 7-day weather forecast using FlatList,
including daily high and low temperatures.

### Details Screen
Displays detailed weather information for a selected
forecast day.

## Screen Flow

Home Screen → Forecast Screen → Details Screen

## Installation and Setup

1. Install Node.js.
2. Clone or download the GitHub repository.
3. Open the project in Visual Studio Code.
4. Install dependencies:

   npm install

5. Start the application:

   npx expo start

6. Scan the QR code using Expo Go.

## Planned Team Contributions

### Ramandeep Kaur – 50%
- Project proposal
- Home and Forecast screen design
- API integration using Axios
- Reusable components
- Search and forecast testing

### Navdeep Singh – 50%
- Weather Details screen design
- React Navigation
- React Hooks and FlatList
- Navigation and details testing
- Documentation and GitHub updates

## Testing
- Application launch
- City search
- Weather data retrieval
- 7-day forecast
- Weather details
- Back navigation
- Invalid city error handling

## GitHub Repository

https://github.com/rmadahar923-lab/WeatherWise-ReactNative

## Conclusion
WeatherWise provides a simple and user-friendly way
to access live weather information using React Native
and a public third-party API.