"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGetSimulationUsersQuery, useSimulateLoginMutation } from "@/lib/services/baseApi";

export default function LoginPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [selectedTestEmail, setSelectedTestEmail] = useState("");
  const { data: simulationUsers = [], isLoading: isLoadingSimulationUsers, error: simulationUsersError } =
    useGetSimulationUsersQuery();
  const [simulateLogin, { isLoading: isSimulating }] = useSimulateLoginMutation();
  const router = useRouter();

  useEffect(() => {
    if (!selectedTestEmail && simulationUsers.length) {
      setSelectedTestEmail(simulationUsers[0].email);
    }
  }, [selectedTestEmail, simulationUsers]);

  const selectErrorMessage =
    simulationUsersError && "data" in simulationUsersError
      ? ((simulationUsersError.data as any)?.message as string) || "Failed to load test accounts"
      : simulationUsersError
        ? "Failed to load test accounts"
        : null;

  const handleSimulatedLogin = async () => {
    if (!selectedTestEmail) return;
    setServerError(null);
    try {
      await simulateLogin({ email: selectedTestEmail }).unwrap();
      router.push("/dashboard");
    } catch (err) {
      const message =
        (err as any)?.data?.message ||
        (err instanceof Error ? err.message : "Unable to sign in. Please try again.");
      setServerError(message);
    }
  };

  return (
    <div
      className="min-h-screen bg-white bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/login.png')",
      }}
    >
      <div className="min-h-screen flex bg-[rgba(255,255,255,0.5)]">
        {/* Left side - Login Form */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[650px] bg-white rounded shadow-lg border border-gray-100 py-12 px-8 space-y-6 min-h-[55vh]">
            <div className="text-center space-y-2 mt-16 lg:mt-0 mb-10">
              <h1 className="text-3xl font-ubuntu font-[500] text-textBlack text-balance">
                Welcome to E-Stock
              </h1>
              <p className="text-[18px] text-textBlack font-poppins">
                Please enter your official email details to sign in
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-lg text-gray-700 font-medium">
                  Sign in exclusively with your Microsoft 365 email.
                </p>
                <Link href="/auth/microsoft/redirect" className="block">
                  <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium rounded-full text-sm">
                    Continue with Microsoft
                  </Button>
                </Link>
                <p className="text-sm text-gray-600 text-center">
                  Only verified Microsoft accounts (e.g., user@firstregistrarsnigeria.com) are allowed to access E-Stock.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-gray-900">Simulation (QA / Testing)</h2>
                  <span className="text-xs rounded-full bg-gray-100 px-2 py-1 text-gray-600">Admin only</span>
                </div>
                {isLoadingSimulationUsers ? (
                  <p className="text-sm text-gray-500">Loading seeded admin accounts…</p>
                ) : simulationUsers.length > 0 ? (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <select
                      className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      value={selectedTestEmail}
                      onChange={(e) => setSelectedTestEmail(e.target.value)}
                    >
                      {simulationUsers.map((user) => (
                        <option key={user.id} value={user.email}>
                          {user.email}
                          {user.first_name ? ` (${user.first_name} ${user.last_name || ""})` : ""}
                        </option>
                      ))}
                    </select>
                    <Button
                      type="button"
                      variant="outline"
                      className="rounded-full border-gray-300 text-sm text-primary"
                      disabled={isSimulating || !selectedTestEmail}
                      onClick={handleSimulatedLogin}
                    >
                      {isSimulating ? "Signing in…" : "Simulate login"}
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-red-600">No simulation users available.</p>
                )}
                {selectErrorMessage && (
                  <p className="text-xs text-red-600">{selectErrorMessage}</p>
                )}
                {serverError && (
                  <p className="text-sm text-red-600">{serverError}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Marketing Content */}
        <div className="hidden lg:flex flex-1 items-center justify-start px-8 xl:px-16">
          <div className="max-w-md space-y-8">
            <div className="space-y-6">
              <h2 className="text-[40px] font-ubuntu font-[500] text-primaryDarkText leading-tight text-balance mb-11">
                Solution For The
                <br />
                Registrars Industry
              </h2>
              <p className="font-ubuntu text-primaryDarkText font-[500] text-nowrap text-xl sm:text-2xl lg:text-xl xl:text-2xl">
                {"Manage clients' shareholder data and many more"}
              </p>
            </div>

            <div className="space-y-3 flex flex-col gap-4">
              {[
                "Seamless Setup & Control",
                "Efficient Processes",
                "Powerful Enquiries",
                "Insightful Reporting",
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-2 h-2 text-white stroke-[3]" />
                  </div>
                  <span className="text-textBlack font-poppins font-[400] text-[18px]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
