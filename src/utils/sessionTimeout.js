let inactivityTimeout;
const TIMEOUT_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

export const setupSessionTimeout = (router, clearUserSession) => {
  // Reset timer on any user activity
  const resetTimer = () => {
    if (inactivityTimeout) {
      clearTimeout(inactivityTimeout);
    }

    inactivityTimeout = setTimeout(() => {
      // Clear user session and redirect to login
      clearUserSession();
      router.push('/login');
    }, TIMEOUT_DURATION);
  };

  // Setup event listeners for user activity
  if (typeof window !== 'undefined') {
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
      document.addEventListener(event, resetTimer);
    });

    // Setup visibility change handler
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        clearTimeout(inactivityTimeout);
      } else {
        resetTimer();
      }
    });

    // Initial timer setup
    resetTimer();
  }

  // Return cleanup function
  return () => {
    if (typeof window !== 'undefined') {
      ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
        document.removeEventListener(event, resetTimer);
      });
      clearTimeout(inactivityTimeout);
    }
  };
}; 