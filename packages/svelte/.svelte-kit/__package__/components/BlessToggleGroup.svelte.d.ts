import type { Snippet } from "svelte";
export interface BlessToggleGroupProps<T extends string | number = string> {
    type?: "single" | "multiple";
    value?: T | T[];
    disabled?: boolean;
    label?: string;
    class?: string;
    onchange?: (value: T | T[] | undefined) => void;
    children?: Snippet;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessToggleGroup.css";
declare function $$render<T extends string | number = string>(): {
    props: BlessToggleGroupProps<T>;
    exports: {};
    bindings: "value";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T extends string | number = string> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "value";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T extends string | number = string>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T extends string | number = string>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const BlessToggleGroup: $$IsomorphicComponent;
type BlessToggleGroup<T extends string | number = string> = InstanceType<typeof BlessToggleGroup<T>>;
export default BlessToggleGroup;
