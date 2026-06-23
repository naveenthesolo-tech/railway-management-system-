const API_URL = "http://localhost:3000/api";

// ==================== Navigation ====================
function updateNavigation() {
    const user = JSON.parse(localStorage.getItem("user"));
    const loginLink = document.getElementById("loginLink");
    const registerLink = document.getElementById("registerLink");
    const logoutBtn = document.getElementById("logoutBtn");

    if (user) {
        if (loginLink) loginLink.style.display = "none";
        if (registerLink) registerLink.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "block";
    } else {
        if (loginLink) loginLink.style.display = "block";
        if (registerLink) registerLink.style.display = "block";
        if (logoutBtn) logoutBtn.style.display = "none";
    }
}

// ==================== Search Trains ====================
async function searchTrains(event) {
    if (event) event.preventDefault();

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = document.getElementById("date").value;
    const resultDiv = document.getElementById("result");

    if (!from || !to || !date) {
        resultDiv.innerHTML = `<div class="alert alert-warning">Please fill in all search fields</div>`;
        return;
    }

    resultDiv.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
        </div>
    `;

    try {
        const response = await fetch(`${API_URL}/trains`);

        if (!response.ok) {
            throw new Error("Failed to fetch trains");
        }

        const trains = await response.json();

        // Filter trains by source and destination
        const filteredTrains = trains.filter(train =>
            train.source.toLowerCase().includes(from.toLowerCase()) &&
            train.destination.toLowerCase().includes(to.toLowerCase())
        );

        if (filteredTrains.length === 0) {
            resultDiv.innerHTML = `
                <div class="empty-state animate-fade-in">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                    <h3>No Trains Found</h3>
                    <p>Sorry, no trains available from <strong>${from}</strong> to <strong>${to}</strong></p>
                    <p style="margin-top: 1rem;">Try adjusting your search criteria or check different dates.</p>
                </div>
            `;
            return;
        }

        let html = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h2>🎫 ${filteredTrains.length} Train${filteredTrains.length > 1 ? 's' : ''} Found</h2>
                <p style="color: var(--text-muted);">${from} → ${to} on ${new Date(date).toLocaleDateString()}</p>
            </div>
            <div class="train-list">
        `;

        filteredTrains.forEach((train, index) => {
            const seatsClass = train.seatsAvailable > 10 ? 'available' : 'limited';
            const price = Math.floor(Math.random() * 500) + 300; // Random price for demo

            html += `
                <div class="train-card animate-fade-in" style="animation-delay: ${index * 0.1}s;">
                    <div class="train-info">
                        <div>
                            <span class="train-name">${train.name}</span>
                            <span class="train-number">${train.number}</span>
                        </div>
                        <div class="train-route">
                            <div class="route-station">
                                <span class="time">${getRandomTime()}</span>
                                <span class="station">${train.source}</span>
                            </div>
                            <div class="route-arrow">→</div>
                            <div class="route-station">
                                <span class="time">${getRandomTime()}</span>
                                <span class="station">${train.destination}</span>
                            </div>
                        </div>
                        <div class="train-seats">
                            <span class="seat-badge ${seatsClass}">${train.seatsAvailable} seats available</span>
                        </div>
                    </div>
                    <div class="train-actions">
                        <div class="train-price">
                            <div class="amount">₹${price}</div>
                            <div class="label">per person</div>
                        </div>
                        <button class="btn btn-success" onclick="bookTrain('${train._id}', '${train.name}')">
                            Book Now →
                        </button>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        resultDiv.innerHTML = html;

    } catch (err) {
        resultDiv.innerHTML = `
            <div class="alert alert-error">
                ⚠️ Unable to fetch trains. Please check if the server is running.
            </div>
        `;
        console.error("Error fetching trains:", err);
    }
}

// Helper function for random times
function getRandomTime() {
    const hours = String(Math.floor(Math.random() * 24)).padStart(2, '0');
    const mins = String(Math.floor(Math.random() * 60)).padStart(2, '0');
    return `${hours}:${mins}`;
}

// ==================== Authentication ====================
async function registerUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const email = document.getElementById("email").value;

    if (!username || !password || !email) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password, email })
        });

        const data = await response.json();
        if (response.ok) {
            alert("Registration successful! Please login.");
            window.location.href = "login.html";
        } else {
            alert("Registration failed: " + data.error);
        }
    } catch (err) {
        alert("Error: " + err.message);
    }
}

async function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        if (response.ok) {
            localStorage.setItem("user", JSON.stringify(data.user));
            alert("Login successful!");
            window.location.href = "index.html";
        } else {
            alert("Login failed: " + data.error);
        }
    } catch (err) {
        alert("Error: " + err.message);
    }
}

function logoutUser() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// ==================== Booking ====================
function bookTrain(trainId, trainName) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please login to book tickets!");
        window.location.href = "login.html";
        return;
    }

    // Redirect to booking page with train ID
    window.location.href = `booking.html?trainId=${trainId}`;
}

async function confirmBooking() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    const passengerName = document.getElementById("passengerName")?.value;
    const age = document.getElementById("age")?.value;

    if (!passengerName || !age) {
        alert("Please fill passenger details");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/book`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user: user._id,
                passengerName,
                age: parseInt(age),
                date: new Date()
            })
        });

        const data = await response.json();
        if (response.ok) {
            alert("Booking confirmed successfully!");
            window.location.href = "my-bookings.html";
        } else {
            alert("Booking failed: " + data.error);
        }
    } catch (err) {
        alert("Error: " + err.message);
    }
}

// ==================== Initialize ====================
document.addEventListener("DOMContentLoaded", () => {
    updateNavigation();
});
