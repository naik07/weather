// =========================================
// animation.js
// Weather Dashboard Animations
// =========================================

// Background Element
const background = document.querySelector(".background");

// =========================================
// Change Background by Weather
// =========================================

function updateWeatherAnimation(weatherType) {

    clearWeatherEffects();

    weatherType = weatherType.toLowerCase();

    if (weatherType.includes("rain")) {

        createRain();

        background.style.background =
            "linear-gradient(135deg,#37474F,#263238,#000000)";

    }

    else if (weatherType.includes("drizzle")) {

        createRain();

        background.style.background =
            "linear-gradient(135deg,#455A64,#546E7A,#607D8B)";

    }

    else if (weatherType.includes("cloud")) {

        createClouds();

        background.style.background =
            "linear-gradient(135deg,#90A4AE,#607D8B,#455A64)";

    }

    else if (weatherType.includes("snow")) {

        createSnow();

        background.style.background =
            "linear-gradient(135deg,#E3F2FD,#BBDEFB,#90CAF9)";

    }

    else if (weatherType.includes("thunder")) {

        createLightning();

        background.style.background =
            "linear-gradient(135deg,#212121,#424242,#000000)";

    }

    else {

        createSun();

        background.style.background =
            "linear-gradient(135deg,#4FC3F7,#29B6F6,#0288D1)";

    }

}

// =========================================
// Rain
// =========================================

function createRain() {

    for(let i=0;i<150;i++){

        const rain = document.createElement("div");

        rain.className="rain";

        rain.style.left=Math.random()*100+"vw";

        rain.style.animationDelay=Math.random()*2+"s";

        rain.style.animationDuration=(0.5+Math.random())+"s";

        document.body.appendChild(rain);

    }

}

// =========================================
// Snow
// =========================================

function createSnow(){

    for(let i=0;i<80;i++){

        const snow=document.createElement("div");

        snow.className="snow";

        snow.innerHTML="❄";

        snow.style.left=Math.random()*100+"vw";

        snow.style.animationDelay=Math.random()*5+"s";

        snow.style.fontSize=(10+Math.random()*18)+"px";

        document.body.appendChild(snow);

    }

}

// =========================================
// Clouds
// =========================================

function createClouds(){

    for(let i=0;i<8;i++){

        const cloud=document.createElement("div");

        cloud.className="cloud";

        cloud.innerHTML="☁";

        cloud.style.top=(5+Math.random()*40)+"%";

        cloud.style.animationDuration=(25+Math.random()*20)+"s";

        cloud.style.animationDelay=Math.random()*10+"s";

        document.body.appendChild(cloud);

    }

}

// =========================================
// Lightning
// =========================================

function createLightning(){

    const flash=document.createElement("div");

    flash.style.position="fixed";
    flash.style.left="0";
    flash.style.top="0";
    flash.style.width="100%";
    flash.style.height="100%";
    flash.style.background="white";
    flash.style.opacity="0";
    flash.style.pointerEvents="none";
    flash.style.zIndex="1";

    document.body.appendChild(flash);

    setInterval(()=>{

        flash.style.opacity="0.8";

        setTimeout(()=>{

            flash.style.opacity="0";

        },150);

    },5000);

}

// =========================================
// Sunny Effect
// =========================================

function createSun(){

    const sun=document.createElement("div");

    sun.id="sun";

    sun.innerHTML="☀";

    sun.style.position="fixed";
    sun.style.right="40px";
    sun.style.top="30px";
    sun.style.fontSize="90px";
    sun.style.opacity="0.8";
    sun.style.animation="floating 4s infinite";

    document.body.appendChild(sun);

}

// =========================================
// Clear Effects
// =========================================

function clearWeatherEffects(){

    document.querySelectorAll(
        ".rain,.snow,.cloud,#sun"
    ).forEach(item=>item.remove());

}

// =========================================
// Card Animation
// =========================================

function animateCards(){

    const cards=document.querySelectorAll(".card");

    cards.forEach((card,index)=>{

        card.style.opacity="0";

        card.style.transform="translateY(40px)";

        setTimeout(()=>{

            card.style.transition="0.6s";

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        },index*120);

    });

}

// =========================================
// Hover Effect
// =========================================

document.addEventListener("mouseover",e=>{

    if(e.target.classList.contains("card")){

        e.target.style.transform="translateY(-8px) scale(1.02)";

    }

});

document.addEventListener("mouseout",e=>{

    if(e.target.classList.contains("card")){

        e.target.style.transform="translateY(0) scale(1)";

    }

});

// =========================================
// Call After Weather Loads
// =========================================

function startAnimations(weatherData){

    if(!weatherData) return;

    updateWeatherAnimation(
        weatherData.weather[0].main
    );

    animateCards();

}