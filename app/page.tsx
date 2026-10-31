import { Button } from "@/components/ui/button";
import { Footer } from "@/components/ui/footer";
import { Hero } from "@/components/ui/hero";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { hubUrl, site } from "@/lib/site";

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex-1">
        <Hero
          kicker="// página"
          title={site.nome}
          description={site.descricao}
          actions={
            <Button asChild variant="secondary">
              <a href={hubUrl}>Ver todas as páginas</a>
            </Button>
          }
        />
      </main>
      <Footer copyright={`© ${new Date().getFullYear()} Márcio Wendel`}>
        <ThemeToggle className="w-fit" />
      </Footer>
    </div>
  );
}
