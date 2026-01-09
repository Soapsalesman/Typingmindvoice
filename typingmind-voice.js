// TypingMind Big Voice Button Extension
(function() {
  'use strict';
  const CONFIG = {
    buttonSize: 72,
    buttonColor: '#6366f1',
    buttonColorActive: '#ef4444',
    position: 'bottom-right',
    bottomOffset: 100,
    sideOffset: 20,
    hapticFeedback: true,
  };
  let isRecording = false;
  let floatingButton = null;

  function findNativeVoiceButton() {
    const selectors = [
      '[data-element-id="voice-input-button"]',
      'button[aria-label*="voice" i]',
      'button[aria-label*="microphone" i]',
    ];
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (el) return el.closest('button') || el;
    }
    const buttons = document.querySelectorAll('button');
    for (const btn of buttons) {
      if (btn.querySelector('svg')?.innerHTML?.includes('M12 2c-1.66')) return btn;
    }
    return null;
  }

  function createFloatingButton() {
    if (floatingButton) return;
    floatingButton = document.createElement('button');
    floatingButton.id = 'tm-big-voice-button';
    floatingButton.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg><span class="recording-indicator"></span>`;
    floatingButton.style.cssText = `position:fixed;bottom:${CONFIG.bottomOffset}px;right:${CONFIG.sideOffset}px;width:${CONFIG.buttonSize}px;height:${CONFIG.buttonSize}px;border-radius:50%;background:${CONFIG.buttonColor};color:white;border:none;cursor:pointer;z-index:99999;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(0,0,0,0.3);transition:transform 0.15s ease,background-color 0.15s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation;`;
    floatingButton.querySelector('svg').style.cssText = 'width:60%;height:60%;pointer-events:none;';
    floatingButton.querySelector('.recording-indicator').style.cssText = `position:absolute;inset:-4px;border-radius:50%;border:3px solid ${CONFIG.buttonColorActive};opacity:0;pointer-events:none;`;
    const style = document.createElement('style');
    style.textContent = `@keyframes tm-pulse{0%{transform:scale(1);opacity:1}100%{transform:scale(1.3);opacity:0}}#tm-big-voice-button:active{transform:scale(0.95)}#tm-big-voice-button.recording{background:${CONFIG.buttonColorActive}!important;box-shadow:0 4px 30px rgba(239,68,68,0.5)}#tm-big-voice-button.recording .recording-indicator{opacity:1;animation:tm-pulse 1s ease-out infinite}`;
    document.head.appendChild(style);
    floatingButton.addEventListener('click', function(e) {
      e.preventDefault();
      const nativeBtn = findNativeVoiceButton();
      if (nativeBtn) {
        nativeBtn.click();
        isRecording = !isRecording;
        floatingButton.classList.toggle('recording', isRecording);
        if (CONFIG.hapticFeedback && navigator.vibrate) navigator.vibrate(isRecording ? 20 : [10,50,10]);
      } else {
        alert('Voice button not found. Enable voice input in TypingMind settings.');
      }
    });
    document.body.appendChild(floatingButton);
  }

  function init() {
    const check = setInterval(() => {
      if (document.querySelector('textarea, form')) {
        clearInterval(check);
        setTimeout(createFloatingButton, 500);
      }
    }, 500);
    setTimeout(() => clearInterval(check), 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
