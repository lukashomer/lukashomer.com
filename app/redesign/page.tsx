import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { RedesignPage } from "@/components/redesign/redesign-page";

const grotesk = Hanken_Grotesk({
    subsets: ["latin", "latin-ext"],
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Lukas — Redesign preview",
    robots: { index: false, follow: false },
};

export default function Page() {
    return (
        <div className={grotesk.className}>
            <RedesignPage />
        </div>
    );
}
