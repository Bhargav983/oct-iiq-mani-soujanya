import { useEffect } from 'react';
import { detectVoiceRuntime } from '../services/voiceEnvironment';

type ScreenLock = { release(): Promise<void> };
type VoiceWindow = Window & { ReactNativeWebView?: { postMessage(message: string): void } };

/** Hold the screen only for the visible, active voice conversation. */
export function useVoiceScreenAwake(active: boolean) {
  useEffect(() => {
    if (!active || document.hidden) return;

    const bridge = detectVoiceRuntime() !== 'browser' && (window as VoiceWindow).ReactNativeWebView;
    const wakeLock = (navigator as Navigator & {
      wakeLock?: { request(type: 'screen'): Promise<ScreenLock> };
    }).wakeLock;
    let cancelled = false;
    let lock: ScreenLock | undefined;
    const send = (enabled: boolean) => {
      if (!bridge) return;
      try { bridge.postMessage(JSON.stringify({ type: 'AIRA_SCREEN_AWAKE', version: 1, enabled })); }
      catch { /* Voice can continue if the wrapper is unavailable. */ }
    };
    const release = () => {
      if (cancelled) return;
      cancelled = true;
      send(false);
      void lock?.release().catch(() => {});
    };
    const onVisibility = () => { if (document.hidden) release(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', release);

    if (bridge) send(true);
    else if (wakeLock) {
      void wakeLock.request('screen').then(acquired => {
        if (cancelled) return acquired.release();
        lock = acquired;
      }).catch(() => { /* Screen wake lock is optional. */ });
    }

    return () => {
      release();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', release);
    };
  }, [active]);
}
