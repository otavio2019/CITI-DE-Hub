import Link from "next/link";
import { FiArrowDownRight, FiArrowUpRight, FiCheck, FiClock, FiFileText, FiUsers } from "react-icons/fi";
import { PageSection, PageShell } from "@/components/layout/PageShell";
import type { programDetails } from "@/lib/hub-content";

type Project = typeof programDetails["pre-aceleracao-startups"];

export default function PreAccelerationLanding({ project }: { project: Project }) {
  return (
    <PageShell
      eyebrow="Projeto piloto · CiTI-DE + Farol Digital"
      title={<>Prepare sua startup para o <em>próximo estágio.</em></>}
      lead={project.summary}
      backHref="/"
      backLabel="Voltar para CiTI-DE"
      primaryAction={{ label: "Quero participar", href: "/programas/pre-aceleracao-startups/inscricao" }}
      secondaryAction={{ label: "Acompanhar inscrição", href: "/programas/pre-aceleracao-startups/acompanhar" }}
    >
      <PageSection index="01" eyebrow="O projeto" title="Da ideia ao próximo estágio.">
        <div className="page-grid">
          <p className="page-copy preaccel-big-copy">Uma jornada prática para transformar diagnóstico em decisão, decisão em desenvolvimento e desenvolvimento em conexão.</p>
          <div className="preaccel-copy-stack">
            <p>O projeto apoia startups em estágio inicial, empreendedores, projetos acadêmicos e equipes com soluções inovadoras.</p>
            <p>Durante o ciclo, cada participante trabalha seu problema, solução, cliente, modelo de negócio, produto ou MVP e estratégia de mercado.</p>
          </div>
        </div>
        <div className="preaccel-fact-grid">
          <div><FiUsers aria-hidden="true" /><strong>Até 10</strong><span>participantes selecionados</span></div>
          <div><FiClock aria-hidden="true" /><strong>8 semanas</strong><span>de jornada prática</span></div>
          <div><FiFileText aria-hidden="true" /><strong>1 Pitch Day</strong><span>para conexões e continuidade</span></div>
        </div>
      </PageSection>

      <PageSection index="02" eyebrow="A jornada" title="Quatro etapas para ganhar clareza e tração." variant="alt">
        <div className="preaccel-stage-grid">
          {[
            ["01", "Seleção e diagnóstico", "Mapeamento de problema, solução, cliente, modelo de negócio, produto, mercado e desafios."],
            ["02", "Mentorias", "Orientação direcionada em negócios, produto, mercado e vendas, gestão, tecnologia e captação."],
            ["03", "Desenvolvimento do negócio", "Encontros práticos para trabalhar proposta de valor, modelo, cliente, MVP e estratégia comercial."],
            ["04", "Pitch final e conexões", "Preparação e apresentação dos negócios para empresas, ICTs, investidores e parceiros."],
          ].map(([number, title, text]) => (
            <article key={number} className="preaccel-stage-card">
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <FiArrowDownRight aria-hidden="true" />
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection index="03" eyebrow="Cronograma" title="Um ciclo com começo, meio e Demo Day.">
        <ol className="preaccel-timeline">
          {project.timeline.map((item) => (
            <li key={item.period}>
              <strong>{item.period}</strong>
              <span>{item.activity}</span>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection index="04" eyebrow="Ao final" title="O que cada participante leva consigo." variant="dark">
        <p className="page-copy">A proposta é sair da jornada com mais maturidade, uma solução mais clara e próximos passos definidos.</p>
        <ul className="check-list">
          {project.goals.map((goal) => (
            <li key={goal}>
              <FiCheck aria-hidden="true" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection index="05" eyebrow="Próximo passo" title="Tem uma solução para colocar em movimento?" variant="alt">
        <div className="page-actions">
          <Link className="page-action" href="/programas/pre-aceleracao-startups/inscricao">
            Iniciar inscrição <FiArrowUpRight aria-hidden="true" />
          </Link>
          <a className="page-action-ghost" href="mailto:citi-de@patos.pb.gov.br?subject=Projeto%20Piloto%20de%20Pr%C3%A9-acelera%C3%A7%C3%A3o">
            Falar com a CiTI-DE <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </PageSection>
    </PageShell>
  );
}
