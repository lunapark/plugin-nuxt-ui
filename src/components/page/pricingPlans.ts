import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PricingPlans from "@nuxt/ui/components/PricingPlans.vue";

import { PricingPlanProps } from "@/components/page/pricingPlan.ts";
import { orientation } from "@/lib/variants.ts";

const pricingPlans = {
    build: {
        name: "UPricingPlans"
    },
    component: PricingPlans,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/pricing-plans"
    },
    guides: ["lists"],
    name: "Page/PricingPlans",
    preview: {
        properties: { plans: [{ price: "$0", title: "Free" }, { price: "$9", title: "Pro" }] }
    },
    properties: {
        compact: LogicType.boolean({ description: "When `true`, the plans will be displayed without gap." }),
        orientation,
        plans: LogicType.array(PricingPlanProps),
        scale: LogicType.boolean({ description: "When `true`, the plans will be displayed with a larger gap." })
    },
    slots: {
        badge: LogicType.object({ plan: PricingPlanProps }),
        billing: LogicType.object({ plan: PricingPlanProps }),
        body: LogicType.object({ plan: PricingPlanProps }),
        button: LogicType.object({ plan: PricingPlanProps }),
        default: LogicType.void(),
        description: LogicType.object({ plan: PricingPlanProps }),
        discount: LogicType.object({ plan: PricingPlanProps }),
        features: LogicType.object({ plan: PricingPlanProps }),
        footer: LogicType.object({ plan: PricingPlanProps }),
        header: LogicType.object({ plan: PricingPlanProps }),
        price: LogicType.object({ plan: PricingPlanProps }),
        tagline: LogicType.object({ plan: PricingPlanProps }),
        terms: LogicType.object({ plan: PricingPlanProps }),
        title: LogicType.object({ plan: PricingPlanProps })
    }
} satisfies TComponent;

export default pricingPlans;
export const PricingPlansProps = LogicUtil.partial(LogicType.object(pricingPlans.properties));
