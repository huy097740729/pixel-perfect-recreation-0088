import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/landing-page";

const title = "Nhà máy Kiến Tính | Cấp phát vật tư & kỹ thuật công trình";
const description =
  "Nhà máy Kiến Tính cung cấp dịch vụ cấp phát vật tư, công cụ dụng cụ, máy móc, gia công cơ khí và sửa chữa bảo dưỡng thiết bị cho công trình.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
