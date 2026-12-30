import { Award, ChevronDown, ChevronRight, ExternalLink, Coffee, Leaf, FlaskConical, Brain, MessageSquareCode, Bot, Database, GitBranch, Cpu, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface Certificate {
  name: string;
  file: string;
}

interface CertCategory {
  categoryKey: string;
  color: string;
  icon: LucideIcon;
  certs: Certificate[];
}

const certData: CertCategory[] = [
  {
    categoryKey: "certs.cat_java",
    color: "text-gruvbox-red",
    icon: Coffee,
    certs: [
      { name: "Java e a Arte da Abstração com Classes e Encapsulamento", file: "Certificado - Java e a Arte da Abstração com Classes e Encapsulamento.pdf" },
      { name: "Programação Orientada a Objetos Com Java", file: "Certificado - Programação Orientada a Objetos Com Java.pdf" },
      { name: "Herança e Polimorfismo em Java", file: "Certificado - Herança e Polimorfismo em Java.pdf" },
      { name: "Dominando Interfaces e Lambda em Java", file: "Certificado - Dominando Interfaces e Lambda em Java.pdf" },
      { name: "Imersão Prática com Collections e Outras Classes Úteis", file: "Certificado - Imersão Prática com Collections e Outras Classes Úteis do Java.pdf" },
      { name: "Debugging e Tratamento de Exceções em Java", file: "Certificado - Debugging e o Tratamento de Exceções em Java.pdf" },
      { name: "Persistência de Dados com Java", file: "Certificado - Persistência de Dados com Java.pdf" },
      { name: "Boas Práticas de Desenvolvimento Java", file: "Certificado - Boas Práticas de Desenvolvimento de Aplicações Java.pdf" },
    ],
  },
  {
    categoryKey: "certs.cat_spring",
    color: "text-gruvbox-green",
    icon: Leaf,
    certs: [
      { name: "Ecossistema Spring para Desenvolvimento de APIs", file: "Certificado - Ecossistema Spring para Desenvolvimento de APIs.pdf" },
      { name: "API REST Documentada com Spring Web e Swagger", file: "Certificado - Criando uma API REST Documentada com Spring Web e Swagger.pdf" },
      { name: "Segurança a uma API REST com Spring Security", file: "Certificado - Adicionando Segurança a uma API REST com Spring Security.pdf" },
      { name: "API Inteligente com Reconhecimento de Fala e Spring Boot", file: "Certificado - Desenvolvendo sua API Inteligente com Reconhecimento de Fala e Spring Boot.pdf" },
      { name: "Globant — Java & Spring Boot AI Developer", file: "Certificado - Globant - Java & Spring Boot AI Developer.pdf" },
    ],
  },
  {
    categoryKey: "certs.cat_test",
    color: "text-gruvbox-aqua",
    icon: FlaskConical,
    certs: [
      { name: "Testes Unitários Com JUnit", file: "Certificado - Testes Unitários Com JUnit.pdf" },
      { name: "Testes Unitários em Java com JUnit", file: "Certificado - Testes Unitários em Java com JUnit.pdf" },
    ],
  }

];

const totalCerts = "60+";

const Certificates = () => {
  const { t } = useTranslation();
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set([0]));

  const toggleCategory = (index: number) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) newSet.delete(index);
      else newSet.add(index);
      return newSet;
    });
  };

  const expandAll = () => {
    setExpandedCategories(new Set(certData.map((_, i) => i)));
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
  };

  return (
    <section id="certificates" className="py-20 bg-gruvbox-bg1 relative overflow-hidden">
      <div className="section-ambient-glow" />
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="font-pixel text-xl sm:text-2xl text-gruvbox-orange tracking-wider uppercase">
            <span className="text-gruvbox-gray mr-3">04.</span>
            {t("nav.certificates", "Certificates")}
          </h2>
          <div className="flex-1 h-[1px] bg-gruvbox-bg3" />
        </div>

        <div className="flex items-center justify-between mb-8 w-full">
          <p className="text-gruvbox-fg4 text-sm">
            <span className="text-gruvbox-gray"># </span>
            {totalCerts} {t("certs.subtitle1")} {certData.length} {t("certs.subtitle2")}
          </p>
          <div className="flex gap-2">
            <button
              onClick={expandAll}
              className="text-[10px] text-gruvbox-fg4 hover:text-gruvbox-orange border border-gruvbox-bg3 px-2 py-1 transition-colors"
            >
              expand-all
            </button>
            <button
              onClick={collapseAll}
              className="text-[10px] text-gruvbox-fg4 hover:text-gruvbox-orange border border-gruvbox-bg3 px-2 py-1 transition-colors"
            >
              collapse-all
            </button>
          </div>
        </div>

        <div className="w-full space-y-2">
          {certData.map((category, catIdx) => {
            const isExpanded = expandedCategories.has(catIdx);
            return (
              <div key={catIdx} className="border border-gruvbox-bg3 bg-gruvbox-bg transition-all duration-200">
                {/* Category header — clickable */}
                <button
                  onClick={() => toggleCategory(catIdx)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gruvbox-bg2 transition-colors text-left"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-gruvbox-orange flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-gruvbox-fg4 flex-shrink-0" />
                  )}
                  <category.icon className={`w-4 h-4 ${category.color} flex-shrink-0`} />
                  <span className={`text-sm font-bold ${category.color}`}>
                    {t(category.categoryKey)}/
                  </span>
                  <span className="text-gruvbox-bg4 text-[10px] ml-auto flex-shrink-0">
                    {category.certs.length} {t("certs.certs_label")}
                  </span>
                </button>

                {/* Certificates list */}
                {isExpanded && (
                  <div className="border-t border-gruvbox-bg3 px-4 py-2 space-y-0.5 animate-fade-in-fast">
                    {category.certs.map((cert, certIdx) => (
                      <a
                        key={certIdx}
                        href={`/certificados/${encodeURIComponent(cert.file)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-2 py-1.5 text-xs hover:bg-gruvbox-bg2 transition-colors group"
                      >
                        <Award className="w-3 h-3 text-gruvbox-bg4 group-hover:text-gruvbox-orange transition-colors flex-shrink-0" />
                        <span className="text-gruvbox-fg group-hover:text-gruvbox-fg truncate">
                          {cert.name}
                        </span>
                        <ExternalLink className="w-3 h-3 text-gruvbox-bg4 opacity-0 group-hover:opacity-100 transition-opacity ml-auto flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Total counter */}
        <div className="max-w-4xl mx-auto mt-4 px-4">
          <p className="text-[10px] text-gruvbox-bg4">
            $ find ./certificados -name "*.pdf" | wc -l → <span className="text-gruvbox-green">{totalCerts}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
