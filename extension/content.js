// Content script for Project Titan extension
// Injects price tracking button on product pages

(function() {
  'use strict';

  // Check if button already exists
  if (document.getElementById('titan-track-button')) {
    return;
  }

  // Create floating track button
  const button = document.createElement('div');
  button.id = 'titan-track-button';
  button.innerHTML = `
    <div class="titan-button">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 3v18h18"></path>
        <path d="M18 17l-5-5-5 5"></path>
      </svg>
      <span>Track Price</span>
    </div>
  `;

  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    #titan-track-button {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .titan-button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 50px;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 14px;
      font-weight: 600;
    }

    .titan-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
    }

    .titan-button svg {
      width: 20px;
      height: 20px;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    #titan-track-button {
      animation: slideIn 0.3s ease-out;
    }
  `;

  // Add to page
  document.head.appendChild(style);
  document.body.appendChild(button);

  // Handle click
  button.addEventListener('click', () => {
    chrome.runtime.sendMessage({
      action: 'trackCurrentPage',
      url: window.location.href
    });
  });

  // Listen for messages from background script
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'priceTracked') {
      button.querySelector('.titan-button').innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
        <span>Tracked!</span>
      `;
      
      setTimeout(() => {
        button.style.display = 'none';
      }, 2000);
    }
  });
})();
