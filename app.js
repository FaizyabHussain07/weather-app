

// --- Settings Logic ---
function saveApiKey() {
    const apiKey = document.getElementById('apiKeyInput').value.trim();
    const statusDiv = document.getElementById('statusMessage');

    if (apiKey.length > 20) {
        localStorage.setItem('weatherApiKey', apiKey);
        statusDiv.innerHTML = '<span class="text-success fw-bold"><i class="bi bi-check-circle-fill me-1"></i> API Key saved successfully!</span>';
    } else {
        statusDiv.innerHTML = '<span class="text-danger fw-bold"><i class="bi bi-x-circle-fill me-1"></i> Error: Please enter a valid API Key.</span>';
    }
}

// --- Weather Fetch Logic ---
async function getWeather() {
    const apiKey = localStorage.getItem('weatherApiKey');
    const location = document.getElementById('locationInput').value.trim();
    const resultDiv = document.getElementById('weatherResult');
    const initialMessage = document.getElementById('initialMessage');

    if (!apiKey) {
        resultDiv.innerHTML = `<div class="col-12"><div class="alert alert-danger text-center"><i class="bi bi-exclamation-triangle-fill me-1"></i> Error: No API Key found. Please scroll down to **API Key Configuration** to save your key.</div></div>`;
        return;
    }
    if (!location) {
        resultDiv.innerHTML = `<div class="col-12"><div class="alert alert-warning text-center"><i class="bi bi-info-circle-fill me-1"></i> Please enter a location!</div></div>`;
        return;
    }

    resultDiv.innerHTML = `<div class="col-12 text-center"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div><p class="mt-2 text-primary">Fetching weather data for ${location}...</p></div>`;
    if (initialMessage) initialMessage.style.display = 'none';

    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.error) {
            resultDiv.innerHTML = `<div class="col-12"><div class="alert alert-danger text-center"><i class="bi bi-bug-fill me-1"></i> API Error: ${data.error.message}. Double-check your API Key and location name.</div></div>`;
            return;
        }

        renderWeather(data, resultDiv);

    } catch (error) {
        console.error("Fetch Error:", error);
        resultDiv.innerHTML = `<div class="col-12"><div class="alert alert-danger text-center"><i class="bi bi-network-slash me-1"></i> An unexpected network error occurred: ${error.message}</div></div>`;
    }
}

// Function to dynamically create the detailed weather UI
function renderWeather(data, resultDiv) {
    const location = data.location;
    const current = data.current;

    const html = `
                <div class="col-lg-10">
                    <div class="card card-weather shadow-lg border-0">
                        <div class="card-header bg-primary text-white text-center py-3">
                            <h3 class="mb-0"><i class="bi bi-geo-alt-fill me-2"></i> ${location.name}, ${location.country}</h3>
                            <p class="mb-0 small">${location.localtime}</p>
                        </div>
                        <div class="card-body p-4">
                            <div class="row align-items-center">
                                <div class="col-md-5 text-center border-end">
                                    <img src="${current.condition.icon}" alt="Weather Icon" class="w-25 mb-3">
                                    <h1 class="display-1 fw-bold mb-0 text-primary">${current.temp_c}°C</h1>
                                    <p class="lead mt-0 mb-3">${current.condition.text}</p>
                                    <p class="text-muted">Feels like: ${current.feelslike_c}°C</p>
                                </div>
                                
                                <div class="col-md-7">
                                    <h5 class="mb-3 text-info">Current Details:</h5>
                                    <ul class="list-group list-group-flush">
                                        <li class="list-group-item d-flex justify-content-between align-items-center">
                                            <span><i class="bi bi-droplet-fill me-2"></i> Humidity:</span>
                                            <span class="fw-bold">${current.humidity}%</span>
                                        </li>
                                        <li class="list-group-item d-flex justify-content-between align-items-center">
                                            <span><i class="bi bi-wind me-2"></i> Wind Speed / Direction:</span>
                                            <span class="fw-bold">${current.wind_kph} kph (${current.wind_dir})</span>
                                        </li>
                                        <li class="list-group-item d-flex justify-content-between align-items-center">
                                            <span><i class="bi bi-thermometer-high me-2"></i> Pressure:</span>
                                            <span class="fw-bold">${current.pressure_mb} mb</span>
                                        </li>
                                        <li class="list-group-item d-flex justify-content-between align-items-center">
                                            <span><i class="bi bi-eye-fill me-2"></i> Visibility:</span>
                                            <span class="fw-bold">${current.vis_km} km</span>
                                        </li>
                                        <li class="list-group-item d-flex justify-content-between align-items-center">
                                            <span><i class="bi bi-cloud-fill me-2"></i> Cloud Cover:</span>
                                            <span class="fw-bold">${current.cloud}%</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="card-footer text-muted text-end small">
                            Last Updated: ${current.last_updated}
                        </div>
                    </div>
                </div>
            `;

    resultDiv.innerHTML = html;
}


//  loader for saved key on page load

document.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem('weatherApiKey');
    const statusDiv = document.getElementById('statusMessage');

    if (savedKey) {
        document.getElementById('apiKeyInput').value = savedKey;
        statusDiv.innerHTML = '<span class="text-success small">Current key loaded.</span>';
        getWeather();
    } else {
        statusDiv.innerHTML = '<span class="text-warning small">No key saved. Please enter your key above.</span>';
    }
});