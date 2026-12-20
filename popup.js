// Get HTML elements
const toggleButton = document.getElementById("toggleMonitoring");
const statusText = document.getElementById("monitoringStatus");
const sessionStatusText = document.getElementById("sessionStatus");
const requestCountText = document.getElementById("requestCount");

// Update popup UI
function updateUI(isMonitoring) {

    statusText.textContent = isMonitoring
        ? "Monitoring: ON"
        : "Monitoring: OFF";

    toggleButton.textContent = isMonitoring
        ? "Stop Monitoring"
        : "Start Monitoring";

}

// Get current monitoring status
chrome.runtime.sendMessage(
    { action: "GET_STATUS" },
    (response) => {

        if (chrome.runtime.lastError) {
            console.error(chrome.runtime.lastError.message);
            return;
        }

        updateUI(response.isMonitoring);

    }
);

// Handle button click
toggleButton.addEventListener("click", () => {

    const action = toggleButton.textContent === "Start Monitoring"
        ? "START_MONITORING"
        : "STOP_MONITORING";

    chrome.runtime.sendMessage(
        { action: action },
        (response) => {

            if (chrome.runtime.lastError) {
                console.error(chrome.runtime.lastError.message);
                return;
            }

            updateUI(response.isMonitoring);
            refreshSessionStatus();
        }
    );
});

function updateSessionUI(session) {
    sessionStatusText.textContent = `Session: ${session.status}`;
    requestCountText.textContent = `Requests collected: ${session.recordCount}`;
}

function refreshSessionStatus() {
    chrome.runtime.sendMessage(
        { action: "GET_SESSION_STATUS" },
        (response) => {
            if (chrome.runtime.lastError) {
                console.error(chrome.runtime.lastError.message);
                return;
            }

            updateSessionUI(response);
        }
    );
}

// Initial session status refresh
refreshSessionStatus();

// Refresh session information every 2 seconds
setInterval(refreshSessionStatus, 2000);