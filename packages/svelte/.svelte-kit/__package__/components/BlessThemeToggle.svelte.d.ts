export interface BlessThemeToggleLabels {
    theme: string;
    light: string;
    system: string;
    dark: string;
    golden: string;
    darkTheme: string;
}
export interface BlessThemeToggleProps {
    /** a group of the moods (light/system/golden/dark) or a single light-dark button */
    mode?: "switch" | "group";
    /** the group name; wins over `labels.theme` */
    label?: string;
    labels?: Partial<BlessThemeToggleLabels>;
    class?: string;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessThemeToggle.css";
declare const BlessThemeToggle: import("svelte").Component<BlessThemeToggleProps, {}, "">;
type BlessThemeToggle = ReturnType<typeof BlessThemeToggle>;
export default BlessThemeToggle;
