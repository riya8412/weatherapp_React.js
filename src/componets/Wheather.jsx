import React, { useEffect } from "react";
import app from "../assets/app.jpg";
import searchimg from "../assets/search.jpg";

import cloud  from "../assets/cloud.png";
import humidity from "../assets/humidity.png";
import wind from "../assets/wind.png";
import './Wheather.css';
const Wheather =()=>{
    const inputref=React.useRef();
    const [weatherdata ,setdata]=React.useState({});
    const allicons ={
        "01d":app,
         "01n":cloud,
         "02d":app,
         "02n":app,
         "03d":app,
         "03n":cloud,
         "04d":cloud,
         "04n":app,
         "09d":cloud,
         "09n":app,
         "10d": cloud,  // ✅ FIXED
          "10n": cloud,  // ✅ FIXED
        "13d": cloud,  // ✅ FIXED
         "13n": cloud, 



    }
    const search= async(city)=>{
        if(city===""){
            alert("Please enter a city name");
            return;
        }

          try{
                 const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            
                 const response=await fetch(url);
                 const data= await response.json();
                 console.log(data);  
                 const icon =allicons[data.weather[0].icon] || app;       
          setdata({
            humidity:data.main.humidity,
            temp:Math.floor(data.main.temp),
           wind: data.wind.speed,
          location:data.name,
          icon:icon
          })
          
                } 
          catch(err){
            console.log(err);
            alert("Please enter a valid city name");
          }
    }
    useEffect(()=>{
        search("Karad");
    },[])

   


    return (
        <div className="wheacontainer">
         <div className="searchbar">
            <input ref={inputref} style={{height:40}} type="text"  placeholder="Search the city"/>
          <img src={searchimg} alt="" className="search" onClick={()=>search(inputref.current.value)}/>
         </div>
         {/* <div className={`Wheathertransition ${fade ? "fade-in" : ""}`}> */}
            <img src={weatherdata.icon} alt="" className="Wheathericon" />
        <p className ="temp">{weatherdata.temp}°C</p>
        <p className="location">{weatherdata.location}</p>
        <div className="wheatherdata">
            <div className="col">
                <img src={humidity} alt="" />
                <div>
                    <p>{weatherdata.humidity} %</p>
                    <span>Humidity</span>
                </div>
            </div>
            <div className="col2">
                <img src={wind} alt="" />
                <div>
                    <p>{weatherdata.wind}km/hr</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
         </div>
        
        // </div>
    )
}
export default Wheather;