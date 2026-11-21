const express = require ("express")
const https = require ("https")
const bodyParser = require("body-parser")
const _ = require("lodash")



const app = express()

app.set("view engine", "ejs")



app.use(express.static("public"))


app.use(bodyParser.urlencoded({extended: true}))

app.get("/", function(req, res){
  res.sendFile(__dirname + "/index.html")


})

app.post("/", (req,res)=>{


 const query = req.body.cityName
 const apiKey = "a80c43876a85d961c1eb2c4260bfd434"
 const units = "metric#"
 const url = "https://api.openweathermap.org/data/2.5/weather?q=" +query+ "&appid=" +apiKey+ "&units=" + units


 async function wait() {
   try{
    await
    https.get(url, function(response){
     
    
    response.on("data", (data)=>{
      const weatherData = JSON.parse(data)
      const temp = weatherData.main.temp
      const feelsLike = weatherData.main.feels_like
      const weatherDes = weatherData.weather[0].description
      const maxMinTemp = weatherData.main.temp_max + " / " + weatherData.main.temp_min 
      const icon = weatherData.weather[0].icon
      const wind = weatherData.wind.speed
      const humidity = weatherData.main.humidity
      const country = weatherData.sys.country
      const imageUrl = "http://openweathermap.org/img/wn/" + icon + "@2x.png"


      
      
       
      
      res.render("weather", {
        cityName: _.capitalize(query),
        temprature: temp,
        temprature2: feelsLike,
        weatherCon: _.capitalize(weatherDes),
        windSpeed: wind,
        humid: humidity,
        highLow: maxMinTemp,
        imgStuff: imageUrl,
        country: country,
      })
      
    })
   })
  } catch(err){
    res.send("sosoososos")
  }
 }
 wait()
 
})



app.listen(3000, function() {
    console.log("server is working");
    
})