const state = $state({ active: false, progress: 0 });
let timer;
let fade;
let pending = 0;
/** Top-of-page progress bar. Mount <BlessLoadingBar /> once. */
export function useLoadingBar() {
    function start() {
        pending++;
        if (fade) {
            clearTimeout(fade);
            fade = undefined;
        }
        if (state.active && timer)
            return;
        state.active = true;
        state.progress = 8;
        timer = setInterval(() => {
            state.progress = Math.min(90, state.progress + (90 - state.progress) * 0.1);
        }, 250);
    }
    function stop() {
        pending = Math.max(0, pending - 1);
        if (pending)
            return;
        clearInterval(timer);
        timer = undefined;
        state.progress = 100;
        fade = setTimeout(() => {
            fade = undefined;
            if (pending)
                return;
            state.active = false;
            state.progress = 0;
        }, 300);
    }
    function set(p) {
        state.progress = Math.max(0, Math.min(100, p));
    }
    function reset() {
        clearInterval(timer);
        clearTimeout(fade);
        timer = undefined;
        fade = undefined;
        pending = 0;
        state.active = false;
        state.progress = 0;
    }
    async function track(p) {
        start();
        try {
            return await p;
        }
        finally {
            stop();
        }
    }
    return { start, stop, set, reset, track, state };
}
export const loadingBarState = state;
