/*! Components in this directory adapted from https://github.com/DavidHDev/react-bits
 * Copyright (c) 2026 David Haz. MIT + Commons Clause: /react-bits-license.txt */
import { useSyncExternalStore } from 'react';

function subscribe(update) {
  document.addEventListener('motionchange', update);
  return () => document.removeEventListener('motionchange', update);
}
export function useMotion() {
  return useSyncExternalStore(subscribe, () => document.documentElement.hasAttribute('data-moving'), () => false);
}
