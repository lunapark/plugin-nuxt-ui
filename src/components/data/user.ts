import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import User from "@nuxt/ui/components/User.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { ChipProps } from "@/components/element/chip.ts";
import { LinkProps } from "@/components/navigation/link.ts";
import { orientation, size } from "@/lib/variants.ts";

export const user = {
    build: {
        name: "UUser"
    },
    component: User,
    documentation: {
        description: "Display user information with name, description and avatar.",
        link: "https://ui.nuxt.com/docs/components/user"
    },
    emits: {
        click: LogicType.object({ event: LogicType.interface("MouseEvent") })
    },
    name: "Data/User",
    preview: {
        properties: { avatar: { src: "https://i.pravatar.cc/64?img=3" }, description: "Developer", name: "Jane Doe" }
    },
    properties: {
        ...LogicUtil.pick(LinkProps, ["to", "target"]).properties,
        avatar: AvatarProps,
        chip: LogicType.union([LogicType.boolean(), ChipProps]),
        description: LogicType.string(),
        name: LogicType.string(),
        orientation: { ...orientation, description: "The orientation of the user." },
        size
    },
    slots: {
        avatar: LogicType.void(),
        default: LogicType.void(),
        description: LogicType.void(),
        name: LogicType.void()
    }
} satisfies TComponent;

export default user;
export const UserProps = LogicUtil.partial(LogicType.object(user.properties));
