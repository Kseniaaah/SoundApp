window.addEventListener("DOMContentLoaded", () => {
  const volumeControl = document.getElementById("volume") as HTMLInputElement | null;
  const buttons = document.querySelectorAll<HTMLButtonElement>(".sound-btn");

  if (!volumeControl || buttons.length === 0) {
    return;
  }

  const audios: { [key: string]: HTMLAudioElement } = {
    summer: new Audio("./assets/sounds/summer.mp3"),
    rain: new Audio("./assets/sounds/rain.mp3"),
    winter: new Audio("./assets/sounds/winter.mp3")
  };

  Object.keys(audios).forEach((key) => {
    audios[key].loop = true;
    audios[key].volume = Number(volumeControl.value);
  });

  let activeSound: string | null = null;

  function handleSoundClick(button: HTMLButtonElement, soundName: string, background: string): void {
    const currentAudio = audios[soundName];
    document.body.style.backgroundImage = `url("${background}")`;

    if (activeSound === soundName) {
      if (currentAudio.paused) {
        currentAudio.play();
        button.classList.add("is-active");
      } else {
        currentAudio.pause();
        button.classList.remove("is-active");
      }

      return;
    }

    if (activeSound) {
      audios[activeSound].pause();
      audios[activeSound].currentTime = 0;
    }

    buttons.forEach((item) => item.classList.remove("is-active"));

    activeSound = soundName;
    currentAudio.currentTime = 0;
    currentAudio.play();
    button.classList.add("is-active");
  }

  buttons.forEach((button) => {
    const soundName = button.dataset.sound;
    const background = button.dataset.bg;

    if (!soundName || !background || !audios[soundName]) {
      return;
    }

    button.addEventListener("click", () => {
      handleSoundClick(button, soundName, background);
    });
  });

  volumeControl.addEventListener("input", () => {
    const value = Number(volumeControl.value);

    Object.keys(audios).forEach((key) => {
      audios[key].volume = value;
    });
  });
});
