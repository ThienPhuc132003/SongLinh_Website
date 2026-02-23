import { Link } from "react-router";
import { SEO } from "@/components/ui/seo";
import { SOLUTIONS_DATA } from "@/lib/constants";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function Solutions() {
  return (
    <>
      <SEO title="Giai phap" description="Cac giai phap cong nghe tu SLTECH." url="/giai-phap" />
      <section className="section-padding">
        <div className="container-custom">
          <h1 className="text-primary mb-8 text-center text-3xl font-bold">Giai phap</h1>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_DATA.map((s) => (
              <Link key={s.slug} to={"/giai-phap/" + s.slug}>
                <Card className="hover:border-primary/30 h-full transition-all hover:shadow-md">
                  <CardHeader><CardTitle className="text-lg">{s.title}</CardTitle></CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
