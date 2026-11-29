import type { Metadata } from "next";
import { ParentsPage } from "@/components/pages/Hubs";

export const metadata: Metadata = { title: "For Parents", description: "Parent Awareness Hub: home-learning activities, maths in daily life, science at home and age-specific recommendations." };
export default function Page() { return <ParentsPage />; }
