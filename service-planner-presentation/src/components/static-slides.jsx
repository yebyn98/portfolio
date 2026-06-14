import { images } from '../lib/images.js';
import { CoverFooter, Divider, Footer, Header, Pill, SlideFrame, Card } from './slide-primitives.jsx';

export function CoverSlide() {
   return (
      <SlideFrame rows="auto_minmax(0,1fr)_auto" className="gap-5">
         <Header right="YEBYN OK" />
         <div className="relative flex flex-col justify-between overflow-hidden rounded-[34px] border border-slate-300/80 bg-white px-8 py-8 flex-1">
            <div className="flex items-start justify-between">
               <div className="rounded-full bg-blue-100 px-3 py-1.5 text-[12px] font-black uppercase text-blue-900 flex justify-center items-center">
                  Product Portfolio 2026
               </div>
               <div className="pointer-events-none text-[118px] font-black leading-none tracking-[-0.08em] text-slate-200">
                  PM
               </div>
            </div>
            <div className="flex justify-between">
               <div className="max-w-[760px]">
                  <p className="text-[20px] font-black uppercase tracking-[0.18em] text-slate-400">YEBYN OK</p>
                  <p className="mt-3 text-[48px] font-black leading-[1.2] tracking-[-0.06em] text-slate-950">
                     문제를 구조화하고
                     <br />
                     서비스 흐름으로 해결하는
                     <br />
                     서비스 기획자
                  </p>
                  <p className="mt-5 max-w-[520px] text-[18px] font-semibold leading-[1.7] text-slate-600">
                     사용자 문제를 구조적으로 정의하고,
                     <br />
                     실행 가능한 흐름과 운영 기준으로 서비스 가치를 설계합니다.
                  </p>
               </div>
               <div className="pointer-events-none justify-end flex flex-col gap-2 opacity-90 ">
                  <div className="flex justify-end">
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-slate-300 bg-white" />
                  </div>
                  <div className="flex justify-end gap-2">
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-slate-900" />
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-blue-300 bg-blue-50" />
                  </div>
                  <div className="flex justify-end gap-2">
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-blue-200/85" />
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-slate-300 bg-white" />
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-slate-900" />
                  </div>
                  <div className="flex justify-end gap-2">
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-slate-900" />
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-blue-300 bg-blue-50" />
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-slate-300 bg-white" />
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-blue-100" />
                  </div>
                  <div className="flex justify-end gap-2">
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-slate-300 bg-white" />
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-slate-900" />
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-blue-300 bg-blue-50" />
                     <div className="h-[50px] w-[50px] rounded-[12px] bg-blue-200/85" />
                     <div className="h-[50px] w-[50px] rounded-[12px] border border-slate-300 bg-white" />
                  </div>
               </div>
            </div>
         </div>
         <CoverFooter />
      </SlideFrame>
   );
}

