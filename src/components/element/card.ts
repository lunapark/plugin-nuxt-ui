import type { TComponent } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import Card from "@nuxt/ui/components/Card.vue";

import { variant } from "@/lib/variants.ts";

const card = {
    build: {
        name: "UCard"
    },
    component: Card,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/card"
    },
    name: "Element/Card",
    preview: {
        properties: { description: "Description text", title: "Title" }
    },
    properties: {
        description: LogicType.string(),
        title: LogicType.string(),
        variant
    },
    slots: {
        default: LogicType.void(),
        footer: LogicType.void(),
        header: LogicType.void()
    }
} satisfies TComponent;

export default card;
