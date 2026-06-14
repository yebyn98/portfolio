import React from 'react';
import {
  detailBaseCardClass,
  detailLabelClass,
  diagramFigureClass,
  heroFigureClass,
  projectImageGroupClass,
  projectImageItemClass,
  softCardClass,
} from './portfolio-ui';

export function ProjectImageGallery({ images, groupLayout = 'columns', singleImageMode = 'placeholder' }) {
  const hasGroups = images.some((image) => image.group);
  const gridClass =
    images.length === 1
      ? singleImageMode === 'full'
        ? 'grid gap-4 grid-cols-1'
        : 'grid gap-4 grid-cols-1 lg:grid-cols-2'
      : images.length === 2
        ? 'grid gap-4 lg:grid-cols-2'
        : 'grid gap-4 md:grid-cols-2';

  if (!hasGroups) {
    return (
      <figure className={gridClass}>
        {images.map((image) => (
          <div className={`${projectImageItemClass} flex h-full flex-col`} key={image.src}>
            <div className="flex flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-slate-900/8 bg-stone-100">
              <img className="max-h-full w-full object-contain" src={image.src} alt={image.alt} loading="lazy" />
            </div>
            <figcaption className="mt-3 flex items-start text-[14px] leading-[1.7] text-slate-500">
              {image.caption || ''}
            </figcaption>
          </div>
        ))}
        {images.length === 1 && singleImageMode !== 'full' ? <div className="hidden lg:block" aria-hidden="true" /> : null}
      </figure>
    );
  }

  const groups = images.reduce((acc, image) => {
    const key = image.group || '기타';
    if (!acc[key]) acc[key] = [];
    acc[key].push(image);
    return acc;
  }, {});

  const groupedEntries = Object.entries(groups);
  const policyApplicationImages = groups['정책 적용 화면'] || null;
  const policyDocumentImages = groups['정책 상세 문서'] || null;
  const isCompareLayout =
    groupedEntries.length === 2 && groupedEntries.every(([, groupImages]) => groupImages.length === 1);

  if (policyApplicationImages && policyDocumentImages) {
    const applicationGridClass =
      policyApplicationImages.length === 2 ? 'grid gap-4 lg:grid-cols-2' : 'grid gap-4 md:grid-cols-2 xl:grid-cols-3';

    return (
      <div className="grid gap-6">
        <section className={projectImageGroupClass}>
          <h3 className="mb-4 text-[18px] font-bold leading-[1.35] tracking-[-0.02em] text-slate-950">정책 적용 화면</h3>
          <figure className={applicationGridClass}>
            {policyApplicationImages.map((image) => (
              <div className={`${softCardClass} flex h-full flex-col`} key={image.src}>
                <div className="flex flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-slate-900/8 bg-stone-100">
                  <img className="max-h-full w-full object-contain" src={image.src} alt={image.alt} loading="lazy" />
                </div>
                <figcaption className="mt-3 flex items-start text-[14px] leading-[1.7] text-slate-500">
                  {image.caption || ''}
                </figcaption>
              </div>
            ))}
          </figure>
        </section>

        <section className={projectImageGroupClass}>
          <h3 className="mb-4 text-[18px] font-bold leading-[1.35] tracking-[-0.02em] text-slate-950">정책 상세 문서</h3>
          <figure className="flex gap-5 h-full border">
            {policyDocumentImages.map((image) => (
              <div className={`${softCardClass} flex h-full flex-1 flex-col p-5 md:p-6`} key={image.src}>
                <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-slate-900/8 bg-stone-100">
                  <img className="w-full object-contain" src={image.src} alt={image.alt} loading="lazy" />
                </div>
                <figcaption className="mt-4 flex shrink-0 items-start text-[14px] leading-[1.8] text-slate-500">
                  {image.caption || ''}
                </figcaption>
              </div>
            ))}
          </figure>
        </section>
      </div>
    );
  }

  if (isCompareLayout) {
    return (
      <figure className="grid gap-4 lg:grid-cols-2">
        {groupedEntries.map(([groupName, groupImages]) => {
          const [image] = groupImages;
          return (
            <div className={`${projectImageItemClass} flex h-full flex-col`} key={image.src}>
              <div className="mb-3 text-[14px] font-bold uppercase tracking-[0.14em] text-slate-500">{groupName}</div>
              <div className="flex flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-slate-900/8 bg-stone-100">
                <img className="max-h-full w-full object-contain" src={image.src} alt={image.alt} loading="lazy" />
              </div>
              <figcaption className="mt-3 flex items-start text-[14px] leading-[1.7] text-slate-500">
                {image.caption || ''}
              </figcaption>
            </div>
          );
        })}
      </figure>
    );
  }

  if (groupedEntries.length === 1) {
    const [, singleGroupImages] = groupedEntries[0];
    const singleGridClass =
      singleGroupImages.length === 1
        ? singleImageMode === 'full'
          ? 'grid gap-4 grid-cols-1'
          : 'grid gap-4 grid-cols-1 lg:grid-cols-2'
        : singleGroupImages.length === 2
          ? 'grid gap-4 lg:grid-cols-2'
          : 'grid gap-4 md:grid-cols-2';
    return (
      <figure className={singleGridClass}>
        {singleGroupImages.map((image) => (
          <div className={`${projectImageItemClass} flex h-full flex-col`} key={image.src}>
            <div className="flex flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-slate-900/8 bg-stone-100">
              <img className="max-h-full w-full object-contain" src={image.src} alt={image.alt} loading="lazy" />
            </div>
            <figcaption className="mt-3 flex items-start text-[14px] leading-[1.7] text-slate-500">
              {image.caption || ''}
            </figcaption>
          </div>
        ))}
        {singleGroupImages.length === 1 && singleImageMode !== 'full' ? <div className="hidden lg:block" aria-hidden="true" /> : null}
      </figure>
    );
  }

  return (
    <div className={`grid gap-4 ${groupLayout === 'stack' ? 'grid-cols-1' : 'grid-cols-1 xl:grid-cols-2'}`}>
      {groupedEntries.map(([groupName, groupImages]) => {
        const groupGridClass = groupImages.length === 2 ? 'grid gap-4 lg:grid-cols-2' : 'grid gap-4 md:grid-cols-2';
        return (
          <section className={projectImageGroupClass} key={groupName}>
            <h3 className="mb-4 text-[18px] font-bold leading-[1.35] tracking-[-0.02em] text-slate-950">{groupName}</h3>
            <figure className={groupGridClass}>
              {groupImages.map((image) => (
                <div className={`${softCardClass} flex h-full flex-col`} key={image.src}>
                  <div className="flex flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-slate-900/8 bg-stone-100">
                    <img className="max-h-full w-full object-contain" src={image.src} alt={image.alt} loading="lazy" />
                  </div>
                  <figcaption className="mt-3 flex items-start text-[14px] leading-[1.7] text-slate-500">
                    {image.caption || ''}
                  </figcaption>
                </div>
              ))}
            </figure>
          </section>
        );
      })}
    </div>
  );
}

