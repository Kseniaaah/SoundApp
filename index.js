"use strict";
window.addEventListener("DOMContentLoaded", function () {
    var volumeControl = document.getElementById("volume");
    var buttons = document.querySelectorAll(".sound-btn");
    if (!volumeControl || buttons.length === 0) {
        return;
    }
    var audios = {
        summer: new Audio("./assets/sounds/summer.mp3"),
        rain: new Audio("./assets/sounds/rain.mp3"),
        winter: new Audio("./assets/sounds/winter.mp3")
    };
    Object.keys(audios).forEach(function (key) {
        audios[key].loop = true;
        audios[key].volume = Number(volumeControl.value);
    });
    var activeSound = null;
    function handleSoundClick(button, soundName, background) {
        var currentAudio = audios[soundName];
        document.body.style.backgroundImage = "url(\"" + background + "\")";
        if (activeSound === soundName) {
            if (currentAudio.paused) {
                currentAudio.play();
                button.classList.add("is-active");
            }
            else {
                currentAudio.pause();
                button.classList.remove("is-active");
            }
            return;
        }
        if (activeSound) {
            audios[activeSound].pause();
            audios[activeSound].currentTime = 0;
        }
        buttons.forEach(function (item) { return item.classList.remove("is-active"); });
        activeSound = soundName;
        currentAudio.currentTime = 0;
        currentAudio.play();
        button.classList.add("is-active");
    }
    buttons.forEach(function (button) {
        var soundName = button.dataset.sound;
        var background = button.dataset.bg;
        if (!soundName || !background || !audios[soundName]) {
            return;
        }
        button.addEventListener("click", function () {
            handleSoundClick(button, soundName, background);
        });
    });
    volumeControl.addEventListener("input", function () {
        var value = Number(volumeControl.value);
        Object.keys(audios).forEach(function (key) {
            audios[key].volume = value;
        });
    });
});
