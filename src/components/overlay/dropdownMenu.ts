import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import DropdownMenu from "@nuxt/ui/components/DropdownMenu.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { KbdProps } from "@/components/element/kbd.ts";
import { LinkProps } from "@/components/navigation/link.ts";
import { PopoverContentProps } from "@/components/overlay/popover.ts";
import { withCollisionBoundary } from "@/lib/boundary.ts";
import { iconType } from "@/lib/icon.ts";
import { MaybeArray } from "@/lib/value.ts";
import { color, size } from "@/lib/variants.ts";

const DropdownMenuItem = LogicUtil.partial(LogicType.object({
    ...LogicUtil.omit(LinkProps, ["type", "raw", "custom"]).properties,
    avatar: AvatarProps,
    checked: LogicType.boolean(),
    color,
    defaultOpen: LogicType.boolean(),
    description: LogicType.string(),
    disabled: LogicType.boolean(),
    icon: iconType(),
    kbds: LogicType.array(LogicType.union([LogicType.string(), KbdProps])),
    label: LogicType.string(),
    loading: LogicType.boolean(),
    onSelect: LogicType.function(LogicType.object({ event: LogicType.interface("Event") }), LogicType.void()),
    open: LogicType.boolean(),
    slot: LogicType.string(),
    type: LogicType.string({ enum: ["label", "separator", "link", "checkbox"] })
}));

DropdownMenuItem.properties.children = LogicType.array(DropdownMenuItem, { optional: true });

const dropdownMenu = {
    build: {
        name: "UDropdownMenu"
    },
    component: withCollisionBoundary(DropdownMenu),
    documentation: {
        link: "https://ui.nuxt.com/docs/components/dropdown-menu"
    },
    models: {
        open: LogicType.boolean()
    },
    name: "Overlay/DropdownMenu",
    preview: false,
    properties: {
        arrow: LogicType.boolean({ description: "Display an arrow alongside the menu." }),
        checkedIcon: iconType({ description: "The icon displayed when an item is checked." }),
        content: PopoverContentProps,
        defaultOpen: LogicType.boolean({ description: "The open state of the dropdown menu when it is initially rendered." }),
        descriptionKey: LogicType.union([LogicType.string(), LogicType.number()]),
        disabled: LogicType.boolean(),
        externalIcon: LogicType.union([LogicType.string(), LogicType.boolean()], { description: "The icon displayed when the item is an external link." }),
        filter: LogicType.boolean({ description: "Display a search input to filter the items." }),
        filterFields: LogicType.array(LogicType.string(), { description: "Fields to filter items by." }),
        ignoreFilter: LogicType.boolean({ description: "When `true`, disable the default filters, useful for custom filtering." }),
        items: LogicType.array(MaybeArray(DropdownMenuItem)),
        labelKey: LogicType.union([LogicType.string(), LogicType.number()]),
        loadingIcon: iconType({ description: "The icon displayed when an item is loading." }),
        modal: LogicType.boolean({ description: "The modality of the dropdown menu." }),
        portal: LogicType.union([LogicType.string(), LogicType.boolean()], { description: "Render the menu in a portal." }),
        size
    },
    slots: {
        default: LogicType.object({ open: LogicType.boolean() }),
        item: LogicType.object({ active: LogicType.boolean(), index: LogicType.number(), item: DropdownMenuItem })
    }
} satisfies TComponent;

export default dropdownMenu;
export const DropdownMenuProps = LogicUtil.partial(LogicType.object(dropdownMenu.properties));
