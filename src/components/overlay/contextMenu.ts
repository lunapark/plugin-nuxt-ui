import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import ContextMenu from "@nuxt/ui/components/ContextMenu.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { KbdProps } from "@/components/element/kbd.ts";
import { PopoverContentProps } from "@/components/overlay/popover.ts";
import { withCollisionBoundary } from "@/lib/boundary.ts";
import { iconType } from "@/lib/icon.ts";
import { color, size } from "@/lib/variants.ts";

const ContextMenuItem = LogicUtil.partial(LogicType.object({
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

ContextMenuItem.properties.children = LogicType.array(ContextMenuItem, { optional: true });

const contextMenu = {
    build: {
        name: "UContextMenu"
    },
    component: withCollisionBoundary(ContextMenu),
    documentation: {
        description: "A menu to display actions when right-clicking on an element.",
        link: "https://ui.nuxt.com/docs/components/context-menu"
    },
    emits: {
        "update:open": LogicType.object({ value: LogicType.boolean() })
    },
    name: "Overlay/ContextMenu",
    preview: false,
    properties: {
        checkedIcon: iconType({ description: "The icon displayed when an item is checked." }),
        content: PopoverContentProps,
        descriptionKey: LogicType.string(),
        disabled: LogicType.boolean(),
        externalIcon: LogicType.union([LogicType.string(), LogicType.boolean()], { description: "The icon displayed when the item is an external link." }),
        items: LogicType.array(ContextMenuItem),
        labelKey: LogicType.string(),
        loadingIcon: iconType({ description: "The icon displayed when an item is loading." }),
        modal: LogicType.boolean({ description: "The modality of the dropdown menu." }),
        portal: LogicType.boolean({ description: "Render the menu in a portal." }),
        pressOpenDelay: LogicType.number({ default: 700, description: "The duration from when the trigger is pressed until the menu opens." }),
        size
    },
    slots: {
        default: LogicType.void(),
        item: LogicType.object({ item: ContextMenuItem })
    }
} satisfies TComponent;

export default contextMenu;
export const ContextMenuProps = LogicUtil.partial(LogicType.object(contextMenu.properties));
