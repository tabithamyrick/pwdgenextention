// Background service worker for Cyber Witch Password Generator

chrome.runtime.onInstalled.addListener(() => {
    console.log('Cyber Witch Password Generator installed! 🔮');
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
    // The popup will open automatically, this is just for logging
    console.log('Cyber Witch awakened! 🧙‍♀️');
});