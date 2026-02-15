const axios = require('axios'); // On importe axios

const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";
const url = `https://api.openweathermap.org/data/2.5/weather?q=Sousse&appid=${API_KEY}&units=metric&lang=fr`;

//  Consommation avec Axios
axios.get(url)
    .then(response => {
        const data = response.data;
        console.log("--- RÉSULTAT AXIOS (SOUSSE) ---");
        console.log(`Description : ${data.weather[0].description}`);
        console.log(`Température : ${data.main.temp}°C`);
        console.log(`Humidité    : ${data.main.humidity}%`);
    })
    .catch(error => {
        console.error("Erreur avec Axios :", error.message);
    });