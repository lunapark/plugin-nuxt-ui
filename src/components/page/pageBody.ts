import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PageBody from "@nuxt/ui/components/PageBody.vue";

const pageBody = {
    build: {
        name: "UPageBody"
    },
    component: PageBody,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/page-body"
    },
    guides: ["page"],
    name: "Page/PageBody",
    preview: false,
    properties: { },
    slots: {
        default: LogicType.void()
    }
} satisfies TComponent;

export default pageBody;
export const PageBodyProps = LogicUtil.partial(LogicType.object(pageBody.properties));
