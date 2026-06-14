import React from 'react';
import { projects } from '../data/projects';
import {
   AppButton,
   DetailSection,
   FlowCard,
   MetaItem,
   SurfaceCard,
   detailBaseCardClass,
   detailGridThreeClass,
   detailGridTwoClass,
   detailLabelClass,
   leadTextClass,
   sectionKickerClass,
   shellClass,
} from './portfolio-ui';
import {
   FlowDiagram,
   HeroVisual,
   IADiagram,
   ProjectImageGallery,
   ScreenDiagram,
   ScreenSkeleton,
} from './project-detail-visuals';

function DetailTextCard({ title, description, label, indexLabel, showHeading = true, className = '' }) {
   return (
      <article className={`${detailBaseCardClass} ${className}`.trim()}>
         {indexLabel ? (
            <span className="mb-3 block text-[14px] font-extrabold uppercase tracking-[0.14em] text-emerald-900">
               {indexLabel}
            </span>
         ) : null}
         {label ? <span className={detailLabelClass}>{label}</span> : null}
         {showHeading ? (
            <h3 className="text-[20px] font-bold leading-[1.3] tracking-[-0.03em] text-slate-950">{title}</h3>
         ) : null}
         <p className="mt-3 text-[16px] leading-[1.85] text-slate-700">{description}</p>
      </article>
   );
}

