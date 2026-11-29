import { LogicType, type TComponent } from "@luna-park/plugin";
import ColorModeImage from "@nuxt/ui/components/color-mode/ColorModeImage.vue";

const colorModeImage = {
    build: {
        name: "UColorModeImage"
    },
    component: ColorModeImage,
    documentation: {
        description: "An image element with a different source for light and dark mode.",
        link: "https://ui.nuxt.com/docs/components/color-mode-image"
    },
    name: "ColorMode/ColorModeImage",
    preview: {
        properties: { alt: "Image", dark: "https://picsum.photos/seed/dark/160/90", light: "https://picsum.photos/seed/light/160/90" }
    },
    properties: {
        alt: LogicType.string(),
        dark: LogicType.string(),
        light: LogicType.string(),
        loading: LogicType.string({ default: "eager", enum: ["lazy", "eager"] })
    }
} satisfies TComponent;

export default colorModeImage;
