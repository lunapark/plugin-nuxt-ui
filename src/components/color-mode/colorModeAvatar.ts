import { LogicType, LogicUtil, type TComponent } from "@luna-park/plugin";
import ColorModeAvatar from "@nuxt/ui/components/color-mode/ColorModeAvatar.vue";

import { AvatarProps } from "@/components/element/avatar.ts";

const colorModeAvatar = {
    build: {
        name: "UColorModeAvatar"
    },
    component: ColorModeAvatar,
    documentation: {
        description: "An Avatar with a different source for light and dark mode.",
        link: "https://ui.nuxt.com/docs/components/color-mode-avatar"
    },
    name: "ColorMode/ColorModeAvatar",
    preview: {
        properties: { dark: "https://i.pravatar.cc/64?img=4", light: "https://i.pravatar.cc/64?img=5" }
    },
    properties: {
        ...LogicUtil.omit(AvatarProps, ["src"]).properties,
        dark: LogicType.string(),
        light: LogicType.string()
    }
} satisfies TComponent;

export default colorModeAvatar;
