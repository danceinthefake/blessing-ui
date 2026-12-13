/** Top-of-page progress bar. Mount <BlessLoadingBar /> once. */
export declare function useLoadingBar(): {
    start: () => void;
    stop: () => void;
    set: (p: number) => void;
    reset: () => void;
    track: <T>(p: Promise<T>) => Promise<T>;
    state: {
        active: boolean;
        progress: number;
    };
};
export declare const loadingBarState: {
    active: boolean;
    progress: number;
};
