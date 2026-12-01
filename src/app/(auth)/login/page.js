import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }) {
  const { next } = await searchParams;
  return <AuthForm next={next || "/app"} />;
}
