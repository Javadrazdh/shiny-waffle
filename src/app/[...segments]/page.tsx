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
  const route = segments.join("/");

  if (route !== "fa") return <MolakSite route={route} />;

  return (
    <>
      <div className="contact-stamp contact-stamp-top" aria-label="اسدی 09122703669">
        <span className="contact-stamp-name">اسدی</span>{" "}
        <b className="contact-stamp-number" dir="ltr">09122703669</b>
      </div>
      <MolakSite route={route} />
      <div className="contact-stamp contact-stamp-bottom" aria-label="اسدی 09122703669">
        <span className="contact-stamp-name">اسدی</span>{" "}
        <b className="contact-stamp-number" dir="ltr">09122703669</b>
      </div>
    </>
  );
}
