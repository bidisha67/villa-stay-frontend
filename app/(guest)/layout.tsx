import type { ReactNode } from "react";

export default function GuestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10">
      <main className="w-full max-w-md rounded-t-[14rem] rounded-b-3xl bg-wall px-7 pt-20 pb-12 sm:px-10">
        <p className="mb-8 text-center text-lg font-semibold text-pool-light">
          Villa Stay
        </p>
        {children}
      </main>
    </div>
  );
}