import { redirect } from "next/navigation";

// The redesign is the home page now — keep old /redesign links working.
export default function Page() {
    redirect("/");
}
