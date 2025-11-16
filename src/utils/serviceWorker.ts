// Service Worker Registration and Management
export class ServiceWorkerManager {
  private static instance: ServiceWorkerManager;
  private swRegistration: ServiceWorkerRegistration | null = null;
  private updateAvailable = false;

  private constructor() {}

  static getInstance(): ServiceWorkerManager {
    if (!ServiceWorkerManager.instance) {
      ServiceWorkerManager.instance = new ServiceWorkerManager();
    }
    return ServiceWorkerManager.instance;
  }

  async register(): Promise<ServiceWorkerRegistration | null> {
    if (!('serviceWorker' in navigator)) {
      console.log('Service Worker not supported');
      return null;
    }

    try {
      this.swRegistration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });

      console.log('Service Worker registered successfully:', this.swRegistration);

      // Listen for updates
      this.swRegistration.addEventListener('updatefound', () => {
        const newWorker = this.swRegistration!.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              this.updateAvailable = true;
              this.notifyUpdateAvailable();
            }
          });
        }
      });

      // Handle controller change
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        console.log('New service worker activated');
        this.updateAvailable = false;
        window.location.reload();
      });

      return this.swRegistration;
    } catch (error) {
      console.error('Service Worker registration failed:', error);
      return null;
    }
  }

  private notifyUpdateAvailable(): void {
    // Create a custom event to notify the app
    const updateEvent = new CustomEvent('sw-update-available', {
      detail: { registration: this.swRegistration }
    });
    window.dispatchEvent(updateEvent);

    // Show browser notification if permission granted
    if (Notification.permission === 'granted') {
      new Notification('Hearth Beacon Update Available', {
        body: 'A new version is available. Click to update.',
        icon: '/logo192.png',
        tag: 'update-notification'
      });
    }
  }

  async update(): Promise<void> {
    if (this.swRegistration && this.updateAvailable) {
      try {
        await this.swRegistration.update();
        console.log('Service Worker update initiated');
      } catch (error) {
        console.error('Service Worker update failed:', error);
      }
    }
  }

  async skipWaiting(): Promise<void> {
    if (this.swRegistration && this.swRegistration.waiting) {
      this.swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
  }

  async unregister(): Promise<boolean> {
    if (this.swRegistration) {
      try {
        await this.swRegistration.unregister();
        this.swRegistration = null;
        console.log('Service Worker unregistered');
        return true;
      } catch (error) {
        console.error('Service Worker unregistration failed:', error);
        return false;
      }
    }
    return false;
  }

  isUpdateAvailable(): boolean {
    return this.updateAvailable;
  }

  getRegistration(): ServiceWorkerRegistration | null {
    return this.swRegistration;
  }
}

// PWA Installation Manager
export class PWAInstallManager {
  private static instance: PWAInstallManager;
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private installButton: HTMLElement | null = null;

  private constructor() {
    this.setupInstallListener();
  }

  static getInstance(): PWAInstallManager {
    if (!PWAInstallManager.instance) {
      PWAInstallManager.instance = new PWAInstallManager();
    }
    return PWAInstallManager.instance;
  }

  private setupInstallListener(): void {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.notifyInstallAvailable();
    });

    window.addEventListener('appinstalled', () => {
      console.log('PWA was installed');
      this.deferredPrompt = null;
      this.notifyInstallComplete();
    });
  }

  private notifyInstallAvailable(): void {
    const installEvent = new CustomEvent('pwa-install-available');
    window.dispatchEvent(installEvent);
  }

  private notifyInstallComplete(): void {
    const installEvent = new CustomEvent('pwa-install-complete');
    window.dispatchEvent(installEvent);
  }

  async install(): Promise<boolean> {
    if (!this.deferredPrompt) {
      console.log('Install prompt not available');
      return false;
    }

    try {
      this.deferredPrompt.prompt();
      const { outcome } = await this.deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log('User accepted the install prompt');
        this.deferredPrompt = null;
        return true;
      } else {
        console.log('User dismissed the install prompt');
        return false;
      }
    } catch (error) {
      console.error('Install prompt failed:', error);
      return false;
    }
  }

  canInstall(): boolean {
    return this.deferredPrompt !== null;
  }

  setInstallButton(button: HTMLElement): void {
    this.installButton = button;
    this.updateInstallButton();
  }

  private updateInstallButton(): void {
    if (this.installButton) {
      if (this.canInstall()) {
        this.installButton.style.display = 'block';
        this.installButton.addEventListener('click', () => this.install());
      } else {
        this.installButton.style.display = 'none';
      }
    }
  }
}

// Offline/Online Status Manager
export class NetworkManager {
  private static instance: NetworkManager;
  private isOnline = navigator.onLine;
  private listeners: Array<(online: boolean) => void> = [];

  private constructor() {
    this.setupNetworkListeners();
  }

  static getInstance(): NetworkManager {
    if (!NetworkManager.instance) {
      NetworkManager.instance = new NetworkManager();
    }
    return NetworkManager.instance;
  }

  private setupNetworkListeners(): void {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.notifyListeners(true);
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.notifyListeners(false);
    });
  }

  private notifyListeners(online: boolean): void {
    this.listeners.forEach(listener => listener(online));
  }

  addNetworkListener(listener: (online: boolean) => void): void {
    this.listeners.push(listener);
  }

  removeNetworkListener(listener: (online: boolean) => void): void {
    const index = this.listeners.indexOf(listener);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  }

  isNetworkOnline(): boolean {
    return this.isOnline;
  }
}

// Initialize all managers
export const initializePWA = async (): Promise<void> => {
  try {
    // Register service worker
    const swManager = ServiceWorkerManager.getInstance();
    await swManager.register();

    // Initialize PWA install manager
    const pwaManager = PWAInstallManager.getInstance();

    // Initialize network manager
    const networkManager = NetworkManager.getInstance();

    console.log('PWA initialized successfully');
  } catch (error) {
    console.error('PWA initialization failed:', error);
  }
};


