import { LogicType, type TComponent } from "@luna-park/plugin";
import Skeleton from "@nuxt/ui/components/Skeleton.vue";

const skeleton = {
    build: {
        name: "USkeleton"
    },
    component: Skeleton,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/skeleton"
    },
    name: "Element/Skeleton",
    preview: {
        style: "width: 160px; height: 16px"
    },
    properties: {},
    slots: {
        default: LogicType.void()
    }
} satisfies TComponent;

export default skeleton;
