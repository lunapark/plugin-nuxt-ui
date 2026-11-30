import type { TTemplate } from "@luna-park/plugin";

const files = import.meta.glob<string>("./*.lpml", { eager: true, import: "default", query: "?raw" });

export const templates = Object.entries(files).map(([path, content]) => ({
    name: path.slice("./".length, -".lpml".length),
    files: { [path]: content }
})) satisfies Array<TTemplate>;
