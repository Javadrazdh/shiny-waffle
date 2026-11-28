import MolakSite from "@/components/MolakSite";

const routes = [
  "fa",
  "opportunities",
  "membership",
  "feedback",
  "submit/sale",
  "submit/buy",
  "submit/buy_exchange",
  "submit/development_partnership",
  "submit/exchange",
  "submit/investment",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((route) => ({ segments: route.split("/") }));
}

export default async function StaticRoutePage({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  return <MolakSite route={segments.join("/")} />;
}
