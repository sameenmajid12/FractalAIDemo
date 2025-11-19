const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
const weatherData = {
  "New York": { temp: 45, condition: "Cloudy" },
  "Los Angeles": { temp: 72, condition: "Sunny" },
  "Chicago": { temp: 38, condition: "Windy" },
  "Miami": { temp: 80, condition: "Hot" },
  "Seattle": { temp: 50, condition: "Rainy" }
};

app.get("/api/weather", (req,res,next)=>{
  try{
    const {city} = req.query;
    if(!weatherData[city]){
      res.status(404).json({message:"City not found"});
      return;
    }
    res.status(200).json(weatherData[city]);
  } 
  catch(e){
    console.error(e);
  }
})

app.get("/api/cities", (req,res,next)=>{
  try{
    const cities = Object.keys(weatherData)
    if(!cities){
      res.status(404).json({message:"No cities available"});
      return;
    }
    res.status(200).json(cities);
  }
  catch(e){
    console.error(e);
  }
})
app.listen(3000, () => console.log("Server running on port 3000"));