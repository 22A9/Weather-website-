let valueSearch = document.getElementById("valueSearch");
let city = document.getElementById("city");
let temperature = document.getElementById("temperature");
let description = document.querySelector(".description");
let clouds = document.getElementById("clouds");
let humidity = document.getElementById("humidity");
let pressure = document.getElementById("pressure");
let form = document.getElementById("form");
let main = document.getElementById("main");

// Use IDs for inner elements
let countryName = document.getElementById("countryName");
let countryFlag = document.getElementById("countryFlag");

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (valueSearch.value.trim() !== '') {
        searchWeather();
    }
});

const BASE_URL = 'https://wttr.in/';

const searchWeather = () => {
    fetch(BASE_URL + valueSearch.value.trim() + '?format=j1')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        if (data.current_condition && data.current_condition.length > 0) {
            countryName.innerText = data.nearest_area[0].areaName[0].value;
            countryFlag.src = ''; // No flag available in this API

            temperature.querySelector('img').src = data.current_condition[0].weatherIconUrl[0].value;
            temperature.querySelector('figcaption span').innerText = data.current_condition[0].temp_C;
            description.innerText = data.current_condition[0].weatherDesc[0].value;
            clouds.innerText = data.current_condition[0].cloudcover;
            humidity.innerText = data.current_condition[0].humidity;
            pressure.innerText = data.current_condition[0].pressure;
        } else {
            main.classList.add('error');
            setTimeout(() => {
                main.classList.remove('error');
            }, 1000);
        }

        valueSearch.value = '';
    })
    .catch(error => {
        console.error("Fetch error:", error);
        main.classList.add('error');
        setTimeout(() => {
            main.classList.remove('error');
        }, 1000);
    });
};

const initApp = () => {
    valueSearch.value = 'Washington';
    searchWeather();
};

initApp();
