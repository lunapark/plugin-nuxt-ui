import type { TComponent } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import Empty from "@nuxt/ui/components/Empty.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { ButtonProps } from "@/components/element/button.ts";
import { iconType } from "@/lib/icon.ts";
import { size, variant } from "@/lib/variants.ts";

const empty = {
    build: {
        name: "UEmpty"
    },
    component: Empty,
    documentation: {
        description: "A component to display an empty state.",
        link: "https://ui.nuxt.com/docs/components/empty"
    },
    name: "Data/Empty",
    preview: {
        properties: { description: "Description text", icon: "i-material-symbols:search-rounded", title: "No results" }
    },
    properties: {
        actions: LogicType.array(ButtonProps, { description: "Display a list of Button in the body." }),
        avatar: AvatarProps,
        description: LogicType.string(),
        icon: iconType({ description: "The icon displayed above the title." }),
        loading: LogicType.boolean({ description: "When `true`, the loading icon will be displayed." }),
        loadingIcon: iconType({ description: "The icon when the `loading` prop is `true`." }),
        size,
        title: LogicType.string(),
        variant
    },
    slots: {
        actions: LogicType.void(),
        body: LogicType.void(),
        description: LogicType.void(),
        footer: LogicType.void(),
        header: LogicType.void(),
        leading: LogicType.void(),
        title: LogicType.void()
    }
} satisfies TComponent;

export default empty;
