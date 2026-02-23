let currentService = "";
let selectedSubOption = "";

const serviceData = {
    water: { title: "Tanker Size", options: ["5,000L", "10,000L", "15,000L"], prices: [3500, 7000, 10000] },
    transport: { title: "Vehicle Type", options: ["Pickup (1.5T)", "Lorry (4T)", "Lorry (7T)"], prices: [3000, 6000, 10000] },
    sand: { title: "Load Size", options: ["7 Tons", "14 Tons"], prices: [15000, 28000] },
    excavator: { title: "Work Duration", options: ["4 Hours", "8 Hours (Full Day)"], prices: [22000, 40000] }
};

function setService(id, label) {
    currentService = id;
    document.querySelectorAll('.s-btn').forEach(b => b.classList.remove('selected'));
    event.target.classList.add('selected');
    
    // Update Dynamic Options
    const container = document.getElementById('options-container');
    container.innerHTML = "";
    document.getElementById('dynamic-options').classList.remove('hidden');
    document.getElementById('option-title').innerText = serviceData[id].title;

    serviceData[id].options.forEach((opt, index) => {
        const div = document.createElement('div');
        div.className = 's-btn';
        div.innerText = opt;
        div.onclick = () => {
            selectedSubOption = opt;
            selectedPrice = serviceData[id].prices[index];
            document.querySelectorAll('#options-container .s-btn').forEach(b => b.classList.remove('selected'));
            div.classList.add('selected');
        };
        container.appendChild(div);
    });
}

function goToStep(s) {
    document.querySelectorAll('.step-content').forEach(c => c.classList.add('hidden'));
    document.getElementById('step' + s).classList.remove('hidden');
    
    document.querySelectorAll('.step').forEach(st => st.classList.remove('active'));
    document.getElementById('s' + s).classList.add('active');
}

function calculateTotal() {
    document.getElementById('summary-service').innerText = currentService.toUpperCase();
    document.getElementById('summary-detail').innerText = selectedSubOption;
    document.getElementById('summary-loc').innerText = document.getElementById('loc-name').value;
    document.getElementById('summary-price').innerText = "KSh " + selectedPrice.toLocaleString();
    document.getElementById('btn-price').innerText = selectedPrice.toLocaleString();
    goToStep(3);
}