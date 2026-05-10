const canvas = document.getElementById("visualizer");
const ctx = canvas.getContext("2d");

let albumColor = "#00ffff"; // default colour

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.onresize = resize;

// Lively sends album colour here
window.livelyPropertyListener = function (name, value) {
    if (name === "albumColor") {
        albumColor = value;
    }
};

// Lively sends audio data here
window.livelyAudioListener = function (audioArray) {
    drawVisualizer(audioArray);
};

function drawVisualizer(data) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const barWidth = canvas.width / data.length;
    const maxHeight = canvas.height;

    for (let i = 0; i < data.length; i++) {
        const value = data[i] / 255;
        const barHeight = value * maxHeight;

        const x = i * barWidth;
        const y = canvas.height - barHeight;

        // Neon glow
        ctx.shadowBlur = 25;
        ctx.shadowColor = albumColor;

        // Gradient using album colour
        const gradient = ctx.createLinearGradient(0, y, 0, canvas.height);
        gradient.addColorStop(0, albumColor);
        gradient.addColorStop(1, "black");

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
    }
}
