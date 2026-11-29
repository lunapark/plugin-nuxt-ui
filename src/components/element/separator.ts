import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import Separator from "@nuxt/ui/components/Separator.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { iconType } from "@/lib/icon.ts";
import { color, orientation, size } from "@/lib/variants.ts";

const separator = {
    build: {
        name: "USeparator"
    },
    component: Separator,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/separator"
    },
    name: "Element/Separator",
    preview: {
        properties: { label: "or" },
        width: 240
    },
    properties: {
        avatar: AvatarProps,
        color,
        decorative: LogicType.boolean({ description: "When true, mark as decorative for a11y." }),
        icon: iconType({ description: "Display an icon in the middle." }),
        label: LogicType.string({ description: "Display a label in the middle." }),
        orientation,
        position: LogicType.string({ default: "center", description: "The position of the content.", enum: ["start", "center", "end"] }),
        size,
        type: LogicType.string({ enum: ["solid", "dashed", "dotted"] })
    },
    slots: {
        default: LogicType.void()
    }
} satisfies TComponent;

export default separator;
export const SeparatorProps = LogicUtil.partial(LogicType.object(separator.properties));
