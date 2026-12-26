import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import WorkIndex from "@/components/WorkIndex";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Work",
  description: profile.workLead,
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        title="Work"
        lead={profile.workLead}
      />
      <WorkIndex />
    </>
  );
}
