import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Login",
  description: "Client Login Portal",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Client Login</h1>
          <p className="text-lg text-slate-600">
            This portal is currently under construction.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
