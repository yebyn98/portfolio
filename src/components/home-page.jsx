import React from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';
import { aboutStrengths, experience, projects } from '../data/projects';
import {
   AppButton,
   SectionHeading,
   SurfaceCard,
   bodyTextClass,
   kickerClass,
   sectionSpacingClass,
   shellClass,
} from './portfolio-ui';

const heroMetrics = [
   ['200+', '레이블 일원화'],
   ['83%', '핵심 정보 접근 효율 개선'],
   ['30%', '공통 구조 설계 공수 절감'],
   ['70%', '운영/대응 흐름 효율 개선'],
];

const profileKeywords = ['정보 구조 설계', '정책 기준 정리', '협업 조율'];

const educationItems = [
   {
      period: '2025.10 - 2026.04',
      title: 'KT cloud Tech up 프론트엔드 부트캠프',
      description: '프론트엔드 실무 과정 수료',
   },
   {
      period: '2017.02 - 2022.02',
      title: '한국기술교육대학교',
      description: '디자인공학과 졸업',
   },
   {
      period: '2019.07 - 2020.02',
      title: 'ILAC 캐나다 어학연수',
      description: '영어 커뮤니케이션 역량 강화를 위한 어학연수',
   },
   {
      period: '2020.07 - 2020.08',
      title: '2020 충청지역 IoT Summer School',
      description: '융합형 기술 교육 프로그램 참여',
   },
];

const certificateItems = [
   { period: '2024.12', title: '정보처리기사' },
   { period: '2022.09', title: '시각디자인산업기사' },
   { period: '2023.07', title: '웹디자인기능사' },
];

function HeroMetric({ value, label }) {
   return (
      <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 backdrop-blur-sm sm:min-w-[calc(50%-6px)] sm:flex-1 xl:min-w-0">
         <strong className="theme-hero-title block text-[30px] font-extrabold leading-none tracking-[-0.06em] text-white">
            {value}
         </strong>
         <span className="theme-hero-body mt-2 block text-[14px] leading-[1.6] text-white/78">{label}</span>
      </div>
   );
}

function ProfileKeyword({ children }) {
   return (
      <span className="inline-flex min-h-8 items-center rounded-full border border-white/10 bg-white/6 px-3 text-[14px] font-semibold text-white/80">
         {children}
      </span>
   );
}

function ContactLink({ icon: Icon, label, href, children }) {
   return (
      <div className="flex flex-col gap-1">
         <span className="theme-hero-muted inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.14em] text-white/40">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {label}
         </span>
         <a
            className="theme-hero-body inline-flex w-fit items-center gap-2 text-[16px] font-medium underline decoration-current underline-offset-4 transition hover:opacity-100"
            href={href}
         >
            <span>{children}</span>
         </a>
      </div>
   );
}

function TimelineItem({ period, title, description, className, dateColumnClass }) {
   return (
      <div className={className}>
         <div className={dateColumnClass}>{period}</div>
         <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="text-[16px] font-bold leading-[1.4] tracking-[-0.02em] text-slate-950">{title}</h3>
            {description ? <p className={bodyTextClass}>{description}</p> : null}
         </div>
      </div>
   );
}

