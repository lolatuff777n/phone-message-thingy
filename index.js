import { eventSource, event_types } from '../../../../script.js';

const EXT_NAME = 'buzz-on-reply';

function vibrate(pattern) {
    if (!navigator.vibrate) return;
    navigator.vibrate(pattern);
}

// Buzz when the AI finishes generating a response
eventSource.on(event_types.GENERATION_ENDED, () => {
    vibrate([80, 40, 80]); // two short pulses
});

// Also covers cases where generation is stopped manually
eventSource.on(event_types.GENERATION_STOPPED, () => {
    vibrate(40); // single short buzz
});

console.log(`[${EXT_NAME}] Loaded — phone will buzz when responses are ready.`);
