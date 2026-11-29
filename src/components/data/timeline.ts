import type { TComponent } from "@luna-park/plugin";
import { LogicType, LogicUtil } from "@luna-park/plugin";
import Timeline from "@nuxt/ui/components/Timeline.vue";

import { AvatarProps } from "@/components/element/avatar.ts";
import { iconType } from "@/lib/icon.ts";
import { color, orientation, size } from "@/lib/variants.ts";

const TimelineItem = LogicUtil.partial(LogicType.object({
    avatar: AvatarProps,
    date: LogicType.string(),
    description: LogicType.string(),
    icon: iconType(),
    slot: LogicType.string(),
    title: LogicType.string(),
    value: LogicType.union([LogicType.string(), LogicType.number()])
}));

export const timeline = {
    build: {
        name: "UTimeline"
    },
    component: Timeline,
    documentation: {
        link: "https://ui.nuxt.com/docs/components/timeline"
    },
    models: {
        modelValue: LogicType.union([LogicType.string(), LogicType.number()])
    },
    name: "Data/Timeline",
    preview: {
        properties: { items: [{ date: "Jan 2026", title: "Created" }, { date: "Feb 2026", title: "Released" }] }
    },
    properties: {
        color,
        defaultValue: LogicType.union([LogicType.string(), LogicType.number()]),
        items: LogicType.array(TimelineItem),
        orientation: { ...orientation, description: "The orientation of the Timeline." },
        reverse: LogicType.boolean(),
        size,
        valueKey: LogicType.union([LogicType.string(), LogicType.number()], { default: "value", description: "When `items` is an array of objects, select the field to use as the value." })
    },
    slots: {
        date: LogicType.object({ item: TimelineItem }),
        description: LogicType.object({ item: TimelineItem }),
        indicator: LogicType.object({ item: TimelineItem }),
        title: LogicType.object({ item: TimelineItem })
    }
} satisfies TComponent;

export default timeline;
