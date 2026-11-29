import { LogicType } from "@luna-park/plugin";

import { COLOR_KEYS, NEUTRAL_COLORS, PRIMARY_COLORS, RADIUSES, SIZES, VARIANT_GROUPS } from "@/theme/options.ts";

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const shade = LogicType.number({ enum: SHADES, optional: true });

export const internalsSchema = LogicType.object({
    colorMode: LogicType.string({ enum: ["auto", "dark", "light"], optional: true }),
    locale: LogicType.string({ optional: true }),
    theme: LogicType.object({
        blackAsPrimary: LogicType.boolean({ optional: true }),
        colors: LogicType.object({
            ...Object.fromEntries(COLOR_KEYS.map((key) => [key, LogicType.string({ enum: PRIMARY_COLORS, optional: true })])),
            neutral: LogicType.string({ enum: NEUTRAL_COLORS, optional: true })
        }, { optional: true }),
        fonts: LogicType.object({
            mono: LogicType.string({ optional: true }),
            sans: LogicType.string({ optional: true }),
            serif: LogicType.string({ optional: true })
        }, { optional: true }),
        radius: LogicType.number({ enum: RADIUSES, optional: true }),
        size: LogicType.string({ enum: [...SIZES], optional: true }),
        tokens: LogicType.record(LogicType.string(), LogicType.object({ dark: shade, light: shade }), { optional: true }),
        variants: LogicType.object(Object.fromEntries(Object.entries(VARIANT_GROUPS).map(([group, { variants }]) => [group, LogicType.string({ enum: [...variants], optional: true })])), { optional: true })
    }, { optional: true })
});
