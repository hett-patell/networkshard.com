export function analyticsOptedOut() {
  return ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true) ||
    [navigator.doNotTrack,
      'doNotTrack' in window && window.doNotTrack,
      'msDoNotTrack' in navigator && navigator.msDoNotTrack,
    ].some(value => value === '1' || value === 'yes');
}
