import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PageLinks from "@nuxt/ui/components/PageLinks.vue";

import { LinkProps } from "@/components/navigation/link.ts";
import { iconType } from "@/lib/icon.ts";

const PageLink = LogicType.object({
    ...LogicUtil.omit(LinkProps, ["custom"]).properties,
    icon: iconType({ optional: true }),
    label: LogicType.string()
});

const pageLinks = {
    build: {
        name: "UPageLinks"
    },
    component: PageLinks,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/page-links"
    },
    name: "Page/PageLinks",
    preview: {
        properties: { links: [{ label: "Edit this page" }, { label: "Report an issue" }], title: "Links" }
    },
    properties: {
        links: LogicType.array(PageLink),
        title: LogicType.string()
    },
    slots: {
        link: LogicType.object({ active: LogicType.boolean(), link: PageLink }),
        title: LogicType.object({ active: LogicType.boolean(), link: PageLink })
    }
} satisfies TComponent;

export default pageLinks;
export const PageLinksProps = LogicUtil.partial(LogicType.object(pageLinks.properties));
