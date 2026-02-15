const axios = require('axios');

async function testerAutresAPIs() {
    try {
        // 1. RandomUser API
        const resUser = await axios.get('https://randomuser.me/api/');
        console.log("Utilisateur Aléatoire :", resUser.data.results[0].name.first);

        // 2. Open Library API (ISBN du Petit Prince)
        const isbn = "9780156012195";
        const resLib = await axios.get(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`);
        console.log("Livre OpenLibrary :", resLib.data[`ISBN:${isbn}`].title);

        // 3. NASA API
        const resNasa = await axios.get('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        console.log("Titre Photo NASA :", resNasa.data.title);

    } catch (err) {
        console.error("Erreur lors des tests :", err.message);
    }
}

testerAutresAPIs();