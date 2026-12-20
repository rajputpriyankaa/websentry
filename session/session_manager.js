const sessionRecords = [];
const MAX_SESSION_REQUESTS = 10;

let sessionLimitReached = false;
let sessionStatus = "not_started";
let currentSessionId = null;

// Start a fresh session
function startSession() {
    sessionRecords.length = 0;
    sessionLimitReached = false;
    sessionStatus = "active";
    currentSessionId = crypto.randomUUID();
}

// Stop the current session
function stopSession() {
    if (sessionStatus === "active") {
        sessionStatus = "stopped";
    }
}

// Store completed requests
function storeFinalizedRequest(request) {
    if (
        sessionStatus !== "active" ||
        request.sessionId !== currentSessionId
    ) {
        return;
    }

    if (sessionLimitReached) {
        return;
    }

    if (!["failed", "completed"].includes(request.state)) {
        return;
    }

    sessionRecords.push(request);

    if (sessionRecords.length >= MAX_SESSION_REQUESTS) {
        sessionLimitReached = true;
        sessionStatus = "limit_reached";
        isMonitoring = false;

        console.log("Session limit reached!");
    }
}

// Return current session information
function getSessionStatus() {
    return {
        status: sessionStatus,
        recordCount: sessionRecords.length,
        limitReached: sessionLimitReached
    };
}