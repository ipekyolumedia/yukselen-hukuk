// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "@/panel/Panel";

export const Route = createFileRoute("/yonetim")({
  head: () => ({ meta: [{ title: "Yönetim | Yükselen Hukuk" }, { name: "robots", content: "noindex" }] }),
  component: Panel,
});
