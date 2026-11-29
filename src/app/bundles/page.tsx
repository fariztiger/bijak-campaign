import type { Metadata } from "next";
import { BundlesPage } from "@/components/pages/Info";

export const metadata: Metadata = { title: "Educational Bundles", description: "BIJAK bundles with every included book visible and bundle pricing calculated from the contents." };
export default function Page() { return <BundlesPage />; }
