const music = document.getElementById("bgMusic");
let isMuted = false;

function setMood(mood) {
    music.pause();
    music.currentTime = 0;

    if (mood === "sad") {
        document.body.style.background =
            "linear-gradient(135deg, #0f2027, #203a43)";
        music.src = "sad.mp3";
    }
    else if (mood === "angry") {
        document.body.style.background =
            "linear-gradient(135deg, #8e0e00, #1f1c18)";
        music.src = "angry.mp3";
    }
    else if (mood === "love") {
        document.body.style.background =
            "linear-gradient(135deg, #c31432, #240b36)";
        music.src = "love.mp3";
    }
    else if (mood === "calm") {
        document.body.style.background =
            "linear-gradient(135deg, #11998e, #38ef7d)";
        music.src = "calm.mp3";
    }

    music.muted = isMuted;
    music.play();
}

function toggleMute() {
    isMuted = !isMuted;
    music.muted = isMuted;

    document.getElementById("muteBtn").innerText =
        isMuted ? "🔇 Muted" : "🔊 Sound On";
}
