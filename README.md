# 🌤️ Weather Now

A simple and responsive weather application built with **React + Vite** and styled using **Tailwind CSS**.  
It fetches real-time weather data and forecasts using a **public API (Open-Meteo)** without authentication.  

---

## 🚀 Features
- 🌍 Search cities with autocomplete (city, state, country)  
- 🌦️ Display current temperature, wind speed, humidity, and "feels like" temperature  
- 📅 24-hour forecast with temperature, wind, and precipitation probability  
- 📱 Responsive design (mobile & desktop friendly)  
- 🎨 Dynamic background images based on temperature/weather  
- ⚡ Debounced API calls for optimized performance  
- 🛠️ Error handling (network issues, city not found, etc.)  

---

## 📂 Project Structure

```
weather-now/
├── public/
│   ├── backgrounds/
│   │   ├── clear.jpg
│   │   ├── cloudy.jpg
│   │   ├── default.jpg
│   │   ├── rain.jpg
│   │   ├── snow.jpg
│   │   └── thunder.jpg
│   ├── forecast_list.png       # screenshots (optional)
│   ├── home_page.png           # screenshots (optional)
│   └── vite.svg
│
├── src/
│   ├── api/
│   │   └── weatherApi.js       # Handles API calls
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── ErrorMessage.jsx
│   │   ├── ForecastList.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── SearchBar.jsx
│   │   └── WeatherCard.jsx
│   ├── utils/
│   │   └── debounce.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚡ Installation & Setup

1. Clone the repository  
   ```bash
   git clone https://github.com/Yash8171/Weather-Now.git
   cd Weather-Now/weather-now
   ```

2. Install dependencies  
   ```bash
   npm install
   ```

3. Run locally  
   ```bash
   npm run dev
   ```

4. Build for production  
   ```bash
   npm run build
   ```

---

## 🌐 Deployment
This project can be easily deployed on **Netlify** or **Vercel**:

- For **Netlify**:
  1. Push your code to GitHub
  2. Go to [Netlify Dashboard](https://app.netlify.com/)
  3. New site → Import from GitHub
  4. Select repo → Build command: `npm run build` → Publish directory: `dist`
  5. Deploy 🎉

---

## 📸 Screenshots
### Home Page
![Home Page](public/home_page.png)

### Forecast List
![Forecast](public/forecast_list.png)

---

## 🛠️ Tech Stack
- **Frontend**: React (Vite)  
- **Styling**: Tailwind CSS  
- **Animations**: Framer Motion  
- **API**: Open-Meteo  

---

## 👤 Author
**Yash Kumar Sahu**  
- 🌐 [Portfolio](https://yks.netlify.app/)  
- 💼 [LinkedIn](https://www.linkedin.com/in/yash-kumar-sahu-b634b7251)  
- 📂 [GitHub](https://github.com/Yash8171)  
