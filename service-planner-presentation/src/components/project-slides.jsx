import { images } from '../lib/images.js';
import { BulletBox, Card, Divider, Footer, Header, ImageCard, SlideFrame } from './slide-primitives.jsx';

const corporateCard = 'rounded-2xl border border-slate-300/90 bg-white';
const consumerCard = 'rounded-[22px] border border-slate-200 bg-white';

function familyCard(family) {
   return family === 'consumer' ? consumerCard : corporateCard;
}

export function ProblemSlide({ family, headerTitle, title, cover, kicker, summary, chips, sections }) {
   return (
      <SlideFrame className="gap-4">
         <Header right={headerTitle} />
         <div
            className={`flex min-h-[42px] items-center rounded-[18px] px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] ${family === 'consumer' ? 'bg-slate-800 text-slate-50' : 'bg-slate-800 text-slate-50'}`}
         >
            {title}
         </div>
         <div className={`flex min-h-0 flex-1 gap-2 ${family === 'consumer' ? '' : ''}`}>
            <aside className="flex min-h-0 w-1/2 flex-col gap-2">
               <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white p-2">
                  <img
                     src={images[cover]}
                     alt={`${headerTitle} 표지 이미지`}
                     className="aspect-[4/5] h-full max-h-[360px] w-full object-contain"
                  />
               </div>
               <div
                  className={`${familyCard(family)} flex flex-col gap-2 px-4 py-4`}
               >
                  <div className="text-[16px] font-extrabold uppercase tracking-[0.08em] text-blue-900">{kicker}</div>
                  <p className="m-0 text-[14px] leading-[1.5] text-slate-800">{summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                     {chips.map(chip => (
                        <span
                           key={chip}
                           className={`inline-flex items-center rounded-full px-3 py-1.5 text-[12px] font-extrabold ${family === 'consumer' ? 'bg-blue-100 text-blue-900' : 'bg-slate-100 text-slate-700'}`}
                        >
                           {chip}
                        </span>
                     ))}
                  </div>
               </div>
            </aside>
            <div className={`flex min-h-0 flex-1 flex-col ${family === 'consumer' ? 'gap-2' : 'gap-2'}`}>
               {sections.map(section => (
                  <article
                     key={section.heading}
                     className={`${familyCard(family)} flex min-h-0 flex-col gap-2 px-4 py-4`}
                  >
                     <h3 className="m-0 text-[20px] font-black leading-[1.25] tracking-[-0.03em] text-slate-900">
                        {section.heading}
                     </h3>
                     <Divider />
                     <p className="m-0 text-[14px] leading-[1.7] text-slate-700">{section.body}</p>
                     <BulletBox items={section.bullets} />
                  </article>
               ))}
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function CorporateSolutionSlide({ headerTitle, title, imageLabel, imageName, sections }) {
   return (
      <SlideFrame className="gap-4">
         <Header right={headerTitle} />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-blue-100 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-blue-950">
            {title}
         </div>
         <div className="flex min-h-0 flex-1 gap-3">
            <div className="flex min-h-0 w-[42%] flex-col gap-2">
               <ImageCard
                  family="corporate"
                  label="IA"
                  src={images[imageName.ia]}
                  alt={`${headerTitle} IA`}
                  ratio="16 / 8.5"
               />
               <ImageCard
                  family="corporate"
                  label={imageLabel}
                  src={images[imageName.solution]}
                  alt={`${headerTitle} 솔루션 와이어프레임`}
                  ratio="16 / 6"
               />
            </div>
            <div className="flex min-h-0 h-full flex-1 gap-2">
               {sections.map(section => (
                  <article key={section.heading} className="rounded-2xl border border-slate-300/90 bg-white px-3 py-3">
                     <h3 className="m-0 text-[16px] font-black leading-[1.35] tracking-[-0.02em] text-slate-900">
                        {section.heading}
                     </h3>
                     <div className="my-2 h-px bg-slate-300/80" />
                     <p className="m-0 text-[12px] leading-[1.55] text-slate-700">{section.body}</p>
                     <div className="mt-2">
                        <BulletBox variant="light" compact items={section.bullets} />
                     </div>
                  </article>
               ))}
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function CorporateProcessTextSlide({ headerTitle, title, sections }) {
   return (
      <SlideFrame className="gap-4">
         <Header right={headerTitle} />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-slate-800 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-slate-50">
            {title}
         </div>
         <div className="flex min-h-0 flex-1 gap-2">
            {sections.map(section => (
               <article key={section.heading} className="rounded-2xl border border-slate-300/90 bg-white px-4 py-4">
                  <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                     {section.heading}
                  </h3>
                  <div className="my-2 h-px bg-slate-300/80" />
                  <p className="m-0 text-[14px] leading-[1.65] text-slate-700">{section.body}</p>
                  <div className="mt-3">
                     <BulletBox items={section.bullets} />
                  </div>
               </article>
            ))}
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function LIGTacticalSolutionSlide() {
   return (
      <SlideFrame className="gap-4">
         <Header right="LIG 넥스원 특수 목적 실시간 전술 통제 시스템 UX 고도화" />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-blue-100 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-blue-950">
            프로젝트 2 | 솔루션 및 해결방안 | Single-view 구조와 우선순위 기반 정보 재배치
         </div>
         <div className="flex min-h-0 flex-1 gap-2">
            <div className="flex min-h-0 w-[40%] flex-col gap-2">
               <ImageCard
                  family="corporate"
                  label="대표 화면"
                  src={images['lig-tactical-screen.png']}
                  alt="LIG 전술 통제 시스템 대표 화면"
                  description="핵심 정보 확인과 후속 작업이 한 화면 안에서 이어지도록 정리한 대표 구조입니다."
                  ratio="16 / 10"
               />
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-2">
               <article className="rounded-2xl border border-slate-300/90 bg-white px-4 py-4">
                  <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                     해결 방향
                  </div>
                  <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                     핵심 솔루션
                  </h3>
                  <div className="my-2 h-px bg-slate-300/80" />
                  <div className="flex flex-col gap-2">
                     <div className="rounded-xl bg-slate-50 px-3 py-3">
                        <div className="text-[16px] font-black leading-[1.3] text-slate-900">
                           핵심 솔루션 1 | 핵심 정보 우선 배치
                        </div>
                        <div className="mt-1 text-[14px] leading-[1.6] text-slate-700">
                           중요도와 사용 빈도를 기준으로 6개 핵심 정보를 한 화면에 재배치하고, 사용자가 가장 먼저
                           확인해야 할 정보가 시선의 시작점에 오도록 구성했습니다.
                        </div>
                     </div>
                     <div className="rounded-xl bg-slate-50 px-3 py-3">
                        <div className="text-[16px] font-black leading-[1.3] text-slate-900">
                           핵심 솔루션 2 | Single-view 구조 전환
                        </div>
                        <div className="mt-1 text-[14px] leading-[1.6] text-slate-700">
                           초기 확인, 판단 보조, 세부 확인, 작업 영역으로 구조를 나눠 정보 확인부터 작업 수행까지 한
                           흐름 안에서 이어지도록 설계했습니다.
                        </div>
                     </div>
                     <div className="rounded-xl bg-slate-50 px-3 py-3">
                        <div className="text-[16px] font-black leading-[1.3] text-slate-900">
                           핵심 솔루션 3 | 점진적 정보 노출
                        </div>
                        <div className="mt-1 text-[14px] leading-[1.6] text-slate-700">
                           핵심 정보는 상시 노출하고 상세 정보는 필요할 때만 확장하는 Progressive Disclosure 구조를
                           적용해 정보량은 유지하되 인지 부담은 줄였습니다.
                        </div>
                     </div>
                  </div>
               </article>
               <article className="rounded-2xl border border-slate-300/90 bg-slate-50 px-4 py-4">
                  <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">성과</div>
                  <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">결과</h3>
                  <div className="my-2 h-px bg-slate-300/80" />
                  <div className="flex gap-2">
                     <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                        <div className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                           효율
                        </div>
                        <div className="mt-1 text-[16px] font-black leading-[1.3] text-slate-900">
                           탐색 단계 6단계 → 1단계
                        </div>
                        <div className="mt-1 text-[13px] leading-[1.5] text-slate-700">
                           정보 접근 단계를 줄여 긴박 상황에서 판단 속도를 높였습니다.
                        </div>
                     </div>
                     <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                        <div className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                           반영
                        </div>
                        <div className="mt-1 text-[16px] font-black leading-[1.3] text-slate-900">실제 표준안 반영</div>
                        <div className="mt-1 text-[13px] leading-[1.5] text-slate-700">
                           구조 설계와 우선순위 기준이 실제 표준안 방향으로 이어졌습니다.
                        </div>
                     </div>
                  </div>
               </article>
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function LIGTacticalProcessSlide() {
   return (
      <SlideFrame className="gap-4">
         <Header right="LIG 넥스원 특수 목적 실시간 전술 통제 시스템 UX 고도화" />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-slate-800 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-slate-50">
            프로젝트 2 | 핵심 기능 및 설계 | IA와 와이어프레임 기반 구조 구체화
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
            <article className="shrink-0 rounded-2xl border border-slate-300/90 bg-white px-4 py-2">
               <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                  핵심 설계
               </div>
               <h3 className="m-0 text-[16px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                  우선순위가 드러나는 정보 구조 설계
               </h3>
               <div className="my-1 h-px bg-slate-300/80" />
               <p className="m-0 text-[12px] leading-[1.5] text-slate-700">
                  초기 확인 영역, 판단 보조 영역, 세부 확인 영역, 작업 영역으로 구조를 재편해 우선 확인 정보와 작업 수행
                  정보가 한 화면 안에서 자연스럽게 이어지도록 설계했습니다.
               </p>
            </article>
            <div className="flex h-[462px] shrink-0 gap-1.5 overflow-hidden">
               <ImageCard
                  family="corporate"
                  label="전술 통제 IA"
                  src={images['lig-tactical-ia.png']}
                  alt="LIG 전술 통제 IA"
                  description="초기 확인, 판단 보조, 작업 영역으로 나눈 IA입니다."
                  ratio="16 / 10.2"
                  className="h-full gap-1 p-2.5"
                  labelClassName="text-[12px]"
                  descriptionClassName="text-[11px] leading-[1.35]"
               />
               <ImageCard
                  family="corporate"
                  label="전술 통제 Wireframe"
                  src={images['lig-tactical-screen.png']}
                  alt="LIG 전술 통제 와이어프레임"
                  description="정보 확인과 작업 수행이 한 흐름으로 이어지도록 구체화했습니다."
                  ratio="16 / 10.2"
                  className="h-full gap-1 p-2.5"
                  labelClassName="text-[12px]"
                  descriptionClassName="text-[11px] leading-[1.35]"
               />
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function LIGMonitoringSolutionSlide() {
   return (
      <SlideFrame className="gap-4">
         <Header right="LIG 넥스원 장비 점검 통합 모니터링 및 상태 진단 시스템" />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-blue-100 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-blue-950">
            프로젝트 3 | 솔루션 및 해결방안 | 과업 중심 빠른 진입 구조, 이상 알림 기반 직접 진입 흐름, 점검 이력 시각화
         </div>
         <div className="flex min-h-0 flex-1 gap-2">
            <div className="flex min-h-0 w-[40%] flex-col gap-2">
               <ImageCard
                  family="corporate"
                  label="대표 화면"
                  src={images['lig-monitoring-screen.png']}
                  alt="LIG 장비 점검 통합 모니터링 대표 화면"
                  description="이상 징후 확인과 후속 조치가 빠르게 이어지도록 정리한 대표 구조입니다."
                  ratio="16 / 10"
               />
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-2">
               <article className="rounded-2xl border border-slate-300/90 bg-white px-4 py-4">
                  <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                     해결 방향
                  </div>
                  <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                     핵심 솔루션
                  </h3>
                  <div className="my-2 h-px bg-slate-300/80" />
                  <div className="flex flex-col gap-2">
                     <div className="rounded-xl bg-slate-50 px-3 py-3">
                        <div className="text-[16px] font-black leading-[1.3] text-slate-900">
                           핵심 솔루션 1 | 과업 중심 빠른 진입 구조
                        </div>
                        <div className="mt-1 text-[14px] leading-[1.6] text-slate-700">
                           사용자 행동 패턴을 분석해 주요 점검 항목으로 즉시 이동 가능한 과업 중심 빠른 진입 구조를
                           상단에 배치하고 탐색 시간을 최소화했습니다.
                        </div>
                     </div>
                     <div className="rounded-xl bg-slate-50 px-3 py-3">
                        <div className="text-[16px] font-black leading-[1.3] text-slate-900">
                           핵심 솔루션 2 | 이상 알림 기반 직접 진입 흐름
                        </div>
                        <div className="mt-1 text-[14px] leading-[1.6] text-slate-700">
                           이상 알림 발생 시 클릭 한 번으로 해당 장비의 상세 진단 및 조치 화면으로 이어지도록 이상 알림
                           기반 직접 진입 흐름을 제안했습니다.
                        </div>
                     </div>
                     <div className="rounded-xl bg-slate-50 px-3 py-3">
                        <div className="text-[16px] font-black leading-[1.3] text-slate-900">
                           핵심 솔루션 3 | 점검 이력 시각화
                        </div>
                        <div className="mt-1 text-[14px] leading-[1.6] text-slate-700">
                           단순 로그를 시계열 그래프로 전환해 장비별 고장 빈도와 상태 추이를 한눈에 파악할 수 있는 관리
                           기능을 기획했습니다.
                        </div>
                     </div>
                  </div>
               </article>
               <article className="rounded-2xl border border-slate-300/90 bg-slate-50 px-4 py-4">
                  <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">성과</div>
                  <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">결과</h3>
                  <div className="my-2 h-px bg-slate-300/80" />
                  <div className="flex gap-2">
                     <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                        <div className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                           효율
                        </div>
                        <div className="mt-1 text-[16px] font-black leading-[1.3] text-slate-900">
                           접근 효율 약 70% 개선
                        </div>
                        <div className="mt-1 text-[13px] leading-[1.5] text-slate-700">
                           과업 중심 빠른 진입 구조와 직접 진입 흐름으로 탐색 시간을 줄이고 작업 집중도를 높였습니다.
                        </div>
                     </div>
                     <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                        <div className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                           모니터링
                        </div>
                        <div className="mt-1 text-[16px] font-black leading-[1.3] text-slate-900">
                           반복 이슈 추적 기반 마련
                        </div>
                        <div className="mt-1 text-[13px] leading-[1.5] text-slate-700">
                           시계열 시각화로 단발성 로그가 아닌 누적 상태 추이를 볼 수 있게 했습니다.
                        </div>
                     </div>
                  </div>
               </article>
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function LIGMonitoringProcessSlide() {
   return (
      <SlideFrame className="gap-4">
         <Header right="LIG 넥스원 장비 점검 통합 모니터링 및 상태 진단 시스템" />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-slate-800 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-slate-50">
            프로젝트 3 | 핵심 기능 및 설계 | IA와 와이어프레임 기반 구조 구체화
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
            <article className="shrink-0 rounded-2xl border border-slate-300/90 bg-white px-4 py-2">
               <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                  핵심 설계
               </div>
               <h3 className="m-0 text-[16px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                  과업 중심 모니터링 구조 설계
               </h3>
               <div className="my-1 h-px bg-slate-300/80" />
               <p className="m-0 text-[12px] leading-[1.5] text-slate-700">
                  장비 상태를 빠르게 확인하고 필요한 작업으로 이어질 수 있도록, 모니터링 구조를 과업 기준으로 다시 묶고
                  상태 확인과 이력 확인을 함께 볼 수 있도록 설계했습니다.
               </p>
            </article>
            <div className="flex h-[462px] shrink-0 gap-1.5 overflow-hidden">
               <ImageCard
                  family="corporate"
                  label="모니터링 IA"
                  src={images['lig-monitoring-ia.png']}
                  alt="LIG 장비 점검 통합 모니터링 IA"
                  description="상태 확인과 이력 확인이 한 흐름으로 이어지도록 정리한 IA입니다."
                  ratio="16 / 10.2"
                  className="h-full gap-1 p-2.5"
                  labelClassName="text-[12px]"
                  descriptionClassName="text-[11px] leading-[1.35]"
               />
               <ImageCard
                  family="corporate"
                  label="모니터링 Wireframe"
                  src={images['lig-monitoring-screen.png']}
                  alt="LIG 장비 점검 통합 모니터링 와이어프레임"
                  description="알림 확인부터 상세 진단과 조치까지 이어지도록 구체화했습니다."
                  ratio="16 / 10.2"
                  className="h-full gap-1 p-2.5"
                  labelClassName="text-[12px]"
                  descriptionClassName="text-[11px] leading-[1.35]"
               />
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function ConsumerSolutionSlide({ headerTitle, title, assets, sections }) {
   return (
      <SlideFrame className="gap-4">
         <Header right={headerTitle} />
         <div className="flex min-h-[42px] items-center rounded-[22px] bg-blue-100 px-5 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-blue-950">
            {title}
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
            <div className="flex h-[286px] shrink-0 gap-2 overflow-hidden">
               {assets.map(asset => (
                  <ImageCard
                     key={asset.label}
                     family="consumer"
                     label={asset.label}
                     src={images[asset.image]}
                     alt={asset.alt}
                     description={asset.description}
                     ratio="16 / 12.8"
                     className="h-full gap-1.5 p-3"
                     labelClassName="text-[13px]"
                     descriptionClassName="text-[12px] leading-[1.45]"
                  />
               ))}
            </div>
            <div className="flex h-[250px] shrink-0 gap-2 overflow-hidden">
               {sections.map(section => (
                  <article
                     key={section.heading}
                     className={`${consumerCard} flex min-w-0 flex-1 basis-0 flex-col overflow-hidden px-4 py-3`}
                  >
                     <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                        {section.heading}
                     </h3>
                     <div className="my-2 h-px bg-slate-300/70" />
                     <p className="m-0 text-[13px] leading-[1.55] text-slate-700">{section.body}</p>
                     <div className="mt-2">
                        <BulletBox variant="light" compact items={section.bullets} />
                     </div>
                  </article>
               ))}
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function ConsumerProcessSlide({ headerTitle, title, assets, sections }) {
   return (
      <SlideFrame className="gap-4">
         <Header right={headerTitle} />
         <div className="flex min-h-[42px] items-center rounded-[22px] bg-slate-800 px-5 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-slate-50">
            {title}
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
            <div className="flex h-[286px] shrink-0 gap-2 overflow-hidden">
               {assets.map(asset => (
                  <ImageCard
                     key={asset.label}
                     family="consumer"
                     label={asset.label}
                     src={images[asset.image]}
                     alt={asset.alt}
                     description={asset.description}
                     ratio="16 / 12.8"
                     className="h-full gap-1.5 p-3"
                     labelClassName="text-[13px]"
                     descriptionClassName="text-[12px] leading-[1.45]"
                  />
               ))}
            </div>
            <div className="flex h-[250px] shrink-0 gap-2 overflow-hidden">
               {sections.map(section => (
                  <article
                     key={section.heading}
                     className={`${consumerCard} flex min-w-0 flex-1 basis-0 flex-col overflow-hidden px-4 py-3`}
                  >
                     <h3 className="m-0 text-[18px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                        {section.heading}
                     </h3>
                     <div className="my-2 h-px bg-slate-300/70" />
                     <p className="m-0 text-[13px] leading-[1.55] text-slate-700">{section.body}</p>
                     <div className="mt-2">
                        <BulletBox compact items={section.bullets} />
                     </div>
                  </article>
               ))}
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function HyundaiSolutionSlide() {
   return (
      <SlideFrame rows="auto_42px_minmax(0,1fr)_auto" className="gap-4">
         <Header right="현대 오토에버 네비게이션 UX 기획" />
         <div className="flex items-center rounded-xl bg-blue-100 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-blue-950">
            프로젝트 1 | 솔루션 및 해결 방안 | 구조 보완과 기능 가치 재정의
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2">
            <div className="flex min-h-0 gap-2">
               <article className="flex min-h-0 flex-1 rounded-2xl border border-slate-300/90 bg-white px-4 py-3">
                  <div className="flex min-w-0 flex-1 flex-col">
                     <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                        Structure Optimization
                     </div>
                     <h3 className="text-[20px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                        설계 목표 1 | 기능 확장에도 복잡도가 증가하지 않는 구조
                     </h3>
                     <div className="my-2 h-px bg-slate-300/80" />
                     <p className="m-0 text-[16px] leading-[1.55] text-slate-700 h-full">
                        기존 플랫폼 구조를 유지하되, 신규 기능이 추가돼도 IA 복잡도가 커지지 않도록 구조 보완을 중심으로
                        설계했습니다.
                     </p>
                     <div className="mt-3 flex min-w-0 gap-2 text-[13px] leading-[1.5]">
                        <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-3 py-2.5 text-slate-700">
                           <div className="mb-1 text-[15px] font-extrabold text-slate-900">기존 구조</div>
                           <div className="min-w-0 break-words whitespace-normal text-[13px]">
                              기능과 설정이 시스템 단위로 분산돼, 자주 쓰는 기능도 동일 depth로 접근해야 했습니다.
                           </div>
                        </div>
                        <div className="min-w-0 flex-1 rounded-xl bg-blue-50 px-3 py-2.5 text-slate-700">
                           <div className="mb-1 text-[15px] font-extrabold text-slate-900">개선 방향</div>
                           <div className="min-w-0 break-words whitespace-normal text-[13px]">
                              기능 기준 depth를 나누고, 자주 쓰는 설정은 상위 단계로 올려 접근 구조를 단순화했습니다.
                           </div>
                        </div>
                     </div>
                     <div className="mt-3">
                        <BulletBox
                           variant="light"
                           className="justify-center"
                           compact
                           items={[
                              '• 기능 기준 depth 분리',
                              '• 자주 사용하는 설정 진입 단계 축소',
                              '• 플랫폼별 파편화 구조를 공통 기준으로 정비',
                           ]}
                        />
                     </div>
                  </div>
               </article>
               <article className="flex min-h-0 flex-1 rounded-2xl border border-slate-300/90 bg-white px-4 py-3">
                  <div className="flex min-w-0 flex-1 flex-col">
                     <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                        Flow Design
                     </div>
                     <h3 className="m-0 text-[20px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                        설계 목표 2 | 단순 목적지 안내를 넘어 주행 경험 제공
                     </h3>
                     <div className="my-2 h-px bg-slate-300/80" />
                     <p className="m-0 text-[16px] leading-[1.55] text-slate-700 h-full">
                        드라이브 코스를 일반 경로 옵션이 아닌 별도 기능 가치로 보고, 주행 목적 선택부터 코스 추천과 상세
                        설정까지 흐름을 구체화했습니다.
                     </p>
                     <div className="mt-3 flex min-w-0 gap-2 text-[13px] leading-[1.5]">
                        <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-3 py-2.5 text-slate-700">
                           <div className="mb-1 text-[15px] font-extrabold text-slate-900">기존 구조</div>
                           <div className="min-w-0 break-words whitespace-normal text-[13px]">
                              드라이브 코스가 일반 경로 설정과 같은 깊이에 있어 기능 가치와 사용 맥락이 드러나지
                              않았습니다.
                           </div>
                        </div>
                        <div className="min-w-0 flex-1 rounded-xl bg-blue-50 px-3 py-2.5 text-slate-700">
                           <div className="mb-1 text-[15px] font-extrabold text-slate-900">개선 방향</div>
                           <div className="min-w-0 break-words whitespace-normal text-[13px]">
                              주행 목적 선택, 코스 추천, 상세 설정으로 이어지는 단계형 흐름으로 재구성했습니다.
                           </div>
                        </div>
                     </div>
                     <div className="mt-3">
                        <BulletBox
                           variant="light"
                           className="justify-center"
                           compact
                           items={[
                              '• 드라이브 코스를 독립 과업 흐름으로 설계',
                              '• 주행 목적 선택 → 코스 추천 → 상세 설정 단계화',
                              '• 기존 구조와 충돌하지 않는 연결 기준 정리',
                           ]}
                        />
                     </div>
                  </div>
               </article>
            </div>
            <article className="rounded-2xl border border-slate-300/90 bg-slate-50 px-4 py-3">
               <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">성과</div>
               <h3 className="m-0 text-[20px] font-black leading-[1.35] tracking-[-0.02em] text-slate-900">결과</h3>
               <div className="my-2 h-px bg-slate-300/80" />
               <p className="m-0 text-[16px] leading-[1.5] text-slate-700">
                  파편화된 설계 문서와 용어 기준을 정리해, 이후 기능 확장에도 재사용 가능한 구조 기준을 마련했습니다.
               </p>
               <div className="mt-3 flex gap-2">
                  <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                     <div className="text-[12px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                        Operation
                     </div>
                     <div className="mt-1 text-[17px] font-black leading-[1.3] text-slate-900">
                        7개 플랫폼 레이블 ID 통합
                     </div>
                     <div className="mt-1 text-[15px] leading-[1.5] text-slate-700">
                        플랫폼별 파편화 기준을 운영 가능한 공통 체계로 정리했습니다.
                     </div>
                  </div>
                  <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                     <div className="text-[12px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                        Governance
                     </div>
                     <div className="mt-1 text-[17px] font-black leading-[1.3] text-slate-900">
                        77개 이상 설계 히스토리 관리
                     </div>
                     <div className="mt-1 text-[15px] leading-[1.5] text-slate-700">
                        용어와 depth 기준을 일관되게 맞추며 기획 정합성을 확보했습니다.
                     </div>
                  </div>
                  <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3">
                     <div className="text-[12px] font-extrabold uppercase tracking-[0.04em] text-slate-500">
                        Scalability
                     </div>
                     <div className="mt-1 text-[17px] font-black leading-[1.3] text-slate-900">
                        재사용 가능한 구조 기준 마련
                     </div>
                     <div className="mt-1 text-[15px] leading-[1.5] text-slate-700">
                        용어·depth 통일로 후속 개발과 QA 해석 오류를 줄이는 기반을 만들었습니다.
                     </div>
                  </div>
               </div>
            </article>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function HyundaiProcess1Slide() {
   return (
      <SlideFrame className="gap-4">
         <Header right="현대 오토에버 네비게이션 UX 기획" />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-slate-800 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-slate-50">
            프로젝트 1 | 핵심 기능 및 설계 1 | 통합 설정 IA · User Flow · Wireframe
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2">
            <article className="rounded-2xl border border-slate-300/90 bg-white px-4 py-3">
               <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                  Information Architecture
               </div>
               <h3 className="m-0 text-[20px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                  통합 설정 구조 정리
               </h3>
               <div className="my-2 h-px bg-slate-300/80" />
               <p className="m-0 text-[17px] leading-[1.65] text-slate-700">
                  분산된 설정 구조를 기능 기준으로 다시 묶고, 동일한 흐름 안에서 접근할 수 있도록 통합 설정 구조를
                  재정의했습니다.
                  <br />
                  용어 기반 분류와 공통 레이블 체계를 함께 정리해, 자주 사용하는 기능은 빠르게 접근하고 동일한 개념은
                  같은 위치와 용어로 이해되도록 맞췄습니다.
               </p>
            </article>
            <div className="flex min-h-0 flex-1 gap-2 rounded-2xl border border-slate-300/90 bg-white p-2.5">
               <ImageCard
                  family="corporate"
                  label="통합 설정 IA"
                  src={images['hyundai-ia-settings.png']}
                  alt="현대 오토에버 통합 설정 IA"
                  description="카테고리와 depth를 기능 기준으로 다시 정리해 탐색 흐름을 단순화한 정보 구조입니다."
                  ratio="16 / 12"
                  className="p-1.5"
               />
               <ImageCard
                  family="corporate"
                  label="통합 설정 User Flow"
                  src={images['hyundai-flow-settings.png']}
                  alt="현대 오토에버 통합 설정 유저플로우"
                  description="설정 진입부터 변경과 즉시 반영까지 이어지는 핵심 사용 흐름을 정의했습니다."
                  ratio="16 / 12"
                  className="p-1.5"
               />
               <ImageCard
                  family="corporate"
                  label="통합 설정 Wireframe"
                  src={images['hyundai-screen-settings-main.png']}
                  alt="현대 오토에버 통합 설정 와이어프레임"
                  description="주요 설정을 빠르게 확인하고 조작할 수 있도록 실제 화면 구조를 구체화했습니다."
                  ratio="16 / 12"
                  className="p-1.5"
               />
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function HyundaiProcess2Slide() {
   return (
      <SlideFrame className="gap-4">
         <Header right="현대 오토에버 네비게이션 UX 기획" />
         <div className="flex min-h-[42px] items-center rounded-[18px] bg-slate-800 px-4 py-2 text-[16px] font-extrabold leading-[1.4] tracking-[-0.02em] text-slate-50">
            프로젝트 1 | 핵심 기능 및 설계 2 | 드라이브 코스 IA · User Flow · Wireframe
         </div>
         <div className="flex min-h-0 flex-1 flex-col gap-2">
            <article className="rounded-2xl border border-slate-300/90 bg-white px-4 py-3">
               <div className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.06em] text-blue-900">
                  User Flow Design
               </div>
               <h3 className="m-0 text-[20px] font-black leading-[1.3] tracking-[-0.02em] text-slate-900">
                  드라이브 코스 흐름 구체화
               </h3>
               <div className="my-2 h-px bg-slate-300/80" />
               <p className="m-0 text-[17px] leading-[1.65] text-slate-700">
                  일반 경로 옵션 안에 있던 드라이브 코스를, 코스 유형 선택부터 주행 시작까지 이어지는 단계형 흐름으로
                  재구성했습니다. <br />
                  단순 경로 옵션이 아니라 주행 경험 기능으로 인식되도록, 목적 선택과 코스 탐색, 상세 확인이 자연스럽게
                  이어지는 독립 흐름으로 설계했습니다.
               </p>
            </article>
            <div className="flex min-h-0 flex-1 gap-2 rounded-2xl border border-slate-300/90 bg-white p-2.5">
               <ImageCard
                  family="corporate"
                  label="드라이브코스 IA"
                  src={images['hyundai-ia-drivecourse.png']}
                  alt="현대 오토에버 드라이브코스 IA"
                  description="코스 진입부터 상세 확인까지 이어지는 구조를 단계별로 정리한 IA입니다."
                  ratio="16 / 12"
                  className="p-1.5"
               />
               <ImageCard
                  family="corporate"
                  label="드라이브코스 User Flow"
                  src={images['hyundai-flow-drivecourse.png']}
                  alt="현대 오토에버 드라이브코스 유저플로우"
                  description="주행 목적 선택, 코스 추천, 상세 설정으로 이어지는 사용 흐름을 구체화했습니다."
                  ratio="16 / 12"
                  className="p-1.5"
               />
               <ImageCard
                  family="corporate"
                  label="드라이브코스 Wireframe"
                  src={images['hyundai-screen-drivecourse-main.png']}
                  alt="현대 오토에버 드라이브코스 와이어프레임"
                  description="기능 가치를 드러내는 화면 구조와 주요 인터랙션을 실제 와이어 형태로 설계했습니다."
                  ratio="16 / 12"
                  className="p-1.5"
               />
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}
