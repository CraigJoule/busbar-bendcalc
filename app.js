
let bends = [];

function addBend() {
    const bendId = bends.length;
    const bendDiv = document.createElement('div');
    bendDiv.innerHTML = \`
        Bend \${bendId + 1}: 
        Angle (°): <input type="number" class="angle" value="90">
        Leg Length (mm): <input type="number" class="leg" value="100">
    \`;
    document.getElementById("bends").appendChild(bendDiv);
    bends.push({ angle: 90, leg: 100 });
}

function calculate() {
    const radius = parseFloat(document.getElementById("radius").value);
    const kfactor = parseFloat(document.getElementById("kfactor").value);
    const thickness = 10; // Fixed thickness
    const angleInputs = document.querySelectorAll(".angle");
    const legInputs = document.querySelectorAll(".leg");
    let totalLength = 0;

    let resultDetails = "<ul>";
    for (let i = 0; i < angleInputs.length; i++) {
        const angle = parseFloat(angleInputs[i].value);
        const leg = parseFloat(legInputs[i].value);
        const ba = (angle * Math.PI / 180) * (radius + kfactor * thickness);
        totalLength += leg + ba;
        resultDetails += `<li>Bend ${i + 1}: Angle ${angle}°, Leg ${leg}mm, BA: ${ba.toFixed(2)}mm</li>`;
    }
    resultDetails += "</ul>";
    document.getElementById("result").innerHTML = 
        "Total Flat Length: " + totalLength.toFixed(2) + " mm" + resultDetails;
}

// Register service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js');
    });
}
