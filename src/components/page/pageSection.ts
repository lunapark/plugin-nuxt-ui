import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PageSection from "@nuxt/ui/components/PageSection.vue";

import { ButtonProps } from "@/components/element/button.ts";
import { PageFeatureProps } from "@/components/page/pageFeature.ts";
import { iconType } from "@/lib/icon.ts";
import { orientation } from "@/lib/variants.ts";

const pageSection = {
    build: {
        name: "UPageSection"
    },
    component: PageSection,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/page-section"
    },
    name: "Page/PageSection",
    preview: {
        properties: { description: "Description text", headline: "Headline", links: [{ label: "Learn more" }], title: "Section title" }
    },
    properties: {
        description: LogicType.string(),
        features: LogicType.array(PageFeatureProps, { description: "Display a list of PageFeature under the description." }),
        headline: LogicType.string({ description: "The headline displayed above the title." }),
        icon: iconType({ description: "The icon displayed above the title." }),
        links: LogicType.array(ButtonProps, { description: "Display a list of Button under the description." }),
        orientation: { ...orientation, default: "vertical" },
        reverse: LogicType.boolean({ description: "Reverse the order of the default slot." }),
        title: LogicType.string()
    },
    slots: {
        body: LogicType.void(),
        bottom: LogicType.void(),
        default: LogicType.void(),
        description: LogicType.void(),
        features: LogicType.void(),
        footer: LogicType.void(),
        header: LogicType.void(),
        headline: LogicType.void(),
        leading: LogicType.void(),
        links: LogicType.void(),
        title: LogicType.void(),
        top: LogicType.void()
    }
} satisfies TComponent;

export default pageSection;
export const PageSectionProps = LogicUtil.partial(LogicType.object(pageSection.properties));