export function HeroVisual({ type, project }) {
  if (project.heroImage) {
    return (
      <figure className={heroFigureClass}>
        <img
          className="w-full rounded-[16px] object-cover"
          src={project.heroImage.src}
          alt={project.heroImage.alt}
          loading="eager"
        />
      </figure>
    );
  }

  if (type === 'hyundai-hero') {
    return (
      <figure className={heroFigureClass}>
        <svg
          className="w-full rounded-[16px]"
          viewBox="0 0 1920 1080"
          role="img"
          aria-label={`${project.company} 프로젝트 소개 이미지`}
        >
          <rect width="1920" height="1080" fill="#666666" />
          <text x="80" y="110" fill="#f5f5f0" fontSize="42">
            {project.detailTitle}
          </text>
          <text x="80" y="160" fill="#d9d9d9" fontSize="26">
            {project.company}
          </text>
          <text x="80" y="280" fill="#ffffff" fontSize="68" fontWeight="700">
            "다양한 차량·주행 환경에서도 적용 가능한 네비게이션"
          </text>
          <g>
            {['#차세대', '#안전', '#모빌리티', '#주행맥락'].map((tag, index) => (
              <g key={tag}>
                <rect
                  x={80 + index * 190}
                  y="360"
                  rx="26"
                  ry="26"
                  width="160"
                  height="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="2"
                />
                <text x={160 + index * 190} y="394" fill="#f3f3f3" fontSize="24" textAnchor="middle">
                  {tag}
                </text>
              </g>
            ))}
          </g>
          <rect x="1080" y="205" width="760" height="405" rx="22" fill="#faf8f3" />
          <text x="1460" y="410" fill="#123e8b" fontSize="88" fontWeight="700" textAnchor="middle">
            HYUNDAI
          </text>
          <text x="1460" y="520" fill="#123e8b" fontSize="136" fontStyle="italic" fontWeight="700" textAnchor="middle">
            AutoEver
          </text>
          <g fill="#dedede" fontSize="20">
            <text x="106" y="850">분류 기기 UX/UI</text>
            <text x="106" y="920">규모 회사 외주 프로젝트</text>
            <text x="106" y="990">협업 당사, 현대오토에버 제품UX/UI팀</text>
            <text x="106" y="1060">기간 2022.01~2024.12</text>
          </g>
        </svg>
      </figure>
    );
  }

  return null;
}

