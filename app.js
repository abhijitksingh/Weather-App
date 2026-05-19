const cityNames = [
    "Mumbai",
    "New Delhi",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Chandigarh",
    "Surat",
    "Indore",
    "Bhopal",
    "Patna",
    "Nagpur",
    "Amritsar",
    "Ludhiana",
    "Varanasi",
    "Goa",
    "Agra",
    "Meerut",
    "Navi Mumbai",
    "Guwahati",
    "Gurgaon",
    "Noida",
    "Gaya",
    "Patiala",
    "Surat",
    "New York",
    "Chicago",
    "Washington D.C",
    "London",
    "Paris",
    "Berlin",
    "Rome",
    "Cape Town",
    "Dubai",
    "Tokyo",
    "Moscow",
    "Bangkok",
    "Beijing",
    "Seoul",
    "Hong Kong",
    "Las Vegas",
    "Colombo",
    "Kathmandu",
    "Manila",
    "Abu Dhabi",
    "Jakarta",
    "Budapest",
];


let Base_Url = "https://api.openweathermap.org/data/2.5/weather?";
import { apiKey } from "./config.js";


const search = document.querySelector(".search input");
const searchButton = document.querySelector("#searchButton");
const resultBox = document.querySelector(".result-box")
const weatherIcon = document.querySelector(".weathericon");
const temp = document.querySelector(".temp");
const city = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const msgContainer = document.querySelector(".msg-container");
const infoBox = document.querySelector(".info")
const weatherBox = document.querySelector(".weather");
const detailsBox = document.querySelector(".details");
const containerBox = document.querySelector(".container");



search.onkeyup = () => {
    let result = [];
    let input = search.value;
    if (input.length) {
        result = cityNames.filter((keyword) => {
            return keyword.toLocaleLowerCase().includes(input.toLocaleLowerCase());
        });
    }
    display(result);
};

const display = (result) => {
    if (!result.length) {
        resultBox.innerHTML = "";
    }
    const content = result.map((list) => {
        return "<li onClick = selectInput(this)>" + list + "</li>";
    });

    resultBox.innerHTML = "<ul>"+ content.join("") +"</ul>"
}

const selectInput = (list) => {
    search.value = list.innerHTML;
    resultBox.innerHTML = "";
}

window.selectInput = selectInput;


const checkWeather = async (cityName) => {
    let url =`${Base_Url}q=${cityName}&appid=${apiKey}`;
    let response = await fetch(url);
    // console.log(response);
    if (response.status === 404) {
        msgContainer.style.display = "block";
        weatherBox.style.display = "none";
        detailsBox.style.display = "none";
        containerBox.style.height = "25vmin";

        search.addEventListener("click" , () => {
            location.reload();
        });
    }
    else {
        let data = await response.json();
        // console.log(data);
        infoBox.style.display = "block";

        city.innerHTML = data.name;
        temp.innerHTML = Math.round((data.main.temp) - 273.15) + "°C";
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = data.wind.speed + "km/h";

        if (data.weather[0].main == "Clear") {
            weatherIcon.src = "Image/clear.png"; 
        }
        else if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "Image/cloud.png"; 
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "Image/rain.png"; 
        }
        else if (data.weather[0].main == "Haze") {
            weatherIcon.src = "Image/haze.png"; 
        }
        else if (data.weather[0].main == "Snow") {
            weatherIcon.src = "Image/snow.png"; 
        }
        else if (data.weather[0].main == "Strom") {
            weatherIcon.src = "Image/strom.png"; 
        }
        else {
            weatherIcon.src = "Image/clear.png"; 
        }
    }
};


searchButton.addEventListener("click" , () => {
        checkWeather(search.value); 
    });
