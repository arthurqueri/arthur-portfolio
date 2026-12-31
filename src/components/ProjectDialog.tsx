import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type Project = { title: string; description: string; tags: string[] };

const details: Record<string, { slug: string; en: string; pt: string }> = {
  "Payment Ledger API": { slug: "ledger",
    en: "Java 21 and Spring Boot serve the API. PostgreSQL stores append-only entries, versioned with Flyway. Pessimistic locking and idempotency prevent double payments, covered by integration tests with JUnit. Docker runs the environment.",
    pt: "Java 21 e Spring Boot servem a API. O PostgreSQL guarda lançamentos append-only, versionados com Flyway. Lock pessimista e idempotência evitam pagamento duplo, com testes de integração em JUnit. O Docker roda o ambiente." },
  "PIX Checkout App": { slug: "pix",
    en: "Angular (standalone components and signals) on the front end, Java 21 and Spring Boot on the back end, PostgreSQL for data. The BR Code/EMV payload is built by hand and the simulated webhook is idempotent.",
    pt: "Angular (componentes standalone e signals) no front, Java 21 e Spring Boot no back, PostgreSQL nos dados. O payload BR Code/EMV é montado à mão e o webhook simulado é idempotente." },
  "SIGAMA Vision": { slug: "sigama",
    en: "React, TypeScript and Tailwind build the interface, Recharts draws the dashboards and the Claude API processes documents.",
    pt: "React, TypeScript e Tailwind montam a interface, o Recharts desenha os dashboards e a API do Claude processa os documentos." },
  "DistroWiki": { slug: "distrowiki",
    en: "React and TypeScript on the front end, FastAPI on the back end, Google Sheets API as a data source and Groq to feed the content.",
    pt: "React e TypeScript no front, FastAPI no back, Google Sheets API como fonte de dados e Groq para alimentar o conteúdo." },
  Missive: { slug: "missive",
    en: "A language design: Smalltalk syntax, Kotlin-style null safety and JavaScript as the compilation target. The page is plain HTML and CSS. There is no compiler yet.",
    pt: "Design de linguagem: sintaxe Smalltalk, null safety como no Kotlin e JavaScript como alvo de compilação. A página é HTML e CSS puros. Ainda não há compilador." },
};

// Prints: public/shots/<slug>/1.png, 2.png, 3.png. Missing files are hidden.
const Shots = ({ slug, title }: { slug: string; title: string }) => {
  const [missing, setMissing] = useState<number[]>([]);
  return (
    <div className="space-y-3">
      {[1, 2, 3].filter((n) => !missing.includes(n)).map((n) => (
        <img key={n} src={`/shots/${slug}/${n}.png`} alt={`${title} ${n}`} className="w-full border border-gruvbox-bg3"
          onError={() => setMissing((m) => [...m, n])} />
      ))}
    </div>
  );
};

const ProjectDialog = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const { i18n } = useTranslation();
  const info = project && details[project.title];
  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      {project && info && (
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-gruvbox-bg1 border-gruvbox-bg3 text-gruvbox-fg font-mono">
          <DialogTitle className="font-pixel text-sm text-gruvbox-orange">{project.title}</DialogTitle>
          <DialogDescription className="text-xs text-gruvbox-fg4">{project.description}</DialogDescription>
          <h4 className="text-sm">Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => <span key={tag} className="tui-tag text-[10px]">{tag}</span>)}
          </div>
          <p className="text-xs leading-relaxed">{i18n.language.startsWith("pt") ? info.pt : info.en}</p>
          <Shots key={info.slug} slug={info.slug} title={project.title} />
        </DialogContent>
      )}
    </Dialog>
  );
};

export default ProjectDialog;