export function FlowDiagram({ type }) {
  if (type === 'hyundai-flow') {
    return (
      <figure className={`${diagramFigureClass} grid gap-4`}>
        <svg className="w-full rounded-[16px]" viewBox="0 0 2048 840" role="img" aria-label="현대 네비게이션 설정 흐름도">
          <rect width="2048" height="840" fill="#f6f3ee" />
          {[
            ['홈', 80, 172],
            ['메뉴', 392, 172],
            ['설정', 702, 172],
            ['표시정보', 1014, 148],
            ['단일 항목', 1368, 172],
            ['버튼 항목', 1368, 338],
            ['단일 항목', 1768, 338],
            ['버튼 항목', 1768, 506],
            ['경로 안내', 1014, 254],
            ['경고', 1014, 360],
            ['지도화면', 1014, 466],
            ['편의', 1014, 572],
          ].map(([label, x, y]) => (
            <g key={`${label}-${x}-${y}`}>
              <rect x={x} y={y} width={240} height={58} fill="#e6e6e6" />
              <text x={x + 120} y={y + 38} fill="#171717" fontSize="28" textAnchor="middle">
                {label}
              </text>
            </g>
          ))}
        </svg>
      </figure>
    );
  }

  return null;
}

export function ScreenSkeleton({ variant }) {
  const layoutClass = variant === 'mobile' ? 'max-w-[360px]' : variant === 'wide' ? 'max-w-full' : 'max-w-[520px]';
  return (
    <div className={`mx-auto w-full ${layoutClass} rounded-[20px] border border-slate-900/8 bg-stone-100 p-4`}>
      <div className="h-6 rounded-full bg-white/90" />
      <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(140px,0.8fr)]">
        <div className="min-h-[220px] rounded-[16px] bg-white/85" />
        <div className="grid gap-3">
          <div className="min-h-[104px] rounded-[16px] bg-white/85" />
          <div className="min-h-[104px] rounded-[16px] bg-white/85" />
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        <div className="h-3 rounded-full bg-white/85" />
        <div className="h-3 w-2/3 rounded-full bg-white/85" />
        <div className="h-3 rounded-full bg-white/85" />
      </div>
    </div>
  );
}

export function IADiagram({ type }) {
  if (type === 'hyundai-ia') {
    return (
      <figure className={`${diagramFigureClass} grid gap-4`}>
        <svg className="w-full rounded-[16px]" viewBox="0 0 920 350" role="img" aria-label="현대 경치 좋은 길 IA 구조도">
          <rect width="920" height="350" fill="#f6f3ee" />
          {['1Depth', '2Depth', '3Depth'].map((depth, index) => (
            <g key={depth}>
              <rect x={30 + index * 290} y="30" width="280" height="30" fill="#5a5a5a" />
              <text x={170 + index * 290} y="51" fill="#fff" fontSize="18" fontWeight="700" textAnchor="middle">
                {depth}
              </text>
            </g>
          ))}
        </svg>
      </figure>
    );
  }

  return null;
}

export function ScreenDiagram({ type }) {
  if (type === 'hyundai-screen') {
    return (
      <figure className={`${diagramFigureClass} grid gap-4`}>
        <svg className="w-full rounded-[16px]" viewBox="0 0 1920 720" role="img" aria-label="현대 설정 화면 와이어프레임">
          <rect width="1920" height="720" fill="#b3b3b3" />
          <rect x="0" y="0" width="1920" height="80" fill="#e9e9e9" stroke="#202020" />
          <rect x="0" y="80" width="1920" height="80" fill="#f2f2f2" stroke="#202020" />
          <text x="960" y="48" fill="#171717" fontSize="32" textAnchor="middle">
            1월 1일 (수) 5:55AM
          </text>
        </svg>
      </figure>
    );
  }

  return null;
}
