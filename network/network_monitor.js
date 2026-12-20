const requestStore = new Map();

chrome.webRequest.onBeforeRequest.addListener((details) => {
    if (!isMonitoring || sessionLimitReached){
        return;
    }

    const requestRecord = {
        requestId: details.requestId,
        sessionId: currentSessionId,
        request: {
            url: details.url,
            method: details.method,
            tabId: details.tabId,
            type: details.type,
            timestamp: details.timeStamp
        },

        response: {
            statusCode: null,
            headers: [],
            timestamp: null
        },

        state: "pending",
        error: null

    };
    requestStore.set(details.requestId, requestRecord);
},
    {
        urls: ["<all_urls>"]
    }
);

chrome.webRequest.onHeadersReceived.addListener((details) => {

    const requestInfo = requestStore.get(details.requestId);
    if (!requestInfo) {
        return;
    }
    requestInfo.response.statusCode = details.statusCode;
    requestInfo.response.headers = details.responseHeaders;
    requestInfo.response.timestamp = details.timeStamp;
    requestInfo.state = "responded";
},
{
    urls: ["<all_urls>"]
},
["responseHeaders"]);

chrome.webRequest.onCompleted.addListener((details) => {

    const requestInfo = requestStore.get(details.requestId);
    if (!requestInfo) {
        return;
    }
    requestInfo.state = "completed";
    console.log(requestStore.get(details.requestId));
    storeFinalizedRequest(requestInfo);
    requestStore.delete(details.requestId);
},
{
    urls: ["<all_urls>"]
});

chrome.webRequest.onErrorOccurred.addListener((details) => {

    const requestInfo = requestStore.get(details.requestId);
    if (!requestInfo) {
        return;
    }
    requestInfo.state = "failed";
    requestInfo.error = details.error;
    console.log(requestStore.get(details.requestId));
    storeFinalizedRequest(requestInfo);
    requestStore.delete(details.requestId);
    console.log("Active requests:", requestStore.size);
},
{
    urls: ["<all_urls>"]
});

