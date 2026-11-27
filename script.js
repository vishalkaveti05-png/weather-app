
const apikey = "07016824532f43b7a8e64827262111";
const apiurl = "https://api.weatherapi.com/v1/current.json?&q=";
const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherICON = document.querySelector(".weather-icon");

async function checkweather(city) {
    const response = await fetch(apiurl + city + `&key=${apikey}`);
    if(response.status === 400){
        return alert("invalid city!");
    }
else
{
 var data = await response.json();
 console.log(data);
const condition = data.current.condition.text.toLowerCase();
if(condition.includes("cloud")) {
    weatherICON.src = "clouds.png";
}
else if(condition.includes("sun") || condition.includes("clear")) {
    weatherICON.src = "clear.png";
}
else if(condition.includes("rain")) {
    weatherICON.src = "rain.png";
}
else if(condition.includes("drizzle")) {
    weatherICON.src = "drizzle.png";
}
else if(condition.includes("mist") || condition.includes("fog")) {
    weatherICON.src = "mist.png";
}
else if(condition.includes("snow")) {
    weatherICON.src = "snow.png";
}
    document.querySelector(".city").innerHTML=data.location.name;
    document.querySelector(".deg").innerHTML=Math.round(data.current.temp_c) + "°c";
    document.querySelector(".humidity p").innerHTML=data.current.humidity +  "%";
    document.querySelector(".windspeed p").innerHTML=data.current.wind_kph + " km/hr";
    document.querySelector(".weather").style.display = "block";
}
}    
    
    searchbtn.addEventListener("click", () =>
        {
          checkweather(searchbox.value);
    });
