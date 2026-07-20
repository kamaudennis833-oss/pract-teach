let score = 0;
let time = 20;


// Stars positions
let starX = 50;
let starY = 50;

let star1X = 150;
let star1Y = 100;


// Speeds
let dx = 3;
let dy = 2;

let dx1 = -2;
let dy1 = 3;


const star = document.getElementById("star");
const star1 = document.getElementById("star1");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");



// Move stars
function move(){

    // First star
    starX += dx;
    starY += dy;


    if(starX <= 0 || starX >= 320){
        dx = -dx;
    }

    if(starY <= 0 || starY >= 180){
        dy = -dy;
    }


    star.style.left = starX + "px";
    star.style.top = starY + "px";



    // Second star
    star1X += dx1;
    star1Y += dy1;


    if(star1X <= 0 || star1X >= 320){
        dx1 = -dx1;
    }


    if(star1Y <= 0 || star1Y >= 180){
        dy1 = -dy1;
    }


    star1.style.left = star1X + "px";
    star1.style.top = star1Y + "px";

}



// Click first star
star.onclick = function(){

    score++;

    scoreText.innerHTML = "Score: " + score;


    starX = Math.random()*320;
    starY = Math.random()*180;

};



// Click second star
star1.onclick = function(){

    score += 2;

    scoreText.innerHTML = "Score: " + score;


    star1X = Math.random()*320;
    star1Y = Math.random()*180;

};




// Single timer
const countdown = setInterval(()=>{

    time--;

    timerText.innerHTML = time;


    if(time <= 0){

        endGame();

    }


},1000);




// End game
function endGame(){

    clearInterval(countdown);

    alert("Game Over! Score: " + score);


    star.style.display="none";
    star1.style.display="none";

}



// Start animation
setInterval(move,30);