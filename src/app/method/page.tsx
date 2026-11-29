import type { Metadata } from "next";
import { MethodPage } from "@/components/pages/Info";

export const metadata: Metadata = { title: "Our Learning Method", description: "The BIJAK vision, mission, six-step learning cycle and six educational design principles." };
export default function Page() { return <MethodPage />; }
