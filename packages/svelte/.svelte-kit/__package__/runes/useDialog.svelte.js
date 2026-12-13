const state = $state({ items: [] });
let seq = 0;
/** Programmatic modals; mount <BlessDialogHost /> once. `open()` resolves with whatever `close(result)` gets. */
export function useDialog() {
    function open(opts) {
        return new Promise((resolve) => {
            const entry = {
                title: opts.title,
                component: opts.component,
                props: opts.props,
                text: opts.text,
                size: opts.size,
                dismissible: opts.dismissible,
                id: ++seq,
                open: true,
                resolve: resolve,
            };
            state.items.push(entry);
        });
    }
    function close(id, result) {
        const i = state.items.findIndex((e) => e.id === id);
        if (i < 0)
            return;
        const [e] = state.items.splice(i, 1);
        e.resolve(result);
    }
    function clear() {
        while (state.items.length) {
            const e = state.items.pop();
            e?.resolve(undefined);
        }
    }
    return {
        open,
        close,
        clear,
        get items() {
            return state.items;
        },
    };
}
export const dialogState = state;
