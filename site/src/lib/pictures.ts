import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("../../../templates/*/docs/*.webp", { eager: true });
export const picture = (key: string) => files[`../../../templates/${key}`].default;
