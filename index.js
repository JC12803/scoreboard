let homeScoreEl = document.getElementById("home-score")
let homeScoreBtnOne = document.getElementById("home-score-btn-1")
let homeScoreBtnTwo = document.getElementById("home-score-btn-2")
let homeSCoreBtnThree = document.getElementById("home-score-btn-3")
let homeScore = 0;


let guestScoreEl = document.getElementById("guest-score")
let guestScoreBtnOne = document.getElementById("guest-score-btn-1")
let guestScoreBtnTwo = document.getElementById("guest-score-btn-2")
let guestScoreBtnThree = document.getElementById("guest-score-btn-3")
let guestScore = 0;

function incrementHomeOne() {
    homeScore += 1
    homeScoreEl.innerText = homeScore
}

function incrementHomeTwo() {
    homeScore += 2
    homeScoreEl.innerText = homeScore
}

function incrementHomeThree() {
    homeScore += 3
    homeScoreEl.innerText = homeScore
}

function incrementGuestOne() {
    guestScore += 1
    guestScoreEl.innerText = guestScore
}

function incrementGuestTwo() {
    guestScore += 2
    guestScoreEl.innerText = guestScore
}

function incrementGuestThree() {
    guestScore += 3
    guestScoreEl.innerText = guestScore
}

