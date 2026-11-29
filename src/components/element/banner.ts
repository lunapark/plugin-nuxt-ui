import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import Banner from "@nuxt/ui/components/Banner.vue";

import { ButtonProps } from "@/components/element/button.ts";
import { LinkProps } from "@/components/navigation/link.ts";
import { iconType } from "@/lib/icon.ts";
import { color } from "@/lib/variants.ts";

const banner = {
    build: {
        name: "UBanner"
    },
    component: Banner,
    documentation: {
        description: "Display a banner at the top of your website to inform users about important information.",
        link: "https://ui.nuxt.com/docs/components/banner"
    },
    emits: {
        close: LogicType.void()
    },
    name: "Element/Banner",
    preview: {
        properties: { title: "Banner title" }
    },
    properties: {
        ...LogicUtil.pick(LinkProps, ["to", "target"]).properties,
        actions: LogicType.array(ButtonProps, { description: "Display a list of actions next to the title." }),
        close: LogicType.union([LogicType.boolean(), ButtonProps], { description: "Display a close button to dismiss the banner." }),
        closeIcon: LogicType.union([LogicType.string(), LogicType.interface("object")], { description: "The icon displayed in the close button." }),
        color,
        icon: iconType({ description: "The icon displayed next to the title." }),
        id: LogicType.string({ description: "A unique id saved to local storage to remember if the banner has been dismissed." }),
        title: LogicType.string()
    },
    slots: {
        actions: LogicType.void(),
        close: LogicType.void(),
        leading: LogicType.void(),
        title: LogicType.void()
    }
} satisfies TComponent;

export default banner;
