import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PageAnchors from "@nuxt/ui/components/PageAnchors.vue";

import { LinkProps } from "@/components/navigation/link.ts";
import { iconType } from "@/lib/icon.ts";

const PageAnchor = LogicType.object({
    ...LogicUtil.omit(LinkProps, ["custom"]).properties,
    icon: iconType({ optional: true }),
    label: LogicType.string()
});

const pageAnchors = {
    build: {
        name: "UPageAnchors"
    },
    component: PageAnchors,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/page-anchors"
    },
    name: "Page/PageAnchors",
    preview: {
        properties: { links: [{ label: "Documentation" }, { label: "Components" }] }
    },
    properties: {
        links: LogicType.array(PageAnchor, { description: "The links to display in the anchors." })
    },
    slots: {
        link: LogicType.object({ active: LogicType.boolean(), link: PageAnchor })
    }
} satisfies TComponent;

export default pageAnchors;
export const PageAnchorsProps = LogicUtil.partial(LogicType.object(pageAnchors.properties));
