import type { TComponent } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import ScrollArea from "@nuxt/ui/components/ScrollArea.vue";

import { orientation } from "@/lib/variants.ts";

const scrollArea = {
    build: {
        name: "UScrollArea"
    },
    component: ScrollArea,
    documentation: {
        description: "A flexible scroll container with virtualization support.",
        link: "https://ui.nuxt.com/docs/components/scroll-area"
    },
    emits: {
        scroll: LogicType.boolean()
    },
    name: "Layout/ScrollArea",
    preview: false,
    properties: {
        items: LogicType.array(LogicType.unknown(), { description: "Items to render through the default slot. Required for virtualization." }),
        orientation: { ...orientation, default: "vertical" },
        shadow: LogicType.boolean({ description: "Display a fading shadow on the scrollable edges." }),
        virtualize: LogicType.boolean({ description: "Enable virtualization for large lists." })
    },
    slots: (props) => ({
        default: LogicType.object({ index: LogicType.number(), item: { ...props.items?.schema?.items ?? LogicType.unknown(), name: "item" } })
    })
} satisfies TComponent;

export default scrollArea;
