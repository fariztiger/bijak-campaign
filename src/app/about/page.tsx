import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/Info";

export const metadata: Metadata = { title: "About Us", description: "BIJAK Production is the educational publishing division of STRATA Agentic." };
export default function Page() { return <AboutPage />; }
