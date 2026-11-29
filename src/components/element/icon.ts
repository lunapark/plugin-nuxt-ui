import { Icon } from "@iconify/vue";
import { LogicType, type TComponent } from "@luna-park/plugin";

import { iconType } from "@/lib/icon.ts";

const icon = {
    build: {
        name: "UIcon"
    },
    component: Icon,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/icon"
    },
    name: "Element/Icon",
    preview: {
        properties: { icon: "i-material-symbols:star-outline-rounded" }
    },
    properties: {
        icon: iconType(),
        mode: LogicType.string({ enum: ["style", "bg", "mask", "svg"] })
    }
} satisfies TComponent;

export default icon;
