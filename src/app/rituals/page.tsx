import { redirect } from "next/navigation";

/** The Rituals page lives at /pages/rituals; this keeps the /rituals link working. */
export default function RitualsRedirect() {
  redirect("/pages/rituals");
}
