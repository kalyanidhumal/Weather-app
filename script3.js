// ================================
// Weather App V2 JavaScript
// ================================


const apiKey = "b45e7d87b9d1bf46a450a48ab61fa9a1";



// HTML Elements

const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const feels = document.getElementById("feels");

const weatherIcon = document.getElementById("weatherIcon");

const forecast = document.getElementById("forecast");

const loader = document.getElementById("loader");

const historyBox = document.getElementById("history");

const themeBtn = document.getElementById("themeBtn");

const date = document.getElementById("date");





// ================================
// Search Weather
// ================================


function searchWeather(){


    const city = cityInput.value.trim();


    if(city === ""){

        alert("Enter city name");

        return;

    }


    getWeather(city);


}






// ================================
// Get Weather Data
// ================================


async function getWeather(city){


    loader.style.display="block";



    try{


        const weatherURL =

        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;



        const response = await fetch(weatherURL);



        if(!response.ok){

            throw new Error("City not found");

        }



        const data = await response.json();



        displayWeather(data);



        getForecast(data.coord.lat,data.coord.lon);



        saveHistory(data.name);



    }


    catch(error){


        alert(error.message);


    }


    finally{


        loader.style.display="none";


    }


}







// ================================
// Display Current Weather
// ================================


function displayWeather(data){


    cityName.innerHTML =
    `${data.name}, ${data.sys.country}`;



    temperature.innerHTML =
    `${Math.round(data.main.temp)}°C`;



    condition.innerHTML =
    data.weather[0].description;



    humidity.innerHTML =
    `${data.main.humidity}%`;



    wind.innerHTML =
    `${data.wind.speed} km/h`;



    feels.innerHTML =
    `${Math.round(data.main.feels_like)}°C`;



    weatherIcon.src =

    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;



    date.innerHTML =
    new Date().toDateString();



}








// ================================
// 5 Day Forecast
// ================================


async function getForecast(lat,lon){



    const url =

    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;



    const response = await fetch(url);


    const data = await response.json();



    forecast.innerHTML="";



    let days = {};



    data.list.forEach(item=>{


        let day = item.dt_txt.split(" ")[0];


        if(!days[day]){

            days[day]=item;

        }


    });





    Object.values(days)
    .slice(0,5)
    .forEach(item=>{


        const card = document.createElement("div");


        card.className="forecast-card";



        card.innerHTML=`

        <h4>
        ${new Date(item.dt_txt)
        .toDateString()
        .slice(0,3)}
        </h4>


        <img src=
        "https://openweathermap.org/img/wn/${item.weather[0].icon}.png">


        <h3>
        ${Math.round(item.main.temp)}°C
        </h3>


        <p>
        ${item.weather[0].main}
        </p>

        `;



        forecast.appendChild(card);



    });



}








// ================================
// Current Location Weather
// ================================


function getLocationWeather(){



    if(navigator.geolocation){



        navigator.geolocation.getCurrentPosition(
        
        position=>{


            const lat =
            position.coords.latitude;


            const lon =
            position.coords.longitude;



            getWeatherByLocation(lat,lon);



        });


    }


    else{


        alert("Location not supported");


    }


}





async function getWeatherByLocation(lat,lon){



    const url =

    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;



    const response =
    await fetch(url);



    const data =
    await response.json();



    displayWeather(data);



    getForecast(lat,lon);



    saveHistory(data.name);


}








// ================================
// Search History
// ================================


function saveHistory(city){



    let history =

    JSON.parse(localStorage.getItem("cities"))
    || [];



    if(!history.includes(city)){


        history.unshift(city);


        history =
        history.slice(0,5);



        localStorage.setItem(
        "cities",
        JSON.stringify(history)
        );


    }



    showHistory();


}





function showHistory(){


    let history =

    JSON.parse(localStorage.getItem("cities"))
    || [];



    historyBox.innerHTML="";



    history.forEach(city=>{


        let item =
        document.createElement("div");



        item.className="history-item";


        item.innerHTML=city;



        item.onclick=()=>getWeather(city);



        historyBox.appendChild(item);



    });



}




showHistory();








// ================================
// Dark Mode
// ================================


themeBtn.onclick=()=>{


    document.body.classList.toggle("dark");



    if(document.body.classList.contains("dark")){


        themeBtn.innerHTML="☀️";


        localStorage.setItem(
        "theme",
        "dark"
        );


    }


    else{


        themeBtn.innerHTML="🌙";


        localStorage.setItem(
        "theme",
        "light"
        );


    }



};






// Load Saved Theme


if(localStorage.getItem("theme")
==="dark"){


    document.body.classList.add("dark");


    themeBtn.innerHTML="☀️";


}