document.addEventListener(`DOMContentLoaded`,() =>{
   const cityInput=document.getElementById("city-input")
   const WeatherAppBtn=document.getElementById("get-weather-btn")
   const CityNameDisplay=document.getElementById("city-name")
   const CityTempratureDisplay=document.getElementById("temperature")
   const CityDescriptionDisplay=document.getElementById("description")
   const weatherInfo=document.getElementById("weather-info")
   const CityErrorDisplay=document.getElementById("error-message")
    
    const API_KEY="28dfc496478878f5effca60416c52b48";

    WeatherAppBtn.addEventListener(`click`,async() =>{
        const city=cityInput.value.trim();
        if(!city) return;

        try {
           const weatherData= await fetchWeatherData(city)
           DisplayWeatherData(weatherData);
        } catch (error) {
            showError();
        }
    })

    async function fetchWeatherData(city){
        //fetch data
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response= await fetch(url);
       

        console.log(typeof response);
        console.log(response);
         if(!response.ok){
            throw new Error("City not found");
            
        }
        const data=await response.json()
        return data;
        
        
    }

    function DisplayWeatherData(data){
        //Display the weather
        console.log(data);
        const{name,main,weather}=data;
        CityNameDisplay.textContent=name;
        CityTempratureDisplay.textContent=`Temperature:${main.temp}`
        CityDescriptionDisplay.textContent=`Description:${weather[0].description}`
        weatherInfo.classList.remove('hidden')

        
    }
    function showError(){
        weatherInfo.classList.add('hidden');
        CityErrorDisplay.classList.remove('hiodden');
    }
   

})