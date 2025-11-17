// ==============================
// 1. STATE & AUTHENTICATION
// ==============================
let currentUser = null;

const authSection = document.getElementById('auth-section');
const dashboardSection = document.getElementById('dashboard-section');

function handleLogin() {
    const userIn = document.getElementById('username').value;
    const passIn = document.getElementById('password').value;

    if(userIn && passIn) {
        // HERE: You would eventually fetch('/api/login'...)
        currentUser = userIn;
        document.getElementById('user-display').innerText = currentUser;
        toggleView(true);
    } else {
        document.getElementById('auth-message').innerText = "Please fill in all fields.";
    }
}

function toggleView(isLoggedIn) {
    if (isLoggedIn) {
        authSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        document.body.style.display = 'block'; 
    } else {
        authSection.style.display = 'flex';
        dashboardSection.style.display = 'none';
        document.body.style.display = 'flex';
    }
}

function logout() {
    currentUser = null;
    toggleView(false);
}

// ==============================
// 2. NEW TASK LOGIC (The changed part)
// ==============================

function addShortTermTask() {
    const text = document.getElementById('short-input').value;
    // Get values from the specific H : M : S boxes
    const hrs = parseInt(document.getElementById('short-h').value) || 0;
    const mins = parseInt(document.getElementById('short-m').value) || 0;
    const secs = parseInt(document.getElementById('short-s').value) || 0;

    if (!text) { alert("Please enter a task name"); return; }

    // Calculate total seconds
    const totalSeconds = (hrs * 3600) + (mins * 60) + secs;

    createTaskElement('short-term-list', text, totalSeconds);
    
    // Clear inputs
    document.getElementById('short-input').value = '';
    document.getElementById('short-h').value = '';
    document.getElementById('short-m').value = '';
    document.getElementById('short-s').value = '';
}

function addLongTermTask() {
    const text = document.getElementById('long-input').value;
    // Get values from the specific Days : Hrs : Mins boxes
    const days = parseInt(document.getElementById('long-d').value) || 0;
    const hrs = parseInt(document.getElementById('long-h').value) || 0;
    const mins = parseInt(document.getElementById('long-m').value) || 0;

    if (!text) { alert("Please enter a task name"); return; }

    // Calculate total seconds (Days * 86400)
    const totalSeconds = (days * 86400) + (hrs * 3600) + (mins * 60);

    createTaskElement('long-term-list', text, totalSeconds);

    // Clear inputs
    document.getElementById('long-input').value = '';
    document.getElementById('long-d').value = '';
    document.getElementById('long-h').value = '';
    document.getElementById('long-m').value = '';
}

function createTaskElement(listId, text, totalSeconds) {
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-item';
    
    taskDiv.innerHTML = `
        <span>${text}</span>
        <div class="actions">
            <span class="timer-display">${formatTime(totalSeconds)}</span>
            <button class="btn-secondary" onclick="startTimer(this, ${totalSeconds})">▶</button>
        </div>
    `;

    document.getElementById(listId).appendChild(taskDiv);
}

// ==============================
// 3. TIMER LOGIC
// ==============================

function formatTime(seconds) {
    if (!seconds || seconds <= 0) return "00:00:00";

    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    // If the timer has Days, show Days. Otherwise show H:M:S
    if (d > 0) {
        return `${d}d ${pad(h)}:${pad(m)}:${pad(s)}`;
    } else {
        return `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
}

// Helper function to add a zero in front (e.g., "9" -> "09")
function pad(num) {
    return num.toString().padStart(2, '0');
}

function startTimer(btn, seconds) {
    const display = btn.previousElementSibling;
    btn.disabled = true; // Prevent double clicking
    
    const interval = setInterval(() => {
        seconds--;
        display.innerText = formatTime(seconds);
        
        if (seconds <= 0) {
            clearInterval(interval);
            display.style.color = "green";
            display.innerText = "Done!";
        }
    }, 1000);
}