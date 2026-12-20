function startCountdown() {
    const progressBar = document.getElementById("progressBar");
    const duration = 3000;
    const startTime = performance.now();

    function updateProgress() {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        progressBar.style.width = `${progress * 100}%`;

        if (progress < 1) {
            requestAnimationFrame(updateProgress);
        } else {
            location.replace("https://m.youtube.com/");
        }
    }

    updateProgress();
}

document.addEventListener("click", (event) =>{
    if (event.target.closest("a")) return;

    location.replace("https://m.youtube.com/");
})