// Polyfills for Solana libraries
import { Buffer } from 'buffer';

// Set up global polyfills
if (typeof window !== 'undefined') {
  window.Buffer = Buffer;
  window.global = window;
  
  // Add other necessary globals
  if (!window.process) {
    window.process = { env: {} };
  }
}
