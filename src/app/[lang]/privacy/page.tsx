import { LegalPageView, legalMetadata } from "@/components/content/legal-page";

export const generateMetadata = ({ params }: PageProps<"/[lang]/privacy">) => legalMetadata(params, "privacy", "/privacy/");

export default function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  return <LegalPageView params={params} name="privacy" />;
}
