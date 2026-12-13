chrome.webRequest.onBeforeRequest.addListener((details) => {
    if (!isMonitoring) {
        return;
    }

    const requestDetails = {
        requestId: details.requestId,
        url: details.url,
        method: details.method,
        tabId: details.tabId,
        type: details.type,
        timestamp: details.timeStamp,
    };
    console.log(requestDetails);
},
    {
        urls: ["<all_urls>"]
    }
);
