
var canvasAnim = null;
var deleteAnimationTime = 3000;
var points = 10;
var stopFireCount = 0;
var timerId = 0;
var timer = 25;
var gameOver = false;

window.onload = function () {
    if (document.getElementById("animation")) {
        init();
    }
};

function init() {
    canvasAnim = document.getElementById("myCanvas");
    firstFire = document.getElementById("first-fire");
    firstFire.addEventListener("click", function () {
        this.removeEventListener("click", function () { });
        document.getElementById("animation").removeChild(this);
        startGame();

        pop_animation(1500);
        pop_animation(1000);
    });

    //animation flamme de départ
    setTimeout(function () { firstFire.style = "width: 80px; height: 80px; left:48%;bottom:90px;"; }, 2000);
    setTimeout(function () { firstFire.style = "width: 130px; height: 130px; left:46%;bottom:80px;"; }, 4000);
}

function reboot() {
    document.getElementById("animation").innerHTML = "<div id='refresh'><a href='#' onclick='window.location.reload()'> >> Relancer << </a></div>";
}

function startGame() {
    document.getElementById("landing-txt").style = "display:none;";
    document.getElementById("div-timer").style = "display:block;";
    document.getElementById("span-timer").innerHTML = points;
    gameOver = false;
    pop_animation(0);
    var timerInit = timer;
    timerId = setInterval(function () {
        if (timer == 0 || points < 1) {
            stopGame();
        }
        timer--;

        if (timer < (timerInit / 2)) {
            pop_animation(1000);
        }
    }, 1000);
}

function stopGame() {
    clearInterval(timerId);
    gameOver = true;

    messageFin = (points > 0) ? "Bravo vous avez gagné" : "Dommage vous avez perdu.";
    messageFin += "<br>Space invaders détruits: " + stopFireCount + "";
    canvasAnim.innerHTML = "<p id='divGameOver'>" + messageFin + "</p>";
    document.getElementById("div-timer").style = "display:none";

    setTimeout(function () {
        document.getElementById("divGameOver").style = "display:none;";
        document.getElementById("landing-txt").style = "display:block;";
        reboot();
    }, 6000);
}

function updatePoints(majPoint) {
    if (points > 0) {
        points = majPoint + points;
    }
    document.getElementById("span-timer").innerHTML = points;
}

function getRandomArbitrary(min, max) {
    return Math.ceil(Math.random() * (max - min) + min);
}

const monArray = [1, 2, 3];
function tirage(proba) {
    return monArray[Math.random() < proba ? 0 : 1];
}

function pop_animation(startTimeTrigger) {
    setTimeout(function () {
        if (gameOver) return;
        startTime = (new Date()).getTime();
        cWidth = document.getElementById('myCanvas').offsetWidth - 130;
        cHeight = document.getElementById('myCanvas').offsetHeight - 130;
        imageX = getRandomArbitrary(0, cWidth);
        imageY = getRandomArbitrary(0, cHeight);

        let anim1 = new Image();
        let anim2 = new Image();
        let animType = 'fire';

        if (tirage(0.10) != 1) {
            anim1.src = 'img/animation/space-invader.gif';
            anim2.src = 'img/animation/enemy-explosion.gif';
            anim1.className = "fire";
            anim2.className = "fire";
            animType = 'fire';
            anim2Css = "height:98px;";
        }
        else {
            anim1.src = 'img/animation/heart-pixel.gif';
            anim2.src = 'img/animation/sparkle-heart.gif';
            animType = 'heart';
            anim2Css = "";
        }

        anim1.id = "fire" + startTime;
        anim2.id = "explosion" + startTime;
        anim1.style = "top: " + imageY + "px; left:" + imageX + "px;";
        anim2.style = "top: " + imageY + "px; left:" + imageX + "px;" + anim2Css;

        canvasAnim.appendChild(anim1);

        document.getElementById(anim1.id).addEventListener("click", function () {
            canvasAnim.removeChild(this); //anim1
            canvasAnim.appendChild(anim2);
            this.removeEventListener("click", function () { });

            setTimeout(function () {
                if (canvasAnim.contains(document.getElementById(anim2.id))) {
                    canvasAnim.removeChild(anim2);
                }
                pop_animation(0);
            }, 500);

            if (animType != 'fire') {
                updatePoints(1);
            }
            else {
                stopFireCount++;
            }
        });

        // suppression animation
        setTimeout(function () {
            if (canvasAnim.contains(document.getElementById(anim1.id))) {
                if (animType == 'fire') {
                    updatePoints(-1);
                }
                canvasAnim.removeChild(anim1);
                pop_animation(0);
            }
        }, deleteAnimationTime);

    }, startTimeTrigger);
}