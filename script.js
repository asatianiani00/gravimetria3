const canvas = document.getElementById('pendulumCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 600;
canvas.height = 400;

let g = 9.8, L = 150, angle = Math.PI / 4;
let angleVel = 0, angleAccel = 0;
const origin = { x: 300, y: 50 };

document.getElementById('gSlider').oninput = function() {
    g = parseFloat(this.value);
    document.getElementById('gVal').innerText = g;
};

document.getElementById('lSlider').oninput = function() {
    L = parseInt(this.value);
    document.getElementById('lVal').innerText = L;
};

function calculateG() {
    const l_m = parseFloat(document.getElementById('labL').value);
    const t_total = parseFloat(document.getElementById('labT').value);
    if(l_m > 0 && t_total > 0) {
        const T = t_total / 10;
        const resG = (4 * Math.PI * Math.PI * l_m) / (T * T);
        document.getElementById('resG').innerText = resG.toFixed(3);
        document.getElementById('resultDisplay').style.display = "block";
        const analysis = document.getElementById('analysisText');
        analysis.innerText = resG > 9.81 ? "მაღალი სიმკვრივე (ანომალია)" : "დაბალი სიმკვრივე (ნავთობი/აირი)";
        analysis.style.color = resG > 9.81 ? "#58a6ff" : "#f85149";
    }
}

function updatePhysics() {
    angleAccel = (-1 * (g / L) * Math.sin(angle));
    angleVel += angleAccel;
    angle += angleVel;
    angleVel *= 0.999; 
}

function updateEnergyUI() {
    const ep = Math.abs(angle) * 100; 
    const ek = (angleVel * angleVel) * 4000; 
    document.getElementById('epBar').style.width = Math.min(ep, 100) + "%";
    document.getElementById('ekBar').style.width = Math.min(ek, 100) + "%";
    document.getElementById('etBar').style.width = Math.min(ep + ek, 100) + "%";
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    updatePhysics();
    updateEnergyUI();

    const x = origin.x + L * Math.sin(angle);
    const y = origin.y + L * Math.cos(angle);

    ctx.strokeStyle = "#30363d";
    ctx.beginPath(); ctx.moveTo(0, 50); ctx.lineTo(600, 50); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = "#58a6ff";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fillStyle = "#58a6ff";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#58a6ff";
    ctx.fill();
    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
}

draw();