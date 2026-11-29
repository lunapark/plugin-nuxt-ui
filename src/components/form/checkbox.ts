import type { TComponent } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import Checkbox from "@nuxt/ui/components/Checkbox.vue";

import { iconType } from "@/lib/icon.ts";
import { AcceptableValues } from "@/lib/value.ts";
import { color, indicator, size } from "@/lib/variants.ts";

const checkbox = {
    build: {
        name: "UCheckbox"
    },
    component: Checkbox,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/checkbox"
    },
    emits: {
        change: LogicType.void()
    },
    models: {
        modelValue: LogicType.boolean()
    },
    name: "Form/Checkbox",
    preview: {
        properties: { label: "Checkbox" }
    },
    properties: {
        color,
        description: LogicType.string(),
        disabled: LogicType.boolean({ description: "Prevent interaction." }),
        highlight: LogicType.boolean({ description: "Highlight the ring color like a focus state." }),
        icon: iconType({ description: "The icon displayed when checked." }),
        id: LogicType.string(),
        indeterminateIcon: iconType({ description: "The icon displayed when indeterminate." }),
        indicator: { ...indicator, description: "Position of the indicator." },
        label: LogicType.string(),
        name: LogicType.string({ description: "The name of the field. Submitted with its owning form as part of a name/value pair." }),
        required: LogicType.boolean({ description: "When `true`, indicates that the user must set the value before the owning form can be submitted." }),
        size,
        value: AcceptableValues,
        variant: LogicType.string({ default: "list", enum: ["list", "card"] })
    },
    slots: {
        description: LogicType.object({ description: LogicType.string() }),
        label: LogicType.object({ label: LogicType.string() })
    }
} satisfies TComponent;

export default checkbox;
