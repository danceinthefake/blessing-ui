export function blockNames(from?: string): string[];
export function defaultDir(cwd?: string): string;
export function add(
  names: string[],
  opts: { dir: string; from?: string; force?: boolean },
): { copied: string[]; skipped: string[]; packages: string[] };
