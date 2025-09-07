// src/types/window.d.ts
declare global {
    interface Window {
      myApp?: any;
      elementToggleFunc?: (elem: HTMLElement) => void;
    }
  }
  
  export {};
  