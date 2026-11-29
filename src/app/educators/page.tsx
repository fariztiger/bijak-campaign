import type { Metadata } from "next";
import { EducatorsPage } from "@/components/pages/Hubs";

export const metadata: Metadata = { title: "For Educators", description: "Educator Resource Hub for teachers, tutors, tuition centres, kindergartens and institutions." };
export default function Page() { return <EducatorsPage />; }