export function AboutSlide() {
   const softSkills = [
      [
         'Leadership',
         '사원대표 4년 경험과 부트캠프 팀 리딩 경험을 바탕으로 의견 조율과 실행 리딩을 맡았습니다.',
      ],
      ['Communication', '기획, 디자인, 개발 간 해석 차이를 줄이기 위해 기능 명세와 공통 가이드를 정리했습니다.'],
      [
         'Problem Solving',
         '복잡한 사용자 흐름과 데이터를 구조화해 정보 접근 단계와 핵심 지표 접근 효율을 개선했습니다.',
      ],
      ['Ownership', '기획서에 그치지 않고 운영 정책과 KPI 구조까지 설계하며 실행 범위를 책임졌습니다.'],
   ];

   const planningSkills = [
      ['Figma', 90],
      ['Notion', 90],
      ['Slack', 85],
      ['PowerPoint', 85],
      ['Excel', 80],
      ['AI', 89],
   ];
   const technicalSkills = [
      ['HTML/CSS', 84],
      ['JS/TS', 76],
      ['React/Next.js', 76],
      ['Github', 80],
      ['Supabase', 68],
   ];

   return (
      <SlideFrame rows="auto_minmax(0,1fr)_auto" className="gap-4">
         <Header right="ABOUT ME" />
         <div className="flex min-h-0 flex-1 gap-2">
            <Card className="flex min-h-0 w-[32%] flex-col gap-4 p-4">
               <div className="flex items-start gap-4">
                  <div className="w-[148px] shrink-0 overflow-hidden rounded-[20px] border border-slate-200 bg-white p-2">
                     <img
                        src={images['프로필사진.png']}
                        alt="옥예빈 프로필 사진"
                        className="aspect-[4/5] h-full w-full rounded-2xl object-contain"
                     />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
                     <div className="text-[24px] font-black tracking-[-0.03em] text-slate-900">옥예빈</div>
                     <Divider />
                        <div className="flex flex-col gap-1 text-[13px] leading-[1.55] text-slate-500">
                           <div>Tel. 010-2861-6811</div>
                           <div>
                              E-mail.{' '}
                           <a
                              href="mailto:yebyn19981114@gmail.com"
                              className="font-semibold text-blue-700 underline underline-offset-2"
                           >
                              yebyn19981114@gmail.com
                           </a>
                        </div>
                           <div>
                              Website.{' '}
                              <a
                              href="https://yebyn-portfolio.netlify.app"
                              target="_blank"
                              rel="noreferrer"
                              className="font-semibold text-blue-700 underline underline-offset-2"
                           >
                              yebyn-portfolio.netlify.app
                           </a>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="rounded-[14px] bg-slate-50 px-3 py-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-slate-500">
                     SOFT SKILL
                  </div>
                  <div className="mt-2 flex flex-col gap-2">
                     {softSkills.map(([title, desc]) => (
                        <div key={title} className="rounded-[12px] bg-white px-3 py-2.5">
                           <div className="text-[13px] font-extrabold text-slate-900">{title}</div>
                           <div className="mt-1 text-[12px] leading-[1.4] text-slate-600">{desc}</div>
                        </div>
                     ))}
                  </div>
               </div>
            </Card>

            <div className="flex min-h-0 flex-1 flex-col gap-2">
               <Card className="flex flex-col gap-1.5 p-3 flex-[0.55]">
                  <Pill>ABOUT ME</Pill>
                  <div className="flex flex-col gap-1 text-[16px] leading-[1.45] text-slate-800">
                     <p className="m-0 font-semibold text-slate-900">
                        논리로 설계하고, 기술로 소통하며, 결과로 증명하는 기획자입니다.
                     </p>
                     <p className="m-0">
                        사용자 문제에서 출발해 구현 가능한 구조로 설계하고, 결과까지 책임지는 방식으로 일합니다.
                     </p>
                     <p className="m-0">
                        프론트엔드 기술 이해를 바탕으로 기획, 디자인, 개발 사이의 간극을 줄이며 서비스 흐름과 운영
                        정책을 구체화해왔습니다.
                     </p>
                  </div>
                  <div className="my-3 flex flex-wrap gap-x-3 gap-y-1 rounded-[16px] bg-blue-50 px-3 py-3 text-[16px] font-semibold leading-[1.35] text-slate-800">
                     <span className="w-[calc(50%-6px)]">• B2B·B2G 프로젝트 실무 경험</span>
                     <span className="w-[calc(50%-6px)]">• 200개 이상 화면 IA 재정립</span>
                     <span className="w-[calc(50%-6px)]">• 핵심 정보 접근 효율 83% 개선</span>
                     <span className="w-[calc(50%-6px)]">• 운영 정책과 KPI 구조 설계</span>
                  </div>
                  <div className="my-1 text-[15px] font-extrabold leading-[1.35] text-blue-800">
                     #서비스기획 #IA설계 #정책설계 #TechnicalBridge #데이터기반
                  </div>
               </Card>

               <div className="flex min-h-0 gap-2 flex-1">
                  <div className="flex min-h-0 flex-1 flex-col gap-2">
                     <Card className="flex flex-1 flex-col gap-2 p-4">
                        <Pill>EDUCATION</Pill>
                        <div className="flex flex-col gap-1 text-[13px] leading-[1.45] text-slate-600">
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2025.09~2026.04</span>
                              <span>KT Techup 프론트엔드과정 부트캠프</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2017.03~2022.02</span>
                              <span>한국기술교육대학교 디자인공학과</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2019.06~2020.01</span>
                              <span>ILAC 캐나다 어학연수</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2020.07~2020.08</span>
                              <span>2020 충청지역 IoT Summer School</span>
                           </div>
                        </div>
                     </Card>
                     <Card className="flex flex-1 flex-col gap-2 p-4">
                        <Pill>EXPERIENCE</Pill>
                        <div className="flex flex-col gap-1 text-[14px] leading-[1.5] text-slate-600">
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2022.01~2025.10</span>
                              <span>이언 커뮤니케이션즈 UX 기획자</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2021.08~2021.12</span>
                              <span>한국고용노동교육원 장기현장실습</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2021.07~2021.08</span>
                              <span>디자인이슈 장기현장실습</span>
                           </div>
                        </div>
                     </Card>
                     <Card className="flex flex-1 flex-col gap-2 p-4">
                        <Pill>LICENSE</Pill>
                        <div className="flex flex-col gap-1 text-[14px] leading-[1.5] text-slate-600">
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2024.12</span>
                              <span>정보처리기사</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2022.09</span>
                              <span>시각디자인산업기사</span>
                           </div>
                           <div className="flex gap-3">
                              <span className="w-[110px] shrink-0">2023.07</span>
                              <span>웹디자인기능사</span>
                           </div>
                        </div>
                     </Card>
                  </div>
                  <Card className="flex w-[320px] flex-col gap-2 p-4">
                     <Pill>HARD SKILL</Pill>
                     <div className="flex flex-col gap-2">
                        <div className="rounded-[14px] bg-slate-50 px-3 py-3">
                           <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.06em] text-slate-500">
                              기획
                           </div>
                           <div className="flex flex-col gap-2">
                              {planningSkills.map(([label, value]) => (
                                 <div key={label} className="flex items-center gap-2">
                                    <div className="w-[78px] shrink-0 text-[12px] font-semibold text-slate-700">
                                       {label}
                                    </div>
                                    <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200">
                                       <div
                                          className="h-full rounded-full bg-blue-300"
                                          style={{ width: `${value}%` }}
                                       />
                                    </div>
                                    <div className="w-[34px] shrink-0 text-right text-[12px] font-extrabold text-slate-900">
                                       {value}%
                                    </div>
                                 </div>
                              ))}
                           </div>
                        </div>
                        <div className="rounded-[14px] bg-slate-50 px-3 py-3">
                           <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.06em] text-slate-500">
                              기술 이해
                           </div>
                           <div className="flex flex-col gap-2">
                              {technicalSkills.map(([label, value]) => (
                                 <div key={label} className="flex items-center gap-2">
                                    <div className="w-[78px] shrink-0 text-[12px] font-semibold text-slate-700">
                                       {label}
                                    </div>
                                    <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200">
                                       <div
                                          className="h-full rounded-full bg-blue-300"
                                          style={{ width: `${value}%` }}
                                       />
                                    </div>
                                    <div className="w-[34px] shrink-0 text-right text-[12px] font-extrabold text-slate-900">
                                       {value}%
                                    </div>
                                 </div>
                              ))}
                           </div>
                        </div>
                     </div>
                  </Card>
               </div>
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function IndexSlide() {
   const items = [
      [
         '01',
         '현대 오토에버 네비게이션 UX 기획',
         '복잡한 기능 체계를 재구성해 서비스 구조와 운영 기준을 정리한 프로젝트',
      ],
      ['02', 'LIG넥스원 전술 통제 시스템 UX 고도화', '핵심 정보 우선순위를 재설계해 의사결정 속도를 높인 프로젝트'],
      [
         '03',
         'LIG넥스원 장비 점검 통합 모니터링',
         '분산된 점검 흐름을 단일 진입 구조로 통합한 운영형 서비스 기획 프로젝트',
      ],
      [
         '04',
         'Minie 소용량 뷰티 플랫폼',
         '탐색부터 재구매까지 이어지는 사용자 행동 루프를 서비스 정책으로 설계한 프로젝트',
      ],
      [
         '05',
         'MyWay 지도 기반 이벤트 커뮤니티',
         '탐색, 신뢰, 신청을 하나의 서비스 흐름으로 묶은 커뮤니티 기획 프로젝트',
      ],
   ];

   return (
      <SlideFrame rows="auto_minmax(0,1fr)_auto" className="gap-4">
         <Header right="INDEX" />
         <div className="flex min-h-0 flex-1 items-center gap-6">
            <div className="flex h-full w-[37.5%] items-center">
               <div className="text-[clamp(52px,5vw,78px)] font-black uppercase leading-[0.95] tracking-[-0.05em] text-slate-900">
                  INDEX
               </div>
            </div>
            <div className="flex flex-1 flex-col justify-center">
               {items.map(([num, title, desc], index) => (
                  <article
                     key={num}
                     className={`flex gap-4 py-3 ${index !== items.length - 1 ? 'border-b border-slate-300/70' : ''}`}
                  >
                     <span className="w-[72px] shrink-0 text-[26px] font-black text-blue-900">{num}</span>
                     <div>
                        <h3 className="m-0 mb-2 text-[24px] font-black leading-[1.3] tracking-[-0.03em] text-slate-900">
                           {title}
                        </h3>
                        <p className="m-0 text-[14px] leading-[1.7] text-slate-600">{desc}</p>
                     </div>
                  </article>
               ))}
            </div>
         </div>
         <Footer />
      </SlideFrame>
   );
}

export function ClosingSlide() {
   return (
      <SlideFrame rows="auto_minmax(0,1fr)_auto" className="gap-4">
         <Header right="CLOSING" />
         <div className="flex min-h-0 flex-1 flex-col items-center justify-center text-center">
            <p className="m-0 mb-4 text-[22px] leading-[1.7] text-slate-500">
               문제를 정의하고, 구조를 만들고, 실행 가능한 서비스로 연결합니다.
            </p>
            <div className="text-[clamp(78px,8vw,120px)] font-black uppercase leading-none tracking-[-0.05em] text-slate-200">
               PRODUCT MANAGER
            </div>
            <p className="mt-4 max-w-[480px] text-[20px] leading-[1.7] text-slate-600">
               사용자와 비즈니스, 그리고 개발 실행 가능성을 함께 고려하며 더 단단한 서비스 구조를 설계하겠습니다.
            </p>
         </div>
         <Footer />
      </SlideFrame>
   );
}
