
// Variáveis e seleção de elementos
const apiKey = "49dfd38b484b056741910b0454bbb24e";
const apiCoutryURL = "https://flagsapi.com/";

// API das Cidades
        fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios') // Substitua pela URL real da API
            .then(response => response.json())
            .then(data => {
                const selectElement = document.getElementById('dropdownCidades');
                data.forEach(Cidade => {
                    const option = document.createElement('option');
                    // option.value = estado.codigo; // Ou outro campo relevante
                    option.text = Cidade.nome;   // Ou outro campo relevante
                    selectElement.appendChild(option);
                });
            })
            .catch(error => console.error('Erro ao buscar estados:', error));

            


// const cityInput = document.querySelector("#city-input");
const citySelect = document.querySelector("#dropdownCidades");
const searchBtn = document.querySelector("#search");

const cityElement = document.querySelector("#city")
const tempElement = document.querySelector("#temperature span")
const descElement = document.querySelector("#description")
const weatherIconElement = document.querySelector("#weather-icon")
const countryElement = document.querySelector("#country")
const humidityElement = document.querySelector("#humidity span")
const windElement = document.querySelector("#wind span")

const weatherContainer = document.querySelector("#weather-data")


const errorMessageContainer = document.querySelector("#error-message");
const loader = document.querySelector("#loader");


// Funções
const getweatherData = async (city) => {
    const apiWeatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`;

    const res = await fetch(apiWeatherURL);
    const data = await res.json(); 
    return data;
};

const shoWWeatherData = async (city) => {
    const data = await getweatherData(city);

    cityElement.innerHTML = data.name;
    tempElement.innerHTML = parseInt(data.main.temp)
    descElement.innerHTML = data.weather[0].description;
    weatherIconElement.setAttribute("src", `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`);
    let texto_url = apiCoutryURL + data.sys.country + '/flat/64.png'
    countryElement.setAttribute("src", texto_url);


    console.log(data.main.humidity);

    humidityElement.innerHTML = `${data.main.humidity}%`;
    windElement.innerHTML = `${data.wind.speed}km/hr`;

    weatherContainer.classList.remove("hide")

};

// Eventos
searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const city = citySelect.value;
    console.log(city);
    shoWWeatherData(city);
});

document.addEventListener("keyup", (e) => {
    if (e.code === "Enter") {
        const city = citySelect.value;
        console.log(city);
        shoWWeatherData(city);
    }
});

citySelect.addEventListener('change', function() {
    const valorSelecionado = this.value;
    shoWWeatherData(valorSelecionado);
});
