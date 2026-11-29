import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import PricingTable from "@nuxt/ui/components/PricingTable.vue";

import { PricingPlanProps } from "@/components/page/pricingPlan.ts";

const PricingTableTier = LogicType.object({
    ...LogicUtil.pick(
        PricingPlanProps,
        ["title", "description", "badge", "billingCycle", "billingPeriod", "price", "discount", "button", "highlight"]
    ).properties,
    id: LogicType.string()
});

const PricingTableSectionFeature = LogicType.object({
    id: LogicType.string({ optional: true }),
    tiers: LogicType.record(LogicType.string(), PricingTableTier, { optional: true }),
    title: LogicType.string()
});

const PricingTableSection = LogicType.object({
    features: LogicType.array(PricingTableSectionFeature),
    id: LogicType.string({ optional: true }),
    title: LogicType.string()
});

const pricingTable = {
    build: {
        name: "UPricingTable"
    },
    component: PricingTable,
    documentation: {
        description: "A responsive pricing table component that displays tiered pricing plans with feature comparisons.",
        link: "https://ui.nuxt.com/docs/components/pricing-table"
    },
    name: "Page/PricingTable",
    preview: {
        properties: { tiers: [{ id: "free", price: "$0", title: "Free" }, { id: "pro", price: "$9", title: "Pro" }] }
    },
    properties: {
        caption: LogicType.string({ description: "The caption to display above the table." }),
        sections: LogicType.array(PricingTableSection, { description: "The sections of features to display in the table." }),
        tiers: LogicType.array(PricingTableTier, { description: "The pricing tiers to display in the table." })
    },
    slots: {
        caption: LogicType.void(),
        tier: LogicType.void()
    }
} satisfies TComponent;

export default pricingTable;
export const PricingTableProps = LogicUtil.partial(LogicType.object(pricingTable.properties));