function ProjectListItem({ project, index, onOpenProject }) {
   return (
      <article
         as="article"
         className={`theme-block theme-interactive flex flex-col gap-5 border-b border-slate-200 bg-white px-5 py-5 md:px-6 md:py-6 ${
            index === projects.length - 1 ? 'border-b-0' : ''
         }`}
         key={project.slug}
         role="button"
         tabIndex={0}
         onClick={() => onOpenProject(project.slug)}
         onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') {
               event.preventDefault();
               onOpenProject(project.slug);
            }
         }}
      >
         <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-6">
            <div className="flex flex-col gap-3 md:w-[88px] md:shrink-0">
               <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-[14px] font-extrabold tracking-[0.12em] text-sky-900">
                  {String(index + 1).padStart(2, '0')}
               </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-4">
               <div className="flex flex-col gap-2">
                  <div className="text-[14px] font-bold uppercase tracking-[0.14em] text-slate-500">{project.company}</div>
                  <h3 className="m-0 text-[1.5rem] font-extrabold leading-[1.14] tracking-[-0.04em] text-slate-950 md:text-[2rem]">
                     {project.title}
                  </h3>
                  <div className="text-[14px] font-semibold uppercase tracking-[0.08em] text-slate-500">{project.period}</div>
               </div>

               <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:flex-nowrap">
                  <div className="border-l border-slate-200 pl-3 sm:min-w-0 sm:flex-1">
                     <span className={kickerClass}>역할</span>
                     <strong className="mt-1 block text-[14px] font-semibold leading-[1.65] text-slate-900">{project.role}</strong>
                  </div>
                  <div className="border-l border-slate-200 pl-3 sm:min-w-0 sm:flex-1">
                     <span className={kickerClass}>도메인</span>
                     <strong className="mt-1 block text-[14px] font-semibold leading-[1.65] text-slate-900">{project.domain}</strong>
                  </div>
                  <div className="border-l border-slate-200 pl-3 sm:min-w-0 sm:flex-1">
                     <span className={kickerClass}>성과</span>
                     <strong className="mt-1 block whitespace-pre-line text-[14px] font-semibold leading-[1.65] text-slate-900">
                        {project.workOutcome}
                     </strong>
                  </div>
               </div>

               <div className="border-t border-slate-200 pt-4">
                  <p className="text-[14px] leading-[1.8] text-slate-700 md:text-[16px]">{project.listSummary}</p>
               </div>
            </div>

            <div className="hidden md:block md:shrink-0 md:pt-1">
               <AppButton
                  className="w-full md:w-auto"
                  onClick={event => {
                     event.stopPropagation();
                     onOpenProject(project.slug);
                  }}
               >
                  프로젝트 보기
               </AppButton>
            </div>
         </div>

         <div className="md:hidden">
            <AppButton
               className="w-full"
               onClick={event => {
                  event.stopPropagation();
                  onOpenProject(project.slug);
               }}
            >
               프로젝트 보기
            </AppButton>
         </div>
      </article>
   );
}

