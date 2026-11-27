import { getCurrentUser } from "@/lib/auth/dal";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/auth/LogoutButton";

export const instant = false;

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  return (
    <div className="min-h-screen bg-[#e9e6e3] flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-[#0d0d0d] rounded-2xl overflow-hidden shadow-2xl p-10">
        <div className="flex flex-col lg:flex-row">
          {/* Left panel */}
          <div className="w-full lg:w-1/2 lg:pr-8">
            <div className="flex flex-col items-center justify-start space-y-6 pt-6">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">eLOK</h1>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
                e-Learning: Open for Knowledge Sharing
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
                Universitas Gadjah Mada berkontribusi melalui eLOK menjadi bagian dari usaha mencerdaskan kehidupan bangsa dengan memanfaatkan teknologi.
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
                Gunakan akun Anda untuk mengakses eLOK dan mulai belajar.
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
                <LogoutButton />
              </p>
            </div>
          </div>

          {/* Right panel */}
          <div className="w-full lg:w-1/2 hidden lg:block relative h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-[#e5e5e5] to-[#dcdcdc]">
              <svg
                className="absolute inset-0 w-full h-full opacity-20"
                viewBox="0 0 120 32"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M2 6h14v3H2V6zm0 6h14v3H2v-3zm0 6h14v3H2v-3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}