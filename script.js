const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultArea = document.getElementById('result-area');

searchButton.addEventListener('click', () => {
    const countryName = searchInput.value;
    
    if (countryName) {
        searchCountry(countryName);
    } else {
        resultArea.innerHTML = `<p class="error-message">Por favor, digite o nome de um país.</p>`;
    }
});

async function searchCountry(name) {
    const url = `https://restcountries.com/v3.1/name/${name}`;
    resultArea.innerHTML = "<p style='background-color: white; padding: 10px; border-radius: 5px;'>Buscando...</p>";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('País não encontrado.');
        }
        const data = await response.json();
        displayCountryInfo(data); 
    } catch (error) {
        resultArea.innerHTML = `<p class="error-message">Não foi possível encontrar o país. Tente novamente.</p>`;
        console.error("Erro na busca:", error);
    }
}

function displayCountryInfo(data) {
    const country = data[0];
    const nome = country.name.common;
    const capital = country.capital ? country.capital[0] : 'Não informado';
    const bandeiraURL = country.flags.svg;
    const moedaChave = Object.keys(country.currencies)[0];
    const moedaNome = country.currencies[moedaChave].name;
    const linkPontosTuristicos = `https://www.google.com/search?q=pontos+turisticos+em+${capital}`;

    const html = `
        <div class="country-card">
            <h2>${nome}</h2>
            <img src="${bandeiraURL}" alt="Bandeira de ${nome}">
            <p><strong>Capital:</strong> ${capital}</p>
            <p><strong>Moeda:</strong> ${moedaNome}</p>
            <a href="${linkPontosTuristicos}" target="_blank">Ver Pontos Turísticos</a>
        </div>
    `;

    resultArea.innerHTML = html;
}