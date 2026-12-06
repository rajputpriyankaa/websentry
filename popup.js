// Get HTML elements
const toggleButton = document.getElementById("toggleMonitoring");
const statusText = document.getElementById("monitoringStatus");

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

    chrome.runtime.sendMessage(
        { action: "TOGGLE_MONITORING" },
        (response) => {

            if (chrome.runtime.lastError) {
                console.error(chrome.runtime.lastError.message);
                return;
            }

            updateUI(response.isMonitoring);

        }
    );

});