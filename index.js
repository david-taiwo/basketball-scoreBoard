let HomeScore = 0;
let HomeScoreDisplay = document.getElementById("HomeDisplayScore");

function incrementHm1() {
    HomeScore += 1; 
    HomeScoreDisplay.textContent = HomeScore;
}
function incrementHm2() {
    HomeScore += 2; 
    HomeScoreDisplay.textContent = HomeScore;
}
function incrementHm3() {
    HomeScore += 3; 
    HomeScoreDisplay.textContent = HomeScore;
}


let GuestScore = 0;
let GuestScoreDisplay = document.getElementById("GuestDisplayScore");

function incrementGu1() {
    GuestScore += 1; 
    GuestScoreDisplay.textContent = GuestScore;
}
function incrementGu2() {
    GuestScore += 2; 
    GuestScoreDisplay.textContent = GuestScore;
}
function incrementGu3() {
    GuestScore += 3; 
    GuestScoreDisplay.textContent = GuestScore;
}
