const retryAfterCall = 'If you’re on a call or using the microphone in another app, end it and try again, or type your question.';

export function microphoneErrorMessage(code?: string, message?: string): string | undefined {
  if (code === 'microphone-in-use') {
    return 'Your microphone is already in use. End the call or close the app using it, then try again or type your question.';
  }
  if (code === 'NotReadableError' || code === 'TrackStartError'
    || (code === 'audio-capture' && (!message || /session activation failed/i.test(message)))) {
    return `AIRA couldn’t start the microphone. ${retryAfterCall}`;
  }
  return message;
}
