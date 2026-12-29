import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-10 text-muted">
      <Container className="flex flex-wrap justify-between gap-x-10 gap-y-2">
        <p>{site.jobTitle}</p>
        <p>Surat, India</p>
      </Container>
      <p lang="ja" className="mt-10 text-center font-japanese text-xl text-vermilion sm:text-2xl">
        {site.japaneseName}
      </p>
      <p className="mt-1 pb-[0.12em] text-center font-display text-[15.2vw] leading-[1.05] tracking-[-0.03em] whitespace-nowrap text-paper">
        {site.name}
      </p>
    </footer>
  );
}
