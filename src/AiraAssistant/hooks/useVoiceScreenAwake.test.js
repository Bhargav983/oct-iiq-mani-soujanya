import { act, renderHook } from '@testing-library/react';
import { useVoiceScreenAwake } from './useVoiceScreenAwake';

test('releases the mobile screen hold when voice ends or the page is hidden', () => {
  const postMessage = jest.fn();
  window.__AIRA_ANDROID_APP__ = true;
  window.ReactNativeWebView = { postMessage };
  const hidden = jest.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  try {
    const { rerender, unmount } = renderHook(({ active }) => useVoiceScreenAwake(active), { initialProps: { active: true } });
    rerender({ active: false });
    rerender({ active: true });
    hidden.mockReturnValue(true);
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    unmount();
    expect(postMessage.mock.calls.map(([json]) => JSON.parse(json))).toEqual(
      [true, false, true, false].map(enabled => ({ type: 'AIRA_SCREEN_AWAKE', version: 1, enabled })),
    );
  } finally {
    hidden.mockRestore();
    delete window.__AIRA_ANDROID_APP__;
    delete window.ReactNativeWebView;
  }
});

test('releases a browser lock granted after voice has already ended', async () => {
  let grant;
  const previous = Object.getOwnPropertyDescriptor(navigator, 'wakeLock');
  const request = jest.fn(() => new Promise(resolve => { grant = resolve; }));
  const release = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request } });
  const hidden = jest.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  try {
    const { rerender } = renderHook(({ active }) => useVoiceScreenAwake(active), { initialProps: { active: true } });
    rerender({ active: false });
    await act(async () => { grant({ release }); });
    expect(request).toHaveBeenCalledWith('screen');
    expect(release).toHaveBeenCalledTimes(1);
  } finally {
    hidden.mockRestore();
    if (previous) Object.defineProperty(navigator, 'wakeLock', previous);
    else delete navigator.wakeLock;
  }
});
