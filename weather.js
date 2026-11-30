const key = "a210a163b6f041b7b6a204824262311";

const locationInput = document.querySelector('#location-input');
const goButton = document.querySelector("#go-button");
const currentLocation = document.querySelector('#location-text');
const temperature = document.querySelector('#temperature');
const weatherIcon = document.querySelector('#weather-icon');
const feelsLike = document.querySelector('#feels-like');
const currentDay = document.querySelector('#current-day');

const highText = document.querySelector('#high');
const lowText = document.querySelector('#low');

const todayForecast = document.querySelector('#todays-forecast');

async function GetCurrentWeather(location){
    const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${key}&q=${location}`);
    const data = await res.json();
    return data;
}

async function GetForecastWeather(location){
    const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${key}&q=${location}&days=2`);
    const data = await res.json();
    return data;
}

async function UpdateUI(){
    UpdateCurrentWeather();
}

async function UpdateCurrentWeather(){
    todayForecast.innerHTML = "";

    let location = locationInput.value;
    let currentWeather = await GetCurrentWeather(location);
    let forecastWeather = await GetForecastWeather(location);

    let lastUpdated = new Date(currentWeather.current.last_updated);
    let currentTime = new Date();
    let formattedTime = lastUpdated.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit'
    });

    currentDay.textContent = `Today - ${formattedTime}`;
    currentLocation.textContent = currentWeather.location.name + ", " + currentWeather.location.region;
    temperature.textContent = Math.round(currentWeather.current.temp_c) + "°";
    feelsLike.textContent = "Feels Like: " + Math.round(currentWeather.current.feelslike_c) + "°";  

    let todaysForecast = forecastWeather.forecast.forecastday[0];

    highText.textContent = `H: ${Math.round(todaysForecast.day.maxtemp_c)}° |`;
    lowText.textContent = `L: ${Math.round(todaysForecast.day.mintemp_c)}°`;

    let hourlyForcast = forecastWeather.forecast.forecastday.flatMap(day => day.hour);
    let displayedHours = 0;

    for(let i = 0; i < hourlyForcast.length; i++){
        let currentSubject = hourlyForcast[i];
        let forecastDate = new Date(currentSubject.time);

        if((forecastDate >= currentTime ||(forecastDate.getHours() === currentTime.getHours() && forecastDate.toDateString() === currentTime.toDateString()))&& displayedHours <= 6){
            let formattedTime;
        
            if(forecastDate.getHours() === currentTime.getHours() && forecastDate.toDateString() === currentTime.toDateString()){
                formattedTime = "Now";
            }
            else{
                formattedTime = forecastDate.getHours().toString().padStart(2,'0');
            }
            
            todayForecast.innerHTML += 
            `
            <div class = "weather-card">
                <h3>${formattedTime}</h3>
                <img src ="${currentSubject.condition.icon}" height="64" width="64">
                <h3>${Math.round(currentSubject.temp_c)}°</h3>
            </div>
            `
            displayedHours++;
        }
    }
}

goButton.addEventListener("click", UpdateUI);
locationInput.addEventListener("keypress", function (e){
    if(e.key == "Enter"){
        UpdateUI();
    }
});