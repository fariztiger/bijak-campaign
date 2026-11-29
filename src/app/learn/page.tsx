import type { Metadata } from "next";
import { LearnPage } from "@/components/pages/Info";

export const metadata: Metadata = { title: "Interactive Learning", description: "Seventeen interactive maths and science activities with instant feedback for kindergarten to secondary learners." };
export default function Page() { return <LearnPage />; }
