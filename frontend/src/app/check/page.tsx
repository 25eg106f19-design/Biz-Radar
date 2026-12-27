import type { Metadata } from "next";
import { Suspense } from "react";
import { Gate } from "@/components/account/gate";
import { Workspace } from "@/components/check/workspace";
import { Page } from "@/components/shared/page";

export const metadata: Metadata = {
  title: "Check a location",
  description: "Pick a business and a place, see what is mapped around it, and test the money before you sign the lease.",
};

export default function CheckPage() {
  return (
    <Page className="pt-(--bar) outline-none">
      <Suspense fallback={<div className="min-h-svh" />}>
        <Gate>
          <Workspace />
        </Gate>
      </Suspense>
    </Page>
  );
}
