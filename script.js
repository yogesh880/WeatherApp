document.addEventListener('DOMContentLoaded',()=>{
    const cityInput = document.getElementById('city-input');
    const getWeatherBtn = document.getElementById('get-weather-btn');
    const weatherInfo = document.getElementById('weather-info');
    const cityNameDisplay =document.getElementById('city-name')
    const temperatureDisplay =document.getElementById('temperature')
    const descDisplay =document.getElementById('description')
    const errorMessage =document.getElementById('error-message')
    const API_Key='9bc456df4d31ecd2c2c01464cdd6208c';
    getWeatherBtn.addEventListener('click',async ()=>{
      const city = cityInput.value.trim()
      if(!city) return;
      try {
        const weatherData=await fetchWeatherData(city);
        displayWeatherInfo(weatherData);
      } catch (error) {
        showErrorMessage();
      }

    })

    async function fetchWeatherData(city){
      const URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}`
      let response=await fetch(URL);
      console.log(response);
        if(!response.ok){
          throw new Error("no data found for the city.");
        }
        const data=await response.json();
        return data;
    }


    function displayWeatherInfo(weatherData){
      // console.log(weatherData);
      // console.log(weatherData.main);
      // console.log(weatherData.weather[0].description);
      
      cityNameDisplay.innerText=weatherData.name;
      temperatureDisplay.innerText=`Temperature : ${(weatherData.main.temp -273.15).toFixed(2)} C`;
      descDisplay.innerHTML=`Weather : ${weatherData.weather[0].main}`;
      weatherInfo.classList.remove('hidden');
      errorMessage.classList.add('hidden');
    }

    function showErrorMessage(){
       weatherInfo.classList.add('hidden');
       errorMessage.classList.remove('hidden');
       errorMessage.innerText='Not a Valid city'

    }
    
})