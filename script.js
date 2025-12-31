var body = document.body;
var xylo = document.querySelectorAll('.xylo');
var aud1 = new Audio('./52.mp3')
var aud2 = new Audio('./54.mp3')
var aud3 = new Audio('./56.mp3')
var aud4 = new Audio('./57.mp3')
var aud5 = new Audio('./59.mp3')
var aud6 = new Audio('./61.mp3')
var aud7 = new Audio('./63.mp3')
var aud8 = new Audio('./64.mp3')
var aud9 = new Audio('./66.mp3');
var aud10 = new Audio('./68.mp3');

body.addEventListener('keydown', function (dets) {

    if (dets.key === 'a') {
        aud1.currentTime = 0;
        aud1.play();
        xylo[0].style.scale = 0.9;
        setTimeout(function () {
            xylo[0].style.scale = 1;
        }, 200);

    } else if (dets.key === 's') {
        aud2.currentTime = 0;
        aud2.play();
        xylo[1].style.scale = 0.9;
        setTimeout(function () {
            xylo[1].style.scale = 1;
        }, 200);
    } else if (dets.key === 'd') {
        aud3.currentTime = 0;
        aud3.play();
        xylo[2].style.scale = 0.9;
        setTimeout(function () {
            xylo[2].style.scale = 1;
        }, 200);
    } else if (dets.key === 'f') {
        aud4.currentTime = 0;
        aud4.play();
        xylo[3].style.scale = 0.9;
        setTimeout(function () {
            xylo[3].style.scale = 1;
        }, 200);
    } else if (dets.key === 'g') {
        aud5.currentTime = 0;
        aud5.play();
        xylo[4].style.scale = 0.9;
        setTimeout(function () {
            xylo[4].style.scale = 1;
        }, 200);
    } else if (dets.key === 'h') {
        aud6.currentTime = 0;
        aud6.play();
        xylo[5].style.scale = 0.9;
        setTimeout(function () {
            xylo[5].style.scale = 1;
        }, 200);
    } else if (dets.key === 'j') {
        aud7.currentTime = 0;
        aud7.play();
        xylo[6].style.scale = 0.9;
        setTimeout(function () {
            xylo[6].style.scale = 1;
        }, 200);
    } else if (dets.key === 'k') {
        aud8.currentTime = 0;
        aud8.play();
        xylo[7].style.scale = 0.9;
        setTimeout(function () {
            xylo[7].style.scale = 1;
        }, 200);
    } else if (dets.key === 'l') {
        aud9.currentTime = 0;
        aud9.play();
        xylo[8].style.scale = 0.9;
        setTimeout(function () {
            xylo[8].style.scale = 1;
        }, 200);
    } else if (dets.key === ';') {
        aud10.currentTime = 0;
        aud10.play();
        xylo[9].style.scale = 0.9;
        setTimeout(function () {
            xylo[9].style.scale = 1;
        }, 200);
    }

});