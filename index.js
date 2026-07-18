
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const message = document.getElementById('message');
const condition = document.getElementById('condition');
const image = document.getElementById('image');

searchBtn.addEventListener('click', async function(){
    const city = cityInput.value.trim();
    if(city === ""){
        message.textContent = "Please enter location";
        return;
    }
    try{
        searchBtn.textContent = "🔄 Searching...";
        searchBtn.disabled = true;
        const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=8a0df46697ed41d69e4184935261507&q=${city}`
    )
    const data = await response.json();

    if(data.error){
        message.textContent = data.error.message;
        cityName.textContent = "";
        temperature.textContent = "";
        humidity.textContent = "";
        wind.textContent = "";
        condition.textContent = "";
        image.src = "";
        return;
    }

    message.textContent = "";
    console.log(data);

    cityName.textContent = `Location: ${data.location.name}`;
    temperature.textContent = `Temperature: ${data.current.temp_c}°C`;
    humidity.textContent = `Humidity: ${data.current.humidity}%`;
    wind.textContent = `Wind: ${data.current.wind_kph} km/h`;
    condition.textContent = `Condition: ${data.current.condition.text}`;
    image.src = "https:" + data.current.condition.icon;
    image.style.display = "block";
    cityInput.value = "";
    }

    catch(error){
        console.log(error);
        message.textContent = "Network error! Please check your internet connection.";
    }

    finally{
        searchBtn.disabled = false;
        searchBtn.innerHTML = "Search";
    }

});

cityInput.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        searchBtn.click();
    }
});