export function ProjectDetail({ project, onBackToWork, onOpenProject }) {
   const keyOutcomeGridClass =
      project.keyOutcomes.length === 3 ? 'mt-4 grid w-full gap-3 md:grid-cols-3' : 'mt-4 grid w-full gap-3 md:grid-cols-2 xl:grid-cols-4';
   const currentIndex = projects.findIndex(item => item.slug === project.slug);
   const previous = currentIndex > 0 ? projects[currentIndex - 1] : null;
   const next = currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

   return (
      <main className={shellClass}>
         <div className="mx-auto w-full max-w-[1720px] pb-12 pt-12 md:pb-14 md:pt-14">
            <SurfaceCard as="section" className="rounded-[24px] p-6 md:p-8 xl:p-10">
               <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1.22fr)_minmax(340px,0.78fr)] xl:gap-8">
                  <div>
                     <div className={sectionKickerClass}>프로젝트</div>
                     <h1 className="mt-3 text-[2rem] font-extrabold leading-[1.12] tracking-[-0.04em] text-slate-950 md:text-[2.5rem] xl:text-[2.75rem] 2xl:text-[3rem]">
                        {project.detailTitle}
                     </h1>
                     {!['minie', 'myway'].includes(project.slug) ? (
                        <p className="mt-2 text-[14px] font-medium leading-[1.6] text-slate-500 md:text-[16px]">
                           {project.company}
                        </p>
                     ) : null}
                     <p className="mt-5 max-w-[84ch] text-[16px] leading-[1.9] text-slate-700">
                        {project.heroDescription}
                     </p>
                     {project.notice ? (
                        <div className="mt-5 inline-flex rounded-[16px] border border-amber-200 bg-amber-50 px-4 py-3 text-[14px] leading-[1.7] text-amber-900">
                           {project.notice}
                        </div>
                     ) : null}
                  </div>
                  {project.heroVisual ? (
                     <div className="min-w-0">
                        <HeroVisual type={project.heroVisual} project={project} />
                     </div>
                  ) : null}
               </div>
               <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  <MetaItem label="기간" value={project.period} />
                  <MetaItem label="역할" value={project.role} />
                  <MetaItem label="도메인" value={project.domain} />
                  <MetaItem label="팀 구성" value={project.team} />
               </div>
               <div className="theme-block mt-6 rounded-[20px] border border-slate-200 p-5 md:p-6">
                  <div className={sectionKickerClass}>핵심 성과</div>
                  <div className={keyOutcomeGridClass}>
                     {project.keyOutcomes.map(item => (
                        <article
                           className="theme-block flex h-full w-full flex-col rounded-[16px] border border-slate-200 p-4"
                           key={`${project.slug}-${item.value}-${item.label}`}
                        >
                           <div className="flex w-full flex-1 flex-col">
                              <strong className="block w-full text-[2rem] font-extrabold leading-none tracking-[-0.05em] text-slate-950">
                                 {item.value}
                              </strong>
                              <p className="mt-3 w-full text-[16px] leading-[1.8] text-slate-700">{item.desc}</p>
                           </div>
                        </article>
                     ))}
                  </div>
               </div>
            </SurfaceCard>

            <DetailSection title="프로젝트 요약" className="mt-8">
               <p className={leadTextClass}>{project.summary}</p>
               <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  <MetaItem label="역할" value={project.role} />
                  <MetaItem label="기간" value={project.period} />
                  <MetaItem label="도구" value={project.tools} />
                  <MetaItem label="도메인" value={project.domain} />
               </div>
            </DetailSection>

            <DetailSection title="문제 정의">
               <p className={leadTextClass}>{project.problemLead}</p>
               <div className={`mt-5 ${detailGridThreeClass}`}>
                  {project.problems.map(item => (
                     <DetailTextCard key={`${project.slug}-${item.title}`} title={item.title} description={item.desc} />
                  ))}
               </div>
            </DetailSection>

            <DetailSection title="해결 방향">
               <div className={detailGridThreeClass}>
                  {project.solutions.map((item, index) => (
                     <DetailTextCard
                        key={`${project.slug}-${item.title}`}
                        title={item.title}
                        description={item.desc}
                        indexLabel={String(index + 1).padStart(2, '0')}
                     />
                  ))}
               </div>
            </DetailSection>

            <DetailSection title="정보 구조">
               <p className={leadTextClass}>{project.iaLead}</p>
               <div className="mt-5">
                  {project.iaImages?.length ? (
                     <ProjectImageGallery images={project.iaImages} groupLayout={project.iaGroupLayout} />
                  ) : project.iaDiagram ? (
                     <IADiagram type={project.iaDiagram} />
                  ) : (
                     <div className={detailGridThreeClass}>
                        {project.iaColumns.map(column => (
                           <article className={detailBaseCardClass} key={`${project.slug}-${column.label}`}>
                              <span className={detailLabelClass}>{column.label}</span>
                              <h3 className="text-[20px] font-bold leading-[1.3] tracking-[-0.03em] text-slate-950">
                                 {column.node}
                              </h3>
                              <ul className="mt-4 grid gap-2.5 text-[16px] leading-[1.8] text-slate-700">
                                 {column.items.map(item => (
                                    <li
                                       className="relative pl-4 before:absolute before:left-0 before:top-[0.72em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-emerald-500"
                                       key={item}
                                    >
                                       {item}
                                    </li>
                                 ))}
                              </ul>
                           </article>
                        ))}
                     </div>
                  )}
               </div>
            </DetailSection>

            <DetailSection title="사용자 흐름">
               <p className={leadTextClass}>{project.flowLead}</p>
               <div className="mt-5">
                  {project.flowImages?.length ? (
                     <ProjectImageGallery images={project.flowImages} groupLayout={project.flowGroupLayout} />
                  ) : project.flowDiagram ? (
                     <FlowDiagram type={project.flowDiagram} />
                  ) : (
                     <div className={detailGridTwoClass}>
                        <FlowCard label="개선 전" steps={project.flowBefore} />
                        <FlowCard label="개선 후" steps={project.flowAfter} />
                     </div>
                  )}
               </div>
            </DetailSection>

            <DetailSection title="화면 구조">
               <p className={leadTextClass}>{project.screenLead}</p>
               <div className="mt-5">
                  {project.screenImages?.length ? (
                     <ProjectImageGallery images={project.screenImages} groupLayout={project.screenGroupLayout} />
                  ) : project.screenDiagram ? (
                     <ScreenDiagram type={project.screenDiagram} />
                  ) : (
                     <div className={detailGridTwoClass}>
                        {project.screens.map((screen, index) => (
                           <article
                              className={`${detailBaseCardClass} overflow-hidden`}
                              key={`${project.slug}-${screen.layout}-${index}`}
                           >
                              <ScreenSkeleton variant={screen.layout} />
                              <p className="mt-4 text-[16px] leading-[1.75] text-slate-600">{screen.caption}</p>
                           </article>
                        ))}
                     </div>
                  )}
               </div>
            </DetailSection>

            {project.policyImages?.length && project.policyPrinciples?.length ? (
               <DetailSection title="정책 설계">
                  {project.policyLead ? <p className={leadTextClass}>{project.policyLead}</p> : null}
                  <div className="mt-5 grid gap-5 xl:grid-cols-2">
                     <div className="min-w-0">
                        <ProjectImageGallery
                           images={project.policyImages}
                           groupLayout={project.policyGroupLayout}
                           singleImageMode="full"
                        />
                     </div>
                     <div className="grid gap-5 md:grid-cols-2">
                        {project.policyPrinciples.map(item => (
                           <DetailTextCard
                              key={`${project.slug}-${item.principle}`}
                              title={item.principle}
                              label={item.principle}
                              description={item.application}
                              showHeading={false}
                           />
                        ))}
                     </div>
                  </div>
               </DetailSection>
            ) : project.policyLead && project.policyImages?.length ? (
               <DetailSection title="정책 설계">
                  <p className={leadTextClass}>{project.policyLead}</p>
                  <div className="mt-5">
                     <ProjectImageGallery
                        images={project.policyImages}
                        groupLayout={project.policyGroupLayout}
                        singleImageMode="full"
                     />
                  </div>
               </DetailSection>
            ) : project.policyPrinciples?.length ? (
               <DetailSection title="정책 기준">
                  {project.policyLead ? <p className={leadTextClass}>{project.policyLead}</p> : null}
                  <div className={detailGridTwoClass}>
                     {project.policyPrinciples.map(item => (
                        <DetailTextCard
                           key={`${project.slug}-${item.principle}`}
                           title={item.principle}
                           label={item.principle}
                           description={item.application}
                           showHeading={false}
                        />
                     ))}
                  </div>
               </DetailSection>
            ) : null}

            <DetailSection title="성과">
               <div className={detailGridTwoClass}>
                  {project.outcomes.map(item => (
                     <article className={detailBaseCardClass} key={`${project.slug}-${item.value}-${item.title}`}>
                        <span className="mb-3 block text-[28px] font-extrabold leading-none tracking-[-0.05em] text-slate-950 md:text-[32px]">
                           {item.value}
                        </span>
                        <h3 className="text-[20px] font-bold leading-[1.3] tracking-[-0.03em] text-slate-950">
                           {item.title}
                        </h3>
                        <p className="mt-3 text-[16px] leading-[1.85] text-slate-700">{item.desc}</p>
                     </article>
                  ))}
               </div>
               <p className="theme-block mt-5 rounded-[16px] border border-slate-200 px-4 py-3 text-[16px] leading-[1.8] text-slate-700">
                  {project.outcomeNote}
               </p>
            </DetailSection>

            <DetailSection title="회고">
               <ul className="grid gap-3">
                  {project.reflection.map(item => (
                     <li
                        className={`${detailBaseCardClass} flex items-start gap-4 text-[16px] leading-[1.9] text-slate-700`}
                        key={item}
                     >
                        <span
                           aria-hidden="true"
                           className="mt-[0.82em] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                        />
                        <span className="min-w-0 flex-1">{item}</span>
                     </li>
                  ))}
               </ul>
            </DetailSection>

            <nav className="mt-8 grid gap-10 md:grid-cols-3" aria-label="프로젝트 이동">
               {previous ? (
                  <AppButton className="w-full" onClick={() => onOpenProject(previous.slug)}>
                     <span aria-hidden="true">←</span>
                     <span>{previous.company}</span>
                  </AppButton>
               ) : (
                  <div aria-hidden="true" className="hidden w-full md:block" />
               )}
               <AppButton className="w-full" onClick={onBackToWork}>
                  <span>프로젝트 목록으로 이동</span>
                  <span aria-hidden="true">↑</span>
               </AppButton>
               {next ? (
                  <AppButton className="w-full" onClick={() => onOpenProject(next.slug)}>
                     <span>{next.company}</span>
                     <span aria-hidden="true">→</span>
                  </AppButton>
               ) : (
                  <div aria-hidden="true" className="hidden w-full md:block" />
               )}
            </nav>
         </div>
      </main>
   );
}
