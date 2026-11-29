import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import Error from "@nuxt/ui/components/Error.vue";

import { ButtonProps } from "@/components/element/button.ts";
import { iconType } from "@/lib/icon.ts";

const error = {
    build: {
        name: "UError"
    },
    component: Error,
    documentation: {
        description: "A pre-built error component with NuxtError support.",
        link: "https://ui.nuxt.com/docs/components/error"
    },
    guides: ["site-layout"],
    name: "Layout/Error",
    preview: {
        properties: { error: { message: "The page you are looking for does not exist.", statusCode: 404, statusMessage: "Page not found" } },
        style: "min-height: 0"
    },
    properties: {
        clear: LogicType.union([LogicType.boolean(), ButtonProps], { description: "Display a button to clear the error in the links slot." }),
        error: LogicType.object({
            message: LogicType.string(),
            statusCode: LogicType.number(),
            statusMessage: LogicType.string()
        }),
        icon: iconType({ description: "The icon displayed above the status code." }),
        redirect: LogicType.string({ description: "The URL to redirect to when the error is cleared." })
    },
    slots: {
        default: LogicType.void(),
        links: LogicType.void(),
        message: LogicType.void(),
        statusCode: LogicType.void(),
        statusMessage: LogicType.void()
    }
} satisfies TComponent;

export default error;
export const ErrorProps = LogicUtil.partial(LogicType.object(error.properties));
