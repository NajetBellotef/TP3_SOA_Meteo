// Remplacez 'VOTRE_CLE_ICI' par votre véritable clé API OpenWeatherMap
const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07"; 

// Point 5 : URL configurée pour Sousse, en Français (lang=fr) et Celsius (units=metric)
const BASE_URL = `https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&units=metric&lang=fr&q=`;

function getWeatherData(city, callback) {
    const url = BASE_URL + city;

    // Point 3 : Utilisation de fetch
    fetch(url)
        .then((res) => {
            if (!res.ok) throw new Error("Erreur lors de la récupération");
            return res.json();
        })
        .then((weatherData) => {
            // Point 4 : On passe les données au callback
            callback(null, weatherData);
        })
        .catch((error) => callback(error, null));
}

// Point 4 : Exécution du callback pour afficher les paramètres demandés
getWeatherData("Sousse", (err, data) => {
    if (err) {
        console.error("Erreur :", err.message);
        return;
    }
    console.log("--- RÉSULTAT FETCH (SOUSSE) ---");
    console.log("Description : " + data.weather[0].description);
    console.log("Température : " + data.main.temp + "°C");
    console.log("Humidité    : " + data.main.humidity + "%");
});