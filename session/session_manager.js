const sessionRecords = [];
const MAX_SESSION_REQUESTS = 2000;
let sessionLimitReached = false;
let sessionStatus = "active";

function storeFinalizedRequest(request) {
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

        console.log("Session limit reached!");
    }
}

function getSessionStatus() {
    return {
        status: sessionStatus,
        recordCount: sessionRecords.length,
        limitReached: sessionLimitReached
    };
}