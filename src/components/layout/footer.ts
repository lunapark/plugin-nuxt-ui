import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import Footer from "@nuxt/ui/components/Footer.vue";

const footer = {
    build: {
        name: "UFooter"
    },
    component: Footer,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/footer"
    },
    guides: ["site-layout"],
    name: "Layout/Footer",
    preview: false,
    properties: {},
    slots: {
        bottom: LogicType.void(),
        default: LogicType.void(),
        left: LogicType.void(),
        right: LogicType.void(),
        top: LogicType.void()
    }
} satisfies TComponent;

export default footer;
export const FooterProps = LogicUtil.partial(LogicType.object(footer.properties));
