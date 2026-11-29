import { LogicType, type TComponent } from "@luna-park/plugin";
import FieldGroup from "@nuxt/ui/components/FieldGroup.vue";

import { orientation, size } from "@/lib/variants.ts";

const fieldGroup = {
    build: {
        name: "UFieldGroup"
    },
    component: FieldGroup,
    documentation: {
        description: "Group multiple button-like elements together.",
        link: "https://ui.nuxt.com/docs/components/field-group"
    },
    name: "Element/FieldGroup",
    preview: false,
    properties: {
        orientation: { ...orientation, description: "The orientation the buttons are laid out." },
        size
    },
    slots: {
        default: LogicType.void()
    }
} satisfies TComponent;

export default fieldGroup;
