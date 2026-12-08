import { microphoneErrorMessage } from './microphoneError';

test('shows a definite in-use message for confirmed microphone contention', () => {
  expect(microphoneErrorMessage('microphone-in-use')).toMatch(/already in use.*type your question/i);
});

test.each([
  ['audio-capture', 'Session activation failed'],
  ['audio-capture', undefined],
  ['NotReadableError', 'Could not start audio source'],
])('gives conditional call recovery for %s', (code, detail) => {
  expect(microphoneErrorMessage(code, detail)).toMatch(/if you’re on a call.*type your question/i);
});

test('preserves permission guidance and unrelated speech errors', () => {
  expect(microphoneErrorMessage('not-allowed', 'Enable microphone access in Settings.'))
    .toBe('Enable microphone access in Settings.');
  expect(microphoneErrorMessage('audio-capture', 'Failure occurred during speech recognition.'))
    .toBe('Failure occurred during speech recognition.');
});
