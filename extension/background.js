// Background service worker for Project Titan extension

const API_URL = 'http://localhost:5000/api';

// Handle extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Project Titan extension installed');
  
  // Set up periodic price checks
  chrome.alarms.create('checkPrices', {
    periodInMinutes: 60 // Check every hour
  });
});

// Handle alarms
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'checkPrices') {
    checkTrackedPrices();
  }
});

// Check tracked prices
async function checkTrackedPrices() {
  const { authToken } = await chrome.storage.local.get('authToken');
  
  if (!authToken) {
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/items`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      
      // Check for price drops
      data.items.forEach(item => {
        if (item.alert_enabled && item.alert_threshold && item.current_price <= item.alert_threshold) {
          showNotification(item);
        }
      });
    }
  } catch (error) {
    console.error('Failed to check prices:', error);
  }
}

// Show notification
function showNotification(item) {
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icons/icon128.png',
    title: 'Price Alert!',
    message: `${item.product_name} is now $${item.current_price}`,
    priority: 2
  });
}

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'trackCurrentPage') {
    trackPage(request.url);
  }
});

// Track page
async function trackPage(url) {
  const { authToken } = await chrome.storage.local.get('authToken');
  
  if (!authToken) {
    chrome.tabs.create({ url: 'http://localhost:5173/login' });
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/items`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ url })
    });
    
    if (response.ok) {
      // Notify content script
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, { action: 'priceTracked' });
        }
      });
      
      // Show notification
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Item Tracked!',
        message: 'Price tracking has been enabled for this item',
        priority: 1
      });
    }
  } catch (error) {
    console.error('Failed to track page:', error);
  }
}

// Handle notification clicks
chrome.notifications.onClicked.addListener(() => {
  chrome.tabs.create({ url: 'http://localhost:5173/dashboard' });
});
