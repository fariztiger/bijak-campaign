import type { Metadata } from "next";
import { CollectionsPage } from "@/components/pages/Info";

export const metadata: Metadata = { title: "Collections & Editions", description: "Eight collectible BIJAK editions, from Back to School to Future Innovators." };
export default function Page() { return <CollectionsPage />; }
