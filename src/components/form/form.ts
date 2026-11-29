import type { TComponent, TSchema } from "@luna-park/plugin";
import { LogicType } from "@luna-park/plugin";
import Form from "@nuxt/ui/components/Form.vue";

const FormError = LogicType.object({ message: LogicType.string(), name: LogicType.string({ optional: true }) });

function validateType(state: TSchema = LogicType.unknown()) {
    return LogicType.function(LogicType.object({ state }), LogicType.array(FormError));
}

const form = {
    build: {
        name: "UForm"
    },
    component: Form,
    documentation: {
        description: "A form component with built-in validation and submission handling.",
        link: "https://ui.nuxt.com/docs/components/form"
    },
    emits: (props) => ({
        error: LogicType.void(),
        submit: LogicType.object({ data: props.state?.schema ?? LogicType.unknown() })
    }),
    guides: ["form"],
    name: "Form/Form",
    preview: false,
    properties: {
        disabled: LogicType.boolean({ description: "Disable all inputs inside the form." }),
        id: LogicType.union([LogicType.string(), LogicType.number()]),
        loadingAuto: LogicType.boolean({ description: "When true, disable form elements during submit." }),
        name: LogicType.string({ description: "Path of the form's state within it's parent form. Used for nesting forms. Only available if `nested` is true." }),
        nested: LogicType.boolean({ description: "Attach to parent Form and validate together." }),
        schema: LogicType.unknown({ description: "Validation schema (Zod/Yup/Joi/etc.)." }),
        state: LogicType.unknown({ description: "An object representing the current state of the form." }),
        transform: LogicType.boolean({ description: "Apply schema transformations on submit." }),
        validate: { ...validateType(), dynamic: ({ inputs }: { inputs: Record<string, TSchema>; }) => validateType(inputs.state) },
        validateOn: LogicType.array(LogicType.string({ enum: ["input", "blur", "change", "focus"] }), { default: ["blur", "change", "input"], description: "Input events that trigger validation." }),
        validateOnInputDelay: LogicType.number({ default: 300, description: "Delay before validating on input (ms)." })
    },
    slots: {
        default: LogicType.void()
    }
} satisfies TComponent;

export default form;
