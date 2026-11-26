import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { campaignConfig, type PortfolioProject } from '../config/campaignConfig';
import { MediaImage } from './MediaImage';
import { WhatsAppButton } from './WhatsAppButton';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  reducedMotion: boolean;
}

const ProjectShowcaseItem: React.FC<ProjectCardProps> = ({
  project,
  index,
  reducedMotion,
}) => {
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: reducedMotion ? 0 : (index % 2) * 0.1,
        ease: EASE_OUT_EXPO,
      }}
      className="group flex flex-col"
    >
      {/* Moldura arquitetônica de navegador */}
      <div className="relative rounded-lg overflow-hidden bg-[#16161A] border border-[#C6A477]/20 transition-[border-color,transform,box-shadow] duration-300 ease-out group-hover:border-[#E5C99F]/45 group-hover:-translate-y-1 group-hover:shadow-[0_24px_56px_rgba(0,0,0,0.52)]">
        {/* Barra minimalista do navegador */}
        <div className="h-8 px-3.5 bg-[#18181D] border-b border-white/[0.06] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#383840] transition-colors duration-200 group-hover:bg-[#C6A477]/60" />
            <span className="w-2 h-2 rounded-full bg-[#383840]" />
            <span className="w-2 h-2 rounded-full bg-[#383840]" />
          </div>
          <span className="text-[11px] text-[#9A9389] truncate">
            {project.mockup.domainLabel}
          </span>
          <span className="w-7 shrink-0" aria-hidden="true" />
        </div>

        {/* Cena visual do projeto */}
        <div className="relative overflow-hidden">
          <MediaImage
            src={project.imageSrc}
            alt={project.imageAlt}
            aspectClass="aspect-[16/10]"
            loading="lazy"
            fallbackTitle={project.segment}
            fallbackSubtitle={project.isDemo ? 'Projeto demonstrativo' : project.title}
            className="group-hover:[&_img]:scale-[1.04]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101012]/90 via-[#101012]/25 to-[#101012]/25 pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] text-[#F6F1E8]/90"
          >
            <span className="font-display font-semibold tracking-wide">
              {project.mockup.brandName}
            </span>
            <span className="text-[10px] text-[#F0DCC0]/90">
              {project.mockup.secondaryInfo}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4"
          >
            <p className="font-display text-sm sm:text-base font-semibold text-[#F6F1E8] leading-snug max-w-[28ch]">
              {project.mockup.heroTagline}
            </p>
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded bg-[#F6F1E8] text-[#101012] text-[10px] font-semibold whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
              {project.mockup.primaryActionLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Metadados editoriais e botão Ver projeto */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#F6F1E8] tracking-[-0.015em] transition-colors duration-200 group-hover:text-[#F0DCC0]">
              {project.segment}
            </h3>
            {project.isDemo && (
              <span className="text-xs font-medium text-[#C6A477]">
                · Projeto demonstrativo
              </span>
            )}
          </div>

          <p className="mt-1.5 text-[15px] leading-[1.6] text-[#C8C2B8] max-w-[44ch]">
            {project.description}
          </p>
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver projeto de ${project.segment} em nova aba`}
            className="group/link inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-md border border-[#C6A477]/35 text-sm font-medium text-[#F6F1E8] hover:border-[#F0DCC0] hover:text-[#F0DCC0] hover:bg-[#C6A477]/8 transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <span>Ver projeto</span>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </motion.article>
  );
};

export const PortfolioSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { portfolio, contact } = campaignConfig;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projetos"
        className="relative py-20 sm:py-28 lg:py-32"
      >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Cabeçalho da seção com entrada suave */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="max-w-[680px]"
        >
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#D7B98E] mb-3">
            Portfólio
          </p>
          <h2 className="font-display font-semibold text-[#F6F1E8] text-[clamp(1.75rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.02em]">
            {portfolio.heading}
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-[1.65] text-[#C8C2B8]">
            {portfolio.subtitle}
          </p>
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="mt-7 w-28 hairline-gold-left origin-left"
          />
        </motion.div>

        {/* Grade editorial de 2 colunas */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-14 lg:gap-y-16">
          {portfolio.projects.map((project, index) => (
            <ProjectShowcaseItem
              key={project.id}
              project={project}
              index={index}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* CTA verde repetido após o portfólio */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-14 sm:mt-20 pt-10 border-t border-[#C6A477]/18 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <p className="text-base sm:text-[17px] text-[#D0C9BE] max-w-[46ch] leading-relaxed">
            Quer um site pensado para o segmento da sua empresa? Converse com{' '}
            <span className="text-[#F6F1E8] font-medium">{contact.personName}</span> pelo WhatsApp.
          </p>
          <WhatsAppButton fullWidthOnMobile />
        </motion.div>
      </div>

      {/* Divisor dourado afunilado */}
      <div
        aria-hidden="true"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 absolute inset-x-0 bottom-0"
      >
        <div className="hairline-gold-tapered opacity-60" />
      </div>
      </section>
    </MotionConfig>
  );
};
