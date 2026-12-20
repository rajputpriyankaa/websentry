// WebSentry - Background Service Worker

importScripts("session/session_manager.js", "network/network_monitor.js");

console.log("WebSentry background service worker loaded!");

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {

    console.log("WebSentry installed successfully!");

});

// Current monitoring state
let isMonitoring = false;

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action === "START_MONITORING") {

        startSession();
        isMonitoring = true;

        sendResponse({
            isMonitoring: isMonitoring
        });
    }

    if (message.action === "STOP_MONITORING") {

        isMonitoring = false;
        stopSession();

        sendResponse({
            isMonitoring: isMonitoring
        });
    }

    if (message.action === "GET_SESSION_STATUS") {
        sendResponse(getSessionStatus());
    }

    if (message.action === "GET_STATUS") {

        sendResponse({
            isMonitoring: isMonitoring
        });

    }

});