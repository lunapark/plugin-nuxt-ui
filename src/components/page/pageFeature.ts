import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PageFeature from "@nuxt/ui/components/PageFeature.vue";

import { LinkProps } from "@/components/navigation/link.ts";
import { iconType } from "@/lib/icon.ts";
import { orientation } from "@/lib/variants.ts";

const pageFeature = {
    build: {
        name: "UPageFeature"
    },
    component: PageFeature,
    documentation: {
        description: "A component to showcase key features of your application.",
        link: "https://ui.nuxt.com/docs/components/page-feature"
    },
    name: "Page/PageFeature",
    preview: {
        properties: { description: "Description text", icon: "i-material-symbols:lightbulb-outline-rounded", title: "Feature" }
    },
    properties: {
        ...LogicUtil.pick(LinkProps, ["to", "target"]).properties,
        description: LogicType.string(),
        icon: iconType({ description: "The icon displayed next to the title." }),
        orientation,
        title: LogicType.string()
    },
    slots: {
        default: LogicType.void(),
        description: LogicType.void(),
        leading: LogicType.void(),
        title: LogicType.void()
    }
} satisfies TComponent;

export default pageFeature;
export const PageFeatureProps = LogicUtil.partial(LogicType.object(pageFeature.properties));
