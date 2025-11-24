"use client";

import { useEffect } from "react";
import ModuleCard from "@/components/module-card";
import { useBreadcrumbNavigation } from "../../hooks/useBreadcrumbNavigation";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { navigateWithBreadcrumb } = useBreadcrumbNavigation();
  const { user, roles, loading } = useAuthUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const formattedName = user
    ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() || user.email
    : "there";
  const roleLabel = roles.length ? roles.join(" • ") : "Welcome";

  const modules = [
    {
      title: "User Administration",
      description:
        "Manage and control user access, roles and permission  with ease.",
      icon: "/Vector.png",
      href: "/dashboard/user-admin",
    },
    {
      title: "Shareholder Management",
      description:
        "Manage holders, certificates, and shareholder updates. Handle consolidations, splits, dividends, correspondence, and reports",
      icon: "/Vector.png",
      href: "/dashboard/shareholder-management",
    },
    {
      title: "Enquiries",
      description:
        "Access holder enquiries, stock in issue, and register summaries. Track CSCS transactions, certificates, warrants, audit logs, and messages",
      icon: "/Vector.png",
      href: "/dashboard/enquiries",
    },
    {
      title: "Reports",
      description:
        "Generate management reports and perform detailed analyses. Manage GSM administration and handle subscriptions",
      icon: "/Vector.png",
      href: "/dashboard/reports",
    },
    {
      title: "Other Modules",
      description:
        "Verify certificates and manage dividend payments with reconciliation. Oversee accounts and streamline fund management",
      icon: "/Vector.png",
      href: "/dashboard/other-modules",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <main className="px-6 py-8">
        <div className="mb-4 mx-[28px]">
          <span className="text-[#C10B0B] text-sm font-medium">
            • {loading ? "Loading role..." : roleLabel} •
          </span>
        </div>

        <h1 className="text-4xl mx-[28px] font-ubuntu font-[500] text-primary mb-8">
          {`Good Morning, ${formattedName}`}
        </h1>

        <div className="flex justify-center mb-12">
          <div className="max-w-md">
            <div className="flex items-center justify-center h-12 px-4 text-center bg-white border-gray-200 text-[18px] rounded-full shadow-sm font-poppins text-primary">
              What do you want to work on ?
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-[54px] gap-x-[98px] mx-[28px] ">
          {modules.map((module, index) => (
            <ModuleCard
              key={module.title}
              title={module.title}
              description={module.description}
              onClick={() =>
                module.href &&
                navigateWithBreadcrumb(module.href, module.title.toUpperCase())
              }
              icon={
                <div className="w-6 h-6 ">
                  {/* <img
                    src={module.icon}
                    alt={module.title}
                    className="w-full h-full"
                  /> */}
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.75 0H17.25V10.5H6.75V0ZM0 13.5H10.5V24H0V13.5ZM24 13.5H13.5V24H24V13.5Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              }
              className={!module.href ? "opacity-50 cursor-not-allowed" : ""}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
