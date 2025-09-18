const urlBase = `https://api.openweathermap.org/data/2.5/weather`
const API_KEY = '95250f519657332f9aee77039a08da01'
const diffKelvin = 273.15

document.getElementById('searchButton').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;
    if(city){
        fetchWeather(city)  // llamar a la API para que nos de la informacion del clima
    }else{
        alert('Ingrese una ciudad valida')
    }
})

function fetchWeather(city){
    fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=es`) // fetch devuelve una promesa que resuelve en un objeto Response.
    .then(data => data.json()) // transformamos esa respuesta en un objeto JSON (otra promesa).
    .then(data => showWeatherData(data)) // Cuando el JSON ya está disponible, este .then lo recibe como parámetro (data) y ahí podés trabajar con él, por ejemplo console.log(data).
}

function showWeatherData (data){
    const divResponseData = document.getElementById('responseData')
    divResponseData.innerHTML = ''

    const cityName = data.name
    const countryName = data.sys.country
    const temp = data.main.temp
    const humidity = data.main.humidity
    const description = data.weather[0].description
    const icon = data.weather[0].icon

    const cityInfo = document.createElement('h2')
    cityInfo.textContent = `${cityName}, ${countryName}`

    const tempInfo = document.createElement('p')
    tempInfo.textContent = `La temperatura es: ${Math.floor(temp-diffKelvin)}`

    const humidityInfo = document.createElement('p')
    humidityInfo.textContent = `La humedad es del ${humidity}%`

    const icoInfo = document.createElement('img')
    icoInfo.src = `https://openweathermap.org/img/wn/${icon}@2x.png` // verificar en la documentacion como mostrar una imagen

    const descriptionInfo = document.createElement('p')
    descriptionInfo.textContent = `La descripcion metereologica es ${description}`

    divResponseData.appendChild(cityInfo)
    divResponseData.appendChild(tempInfo)
    divResponseData.appendChild(humidityInfo)
    divResponseData.appendChild(icoInfo)
    divResponseData.appendChild(descriptionInfo)
}