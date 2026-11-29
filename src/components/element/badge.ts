import type { TComponent } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import Badge from "@nuxt/ui/components/Badge.vue";

import { ComponentIconsProps } from "@/lib/componentIcons.ts";
import { iconType } from "@/lib/icon.ts";
import { color, size, variant } from "@/lib/variants.ts";

const badge = {
    build: {
        name: "UBadge"
    },
    component: Badge,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/badge"
    },
    name: "Element/Badge",
    preview: {
        properties: { label: "Badge" }
    },
    properties: {
        ...ComponentIconsProps.properties,
        color,
        icon: iconType(),
        label: LogicType.string(),
        size,
        square: LogicType.boolean({ description: "Render the badge with equal padding on all sides." }),
        variant
    },
    slots: {
        default: LogicType.void(),
        leading: LogicType.void(),
        trailing: LogicType.void()
    }
} satisfies TComponent;

export default badge;
export const BadgeProps = LogicType.object(badge.properties);
