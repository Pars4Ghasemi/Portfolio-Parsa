import { LegalPageView, legalMetadata } from "@/components/content/legal-page";

export const generateMetadata = ({ params }: PageProps<"/[lang]/imprint">) => legalMetadata(params, "imprint", "/imprint/");

export default function ImprintPage({ params }: PageProps<"/[lang]/imprint">) {
  return <LegalPageView params={params} name="imprint" />;
}
