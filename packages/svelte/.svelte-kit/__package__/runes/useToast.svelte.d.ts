export interface BlessToastOptions {
    title?: string;
    description?: string;
    color?: "text" | "accent" | "danger" | "warning" | "success" | "info";
    /** ms; 0 = sticky */
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
}
export interface BlessToastItem extends BlessToastOptions {
    id: number;
}
/** BlessToaster calls these on pointer / focus enter and leave */
export declare function pauseToasts(): void;
export declare function resumeToasts(): void;
/** module-level toast store; BlessToaster renders it */
export declare function useToast(): {
    toast: (opts: BlessToastOptions | string) => number;
    dismiss: (id: number) => void;
    readonly items: BlessToastItem[];
    success: (opts: BlessToastOptions | string) => number;
    error: (opts: BlessToastOptions | string) => number;
    warning: (opts: BlessToastOptions | string) => number;
    info: (opts: BlessToastOptions | string) => number;
    clear: () => void;
};
export declare const toastState: {
    items: BlessToastItem[];
};
