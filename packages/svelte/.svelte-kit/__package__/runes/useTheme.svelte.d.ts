/** the moods: light is daylight, dark is night, golden is golden hour */
export type BlessTheme = "light" | "dark" | "golden" | "system";
/** accent family; undefined = Megumi, the default */
export type BlessPalette = "megumi" | "utaha" | "izumi" | "michiru" | "eriri" | "tomoya";
export declare const blessPalettes: {
    name: BlessPalette;
    color: string;
}[];
/** light | dark | golden | system + palette; persisted, applied as data-theme / data-palette on <html> */
export declare function useTheme(): {
    theme: BlessTheme;
    readonly isDark: boolean;
    palette: BlessPalette;
    set(t: BlessTheme): void;
    toggle(): void;
    setPalette(p: BlessPalette | undefined): void;
};
/** Reset theme state for isolated unit tests. */
export declare function resetThemeState(): void;