export function HomePage({ onOpenProject }) {
  const stackedListClass = 'flex flex-col gap-5';
  const dateColumnClass = 'text-[14px] font-extrabold tracking-[0.08em] text-sky-900 md:w-[140px] md:shrink-0';
  const stackedItemClass = 'flex flex-col gap-4 border-t border-slate-200 pt-5 md:flex-row md:gap-8';
  const experienceItemClass = 'flex flex-col gap-4 border-t border-slate-200 pt-5 md:flex-row md:gap-8';

   return (
      <main className={shellClass}>
         <section className="pb-8 pt-10 md:pt-14" id="home">
            <div className="theme-hero overflow-hidden rounded-[24px] border border-slate-200 bg-[#0f172a] text-white">
               <div className="flex flex-col lg:flex-row lg:items-stretch">
                  <div className="px-6 py-8 md:px-10 md:py-12 xl:px-12 xl:py-14">
                     <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="theme-block inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-[14px] font-bold uppercase tracking-[0.16em] text-slate-500">
                           포트폴리오 2026
                        </span>
                     </div>
                     <div className="theme-hero-muted text-[16px] font-bold uppercase tracking-[0.18em] text-white/55 md:text-[18px]">
                        OK YEBYN
                     </div>
                     <h1 className="theme-hero-title mt-4 w-full text-[3rem] font-extrabold leading-[0.98] tracking-[-0.06em] text-white md:text-[4rem] xl:text-[5rem]">
                        <>
                           문제를 정의하고,
                           <br className="hidden xl:block" />
                           <span className="xl:hidden"> </span>
                           서비스가 작동하는 구조를 설계합니다.
                        </>
                     </h1>
                     <p className="theme-hero-body mt-6 max-w-[60ch] text-[16px] leading-[1.9] text-white/78 md:text-[18px]">
                        <>
                           사용자 문제를 구조로 정리하고 정책과 흐름으로 연결해,
                           <br className="hidden xl:block" />
                           <span className="xl:hidden"> </span>
                           실제로 작동하는 서비스 경험을 설계합니다.
                           <br className="hidden xl:block" />
                           기획, 디자인, 개발 사이의 해석 차이를 줄이는 데 강점이 있습니다.
                        </>
                     </p>
                     <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap">
                        {heroMetrics.map(([value, label]) => (
                           <HeroMetric key={value} value={value} label={label} />
                        ))}
                     </div>
                     <div className="mt-8 flex flex-wrap gap-3">
                        <AppButton as="a" href="#/section/projects">
                           <span>주요 프로젝트</span>
                           <span className="text-[14px] leading-none" aria-hidden="true">
                              ↓
                           </span>
                        </AppButton>
                        <AppButton as="a" href="#/section/experience">
                           <span>경력 보기</span>
                           <span className="text-[14px] leading-none" aria-hidden="true">
                              ↓
                           </span>
                        </AppButton>
                     </div>
                  </div>

                  <aside
                     className="theme-hero-panel border-t border-white/10 bg-[#172033] px-6 py-8 lg:flex lg:min-h-full lg:w-[400px] lg:flex-col lg:justify-between lg:border-l lg:border-t-0 xl:w-[440px] xl:px-8 xl:py-10"
                     aria-label="프로필 정보"
                  >
                     <div className="flex flex-col gap-6">
                        <div className="flex items-start gap-4 lg:flex-col lg:gap-5">
                           <div className="theme-block shrink-0 rounded-[24px] border border-slate-200 p-2">
                              <img
                                 className="aspect-[4/5] w-[120px] rounded-[18px] object-cover object-center md:w-[136px] xl:w-[148px]"
                                 src="/projects/프로필사진.png"
                                 alt="옥예빈 프로필 사진"
                              />
                           </div>
                           <div className="min-w-0">
                              <h2 className="theme-hero-title mt-2 text-[28px] font-extrabold tracking-[-0.04em] text-white">
                                 옥예빈
                              </h2>
                              <p className="theme-hero-muted mt-1 text-[14px] font-bold uppercase tracking-[0.12em] text-white/48">
                                 서비스 기획
                              </p>
                              <p className="theme-hero-body mt-4 text-[14px] leading-[1.8] text-white/85">
                                 <>
                                    구조를 설계하고, 정책 기준을 정리하고,
                                    <br className="hidden xl:block" />
                                    <span className="xl:hidden"> </span>
                                    협업 해석 차이를 줄이는 역할을 해왔습니다.
                                 </>
                              </p>
                              <div className="mt-5 flex flex-wrap gap-2">
                                 {profileKeywords.map(item => (
                                    <ProfileKeyword key={item}>{item}</ProfileKeyword>
                                 ))}
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 lg:mt-8">
                        <ContactLink icon={FiMail} label="이메일" href="mailto:yebyn19981114@gmail.com">
                           yebyn19981114@gmail.com
                        </ContactLink>
                        <div className="flex flex-col gap-1 border-t border-white/10 pt-4">
                           <ContactLink icon={FiPhone} label="연락처" href="tel:01028616811">
                              010-2861-6811
                           </ContactLink>
                        </div>
                     </div>
                  </aside>
               </div>
            </div>
         </section>

         <section className="flex flex-col items-stretch gap-4 xl:flex-row xl:items-stretch" id="about">
            <SurfaceCard className="theme-interactive-soft flex flex-1 flex-col gap-4 p-6 md:p-8 xl:self-stretch">
               <div className="flex flex-col gap-1">
                  <h2 className="text-[32px] font-extrabold  leading-[1.2] tracking-[-0.04em] text-slate-950 md:text-[40px] xl:text-[44px]">
                     <>
                        문제를 구조화하고,
                        <br className="hidden xl:block" />
                        <span className="xl:hidden"> </span>
                        정책과 운영 기준까지 연결합니다.
                     </>
                  </h2>
               </div>
               <p className={bodyTextClass}>
                  <>
                     사용자 문제에서 출발해 실행 가능한 구조로 설계하고, 정책과 운영 기준까지 연결합니다.
                     <br className="hidden xl:block" />
                     대규모 화면 구조 재정립, 레이블 일원화, 운영 기준 수립 경험을 바탕으로
                     <br className="hidden xl:block" />
                     협업 과정의 해석 차이를 줄이며 서비스가 실제로 작동하는 기준을 만들어왔습니다.
                  </>
               </p>
               <div className="flex flex-col gap-3 md:flex-row">
                  <div className="theme-soft-block rounded-[20px] border border-slate-200 p-4 md:flex-1">
                     <span className={kickerClass}>문제 구조화</span>
                     <strong className="mt-2 block text-[16px] font-semibold leading-[1.6] text-slate-950">
                        복잡한 문제를 이해 가능한 구조로 다시 정리합니다.
                     </strong>
                  </div>
                  <div className="theme-soft-block rounded-[20px] border border-slate-200 p-4 md:flex-1">
                     <span className={kickerClass}>정책 설계</span>
                     <strong className="mt-2 block whitespace-pre-line text-[16px] font-semibold leading-[1.6] text-slate-950">
                        {'기능과 화면을 넘어\n운영 가능한 기준과 정책까지 정의합니다.'}
                     </strong>
                  </div>
                  <div className="theme-soft-block rounded-[20px] border border-slate-200 p-4 md:flex-1">
                     <span className={kickerClass}>협업 조율</span>
                     <strong className="mt-2 block text-[16px] font-semibold leading-[1.6] text-slate-950">
                        기획, 디자인, 개발의 해석 차이를 줄여 실행 가능성을 높입니다.
                     </strong>
                  </div>
               </div>
            </SurfaceCard>

            <div className="flex flex-col gap-4 xl:w-[42%] xl:min-w-[320px] xl:self-stretch">
               {aboutStrengths.map(strength => (
                  <SurfaceCard
                     as="article"
                     className="theme-interactive-soft flex flex-col gap-3 p-6 xl:flex-1"
                     key={strength.title}
                  >
                     <h3 className="text-[16px] font-bold leading-[1.45] tracking-[-0.02em] text-slate-950">
                        {strength.title}
                     </h3>
                     <p className={`${bodyTextClass} whitespace-pre-line`}>{strength.description}</p>
                  </SurfaceCard>
               ))}
            </div>
         </section>

         <section className={sectionSpacingClass} id="projects">
            <SectionHeading title="주요 프로젝트" />
            <div className="overflow-hidden rounded-[24px] border border-slate-200">
               {projects.map((project, index) => (
                  <ProjectListItem key={project.slug} project={project} index={index} onOpenProject={onOpenProject} />
               ))}
            </div>
         </section>

         <section className={sectionSpacingClass} id="experience">
            <SectionHeading title="경력" />
            <SurfaceCard className="theme-interactive-soft p-6">
               <div className={stackedListClass}>
                  {experience.map((item, index) => (
                     <div
                        className={index > 0 ? experienceItemClass : 'flex flex-col gap-4 md:flex-row md:gap-8'}
                        key={`${item.company}-${item.period}`}
                     >
                        <div className={dateColumnClass}>{item.period}</div>
                        <div className="md:w-[220px] md:shrink-0">
                           <div className={kickerClass}>{item.role}</div>
                           <h3 className="text-[20px] font-bold leading-[1.35] tracking-[-0.03em] text-slate-950">
                              {item.company}
                           </h3>
                        </div>
                        <div className="min-w-0 flex-1">
                           <p className={bodyTextClass}>{item.summary}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </SurfaceCard>

            <div className={`${sectionSpacingClass} flex flex-col gap-20`}>
               <div>
                  <SectionHeading title="학력 및 교육" />
                  <SurfaceCard className="theme-interactive-soft p-6">
                     <div className={stackedListClass}>
                        {educationItems.map((item, index) => (
                           <TimelineItem
                              key={`${item.title}-${item.period}`}
                              className={index === 0 ? 'flex flex-col gap-4 md:flex-row md:gap-8' : stackedItemClass}
                              dateColumnClass={dateColumnClass}
                              description={item.description}
                              period={item.period}
                              title={item.title}
                           />
                        ))}
                     </div>
                  </SurfaceCard>
               </div>

               <div>
                  <SectionHeading title="자격증" />
                  <SurfaceCard className="theme-interactive-soft p-6">
                     <div className={stackedListClass}>
                        {certificateItems.map((item, index) => (
                           <TimelineItem
                              key={`${item.title}-${item.period}`}
                              className={index === 0 ? 'flex flex-col gap-4 md:flex-row md:gap-8' : stackedItemClass}
                              dateColumnClass={dateColumnClass}
                              period={item.period}
                              title={item.title}
                           />
                        ))}
                     </div>
                  </SurfaceCard>
               </div>
            </div>
         </section>
      </main>
   );
}
