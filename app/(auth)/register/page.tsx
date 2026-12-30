import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = { title: "Register | Villa Stay" };

export default function RegisterPage() {
  return (
    <>
      <h1>Create your guest account</h1>
      <RegisterForm />
      <p className="mt-6 text-center text-soft">
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </>
  );
}