import type { TComponent } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import FormField from "@nuxt/ui/components/FormField.vue";

import { orientation, size } from "@/lib/variants.ts";

const formField = {
    build: {
        name: "UFormField"
    },
    component: FormField,
    documentation: {
        description: "A wrapper for form elements that provides validation and error handling.",
        link: "https://ui.nuxt.com/docs/components/form-field"
    },
    guides: ["form"],
    name: "Form/FormField",
    preview: {
        properties: { description: "Description text", label: "Label" }
    },
    properties: {
        description: LogicType.string(),
        eagerValidation: LogicType.boolean({ description: "Validate on input immediately instead of on blur." }),
        error: LogicType.union([LogicType.string(), LogicType.boolean()]),
        errorPattern: LogicType.interface("RegExp"),
        help: LogicType.string(),
        hint: LogicType.string(),
        label: LogicType.string(),
        name: LogicType.string({ description: "Field name used to match form errors." }),
        orientation: { ...orientation, default: "vertical", description: "The orientation of the form field." },
        required: LogicType.boolean(),
        size,
        validateOnInputDelay: LogicType.number({ default: 300, description: "Delay before validating on input (ms)." })
    },
    slots: {
        default: LogicType.object({ error: LogicType.string() }),
        description: LogicType.object({ description: LogicType.string() }),
        error: LogicType.object({ error: LogicType.string() }),
        help: LogicType.object({ help: LogicType.string() }),
        hint: LogicType.object({ hint: LogicType.string() }),
        label: LogicType.object({ label: LogicType.string() })
    }
} satisfies TComponent;

export default formField;
