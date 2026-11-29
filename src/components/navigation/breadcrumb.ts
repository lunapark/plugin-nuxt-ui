import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import Breadcrumb from "@nuxt/ui/components/Breadcrumb.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { LinkProps } from "@/components/navigation/link.ts";
import { iconType } from "@/lib/icon.ts";
import { color } from "@/lib/variants.ts";

const BreadcrumbItem = LogicUtil.partial(LogicType.object({
    ...LogicUtil.omit(LinkProps, ["raw", "custom"]).properties,
    avatar: AvatarProps,
    icon: iconType(),
    label: LogicType.string(),
    slot: LogicType.string()
}));

const breadcrumb = {
    build: {
        name: "UBreadcrumb"
    },
    component: Breadcrumb,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/breadcrumb"
    },
    name: "Navigation/Breadcrumb",
    preview: {
        properties: { items: [{ label: "Home" }, { label: "Docs" }, { label: "Components" }] }
    },
    properties: {
        color,
        items: LogicType.array(BreadcrumbItem),
        labelKey: LogicType.string({ default: "label" }),
        separatorIcon: iconType()
    },
    slots: {
        item: LogicType.object({ active: LogicType.boolean(), index: LogicType.number(), item: BreadcrumbItem }),
        separator: LogicType.void()
    }
} satisfies TComponent;

export default breadcrumb;
export const BreadcrumbProps = LogicUtil.partial(LogicType.object(breadcrumb.properties));
