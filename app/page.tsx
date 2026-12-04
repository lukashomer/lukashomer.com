import { Hanken_Grotesk } from "next/font/google";
import { RedesignPage } from "@/components/redesign/redesign-page";

const grotesk = Hanken_Grotesk({
    subsets: ["latin", "latin-ext"],
    weight: ["400", "500", "600", "700"],
});

export default function Home() {
    return (
        <div className={grotesk.className}>
            <RedesignPage />
        </div>
    );
}
