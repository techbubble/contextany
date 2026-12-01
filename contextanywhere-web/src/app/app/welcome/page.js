import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import WelcomeForm from "./WelcomeForm";

export const metadata = { title: "Welcome" };

export default async function WelcomePage({ searchParams }) {
  const user = await requireUser("/app/welcome", { allowNoHandle: true });
  if (user.handle) redirect("/app");
  const { next } = await searchParams;
  return <WelcomeForm next={next || "/app"} />;
}
