import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import FooterColumns from "@nuxt/ui/components/FooterColumns.vue";

import { LinkProps } from "@/components/navigation/link.ts";
import { iconType } from "@/lib/icon.ts";

const FooterColumnLink = LogicType.object({
    ...LogicUtil.omit(LinkProps, ["custom"]).properties,
    guides: ["site-layout"],
    icon: iconType({ optional: true }),
    label: LogicType.string()
});

const FooterColumn = LogicType.object({
    children: LogicType.array(FooterColumnLink, { optional: true }),
    label: LogicType.string()
});

const footerColumns = {
    build: {
        name: "UFooterColumns"
    },
    component: FooterColumns,
    documentation: {
        description: "A list of links as columns to display in your Footer.",
        link: "https://ui.nuxt.com/docs/components/footer-columns"
    },
    name: "Navigation/FooterColumns",
    preview: {
        properties: { columns: [{ children: [{ label: "Docs" }, { label: "Blog" }], label: "Resources" }, { children: [{ label: "About" }, { label: "Contact" }], label: "Company" }] }
    },
    properties: {
        columns: LogicType.array(FooterColumn)
    },
    slots: {
        "column-label": LogicType.object({ column: FooterColumn }),
        "default": LogicType.void(),
        "left": LogicType.void(),
        "link": LogicType.object({ active: LogicType.boolean(), link: FooterColumnLink }),
        "right": LogicType.void()
    }
} satisfies TComponent;

export default footerColumns;
export const FooterColumnsProps = LogicUtil.partial(LogicType.object(footerColumns.properties));
