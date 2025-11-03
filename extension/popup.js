// API Configuration
const API_URL = 'http://localhost:5000/api';

// Get current tab URL
async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// Check if user is logged in
async function checkAuth() {
  const { authToken } = await chrome.storage.local.get('authToken');
  return !!authToken;
}

// Get tracked items
async function getTrackedItems() {
  const { authToken } = await chrome.storage.local.get('authToken');
  
  try {
    const response = await fetch(`${API_URL}/items`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      return data.items;
    }
  } catch (error) {
    console.error('Failed to fetch tracked items:', error);
  }
  
  return [];
}

// Check if current URL is tracked
async function isCurrentPageTracked(url) {
  const items = await getTrackedItems();
  return items.some(item => item.url === url);
}

// Extract price from page
async function extractPriceFromPage() {
  const tab = await getCurrentTab();
  
  try {
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        // Try to find price on page
        const priceSelectors = [
          '[data-price]',
          '[itemprop="price"]',
          '.price',
          '.product-price',
          '.current-price',
          '#price'
        ];
        
        for (const selector of priceSelectors) {
          const element = document.querySelector(selector);
          if (element) {
            const text = element.textContent || element.getAttribute('content') || '';
            const priceMatch = text.match(/[\$€£¥]?\s*(\d+[,.]?\d*\.?\d*)/);
            if (priceMatch) {
              return {
                price: parseFloat(priceMatch[1].replace(',', '')),
                currency: text.includes('$') ? 'USD' : 'USD'
              };
            }
          }
        }
        
        return null;
      }
    });
    
    return result.result;
  } catch (error) {
    console.error('Failed to extract price:', error);
    return null;
  }
}

// Track item
async function trackItem(url) {
  const { authToken } = await chrome.storage.local.get('authToken');
  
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
      return true;
    }
  } catch (error) {
    console.error('Failed to track item:', error);
  }
  
  return false;
}

// Initialize popup
async function init() {
  const loading = document.getElementById('loading');
  const notLoggedIn = document.getElementById('not-logged-in');
  const productView = document.getElementById('product-view');
  const trackedView = document.getElementById('tracked-view');
  
  // Check authentication
  const isLoggedIn = await checkAuth();
  
  if (!isLoggedIn) {
    loading.classList.add('hidden');
    notLoggedIn.classList.remove('hidden');
    return;
  }
  
  // Get current tab
  const tab = await getCurrentTab();
  const url = tab.url;
  
  // Check if already tracked
  const isTracked = await isCurrentPageTracked(url);
  
  if (isTracked) {
    loading.classList.add('hidden');
    trackedView.classList.remove('hidden');
  } else {
    // Extract price
    const priceInfo = await extractPriceFromPage();
    
    if (priceInfo) {
      document.getElementById('current-price').textContent = `$${priceInfo.price.toFixed(2)}`;
    }
    
    loading.classList.add('hidden');
    productView.classList.remove('hidden');
  }
}

// Event listeners
document.getElementById('login-btn')?.addEventListener('click', () => {
  chrome.tabs.create({ url: 'http://localhost:5173/login' });
});

document.getElementById('register-btn')?.addEventListener('click', () => {
  chrome.tabs.create({ url: 'http://localhost:5173/register' });
});

document.getElementById('track-btn')?.addEventListener('click', async () => {
  const tab = await getCurrentTab();
  const success = await trackItem(tab.url);
  
  if (success) {
    // Reload popup to show tracked view
    init();
  } else {
    alert('Failed to track item. Please try again.');
  }
});

document.getElementById('view-dashboard-btn')?.addEventListener('click', () => {
  chrome.tabs.create({ url: 'http://localhost:5173/dashboard' });
});

document.getElementById('view-details-btn')?.addEventListener('click', () => {
  chrome.tabs.create({ url: 'http://localhost:5173/dashboard' });
});

document.getElementById('stop-tracking-btn')?.addEventListener('click', async () => {
  // TODO: Implement stop tracking
  alert('Stop tracking functionality coming soon!');
});

// Initialize on load
init();
