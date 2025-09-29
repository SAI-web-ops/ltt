// Simple notification service without external dependencies
class NotificationService {
  private hasPermission = false;

  constructor() {
    this.requestPermission();
  }

  private async requestPermission() {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      this.hasPermission = permission === 'granted';
    }
  }

  showNotification(title: string, body: string, options?: { 
    icon?: string; 
    onClick?: () => void;
    playSound?: boolean;
  }) {
    // Browser notification
    if (this.hasPermission) {
      const notification = new Notification(title, {
        body,
        icon: options?.icon || '/vite.svg',
        tag: 'fault-alert'
      });

      if (options?.onClick) {
        notification.onclick = options.onClick;
      }

      // Auto close after 5 seconds
      setTimeout(() => notification.close(), 5000);
    }

    // Console notification for demo
    console.log(`🚨 ${title}: ${body}`);

    // Play sound if requested
    if (options?.playSound) {
      this.playNotificationSound();
    }

    // Show toast-like notification
    this.showToast(title, body);
  }

  private playNotificationSound() {
    // Create audio context for beep sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }

  private showToast(title: string, body: string) {
    // Create simple toast notification
    const toast = document.createElement('div');
    toast.className = 'fault-toast';
    toast.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f44336;
        color: white;
        padding: 16px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 9999;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
      ">
        <strong>${title}</strong>
        <div style="margin-top: 4px; font-size: 14px;">${body}</div>
      </div>
    `;

    // Add slide-in animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    if (!document.head.querySelector('style[data-toast-animations]')) {
      style.setAttribute('data-toast-animations', 'true');
      document.head.appendChild(style);
    }

    document.body.appendChild(toast);

    // Remove after 4 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 4000);
  }
}

export const notificationService = new NotificationService();