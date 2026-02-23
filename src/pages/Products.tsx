import { SEO } from "@/components/ui/seo";

export default function Products() {
  return (
    <>
      <SEO title="San pham" url="/san-pham" />
      <section className="section-padding">
        <div className="container-custom">
          <h1 className="text-primary mb-8 text-center text-3xl font-bold">San pham</h1>
          <p className="text-muted-foreground text-center">Noi dung se duoc hoan thien.</p>
        </div>
      </section>
    </>
  );
}
