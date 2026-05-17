import { LoginSplitLayout } from "@/components/login/LoginSplitLayout";

export const metadata = {
  title: "Secure Client Login | TechCorp",
  description: "Secure login to access client staging environments, code vaults, and database audits.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen">
      <LoginSplitLayout />
    </main>
  );
}
