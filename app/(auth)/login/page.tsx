import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Log in | Villa Stay" };

export default function LoginPage() {
  return (
    <>
      <h1>Welcome back</h1>
      <LoginForm />
      <p className="mt-6 text-center text-soft">
        New to Villa Stay? <Link href="/register">Create an account</Link>
      </p>
    </>
  );
}