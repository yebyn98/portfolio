import { CoverSlide, AboutSlide, IndexSlide, ClosingSlide } from '../components/static-slides.jsx';
import {
   ProblemSlide,
   CorporateSolutionSlide,
   CorporateProcessTextSlide,
   LIGTacticalSolutionSlide,
   LIGTacticalProcessSlide,
   LIGMonitoringSolutionSlide,
   LIGMonitoringProcessSlide,
   ConsumerSolutionSlide,
   ConsumerProcessSlide,
   HyundaiSolutionSlide,
   HyundaiProcess1Slide,
   HyundaiProcess2Slide,
} from '../components/project-slides.jsx';

const corporateProjects = [
   {
      key: 'lig-tactical',
      headerTitle: 'LIG 넥스원 특수 목적 실시간 전술 통제 시스템 UX 고도화',
      problem: {
         family: 'corporate',
         title: '프로젝트 2 | 문제 정의 | 긴박한 상황에서 빠른 판단과 정확한 조작을 방해하는 구조적 문제',
         cover: 'lig-tactical-cover.png',
         kicker: 'B2G Dfense Industry',
         summary:
            '긴박한 상황에서 여러 화면에 분산된 정보를 빠르게 확인하고 정확하게 조작할 수 있도록, 핵심 정보 우선순위를 다시 정의하고 Single-view 구조로 재설계한 프로젝트입니다.',
         chips: ['Single-view', 'IA Design', 'Operational UX'],
         sections: [
            {
               heading: '프로젝트 배경 및 목적',
               body: '긴박한 상황에서 핵심 정보를 빠르게 확인하고 정확하게 조작할 수 있는 구조 개선이 핵심 과제였습니다.',
               bullets: [
                  '• 핵심 정보가 여러 메뉴에 파편화',
                  '• 과도한 텍스트로 인지 부하 가중',
                  '• 시선 분산으로 조작 오류 위험 증가',
               ],
            },
            {
               heading: '리서치 기반 인사이트',
               body: '유사 시스템 분석과 인터뷰를 통해 긴박한 상황에서는 정보량보다 우선순위와 시선 흐름이 판단 속도를 좌우한다는 점을 확인했습니다.',
               bullets: [
                  '• 6개 핵심 정보를 한 화면에 재배치',
                  '• 점진적 정보 노출 구조 설계',
                  '• 실제 표준안 반영 가능한 IA 제안',
               ],
            },
            {
               heading: '페인 포인트 분석',
               body: '핵심 정보가 여러 메뉴에 분산돼 평균 6단계 탐색이 필요했고, 텍스트 중심 구조로 판단과 조작이 동시에 어려웠습니다.',
               bullets: [
                  '• Before: 분산 화면 탐색 중심',
                  '• After: Single-view 우선순위형 구조',
                  '• 후속 작업까지 이어지는 레이아웃 전환',
               ],
            },
         ],
      },
      solution: {
         title: '프로젝트 2 | 솔루션 및 해결방안 | Single-view 통합 레이아웃과 점진적 정보 노출',
         imageLabel: 'SOLUTION WIREFRAME',
         imageName: { ia: 'lig-tactical-ia.png', solution: 'lig-tactical-screen.png' },
         sections: [
            {
               heading: '핵심 솔루션 1 | 핵심 정보 우선 배치',
               body: '중요도와 사용 빈도를 기준으로 정보 우선순위를 다시 정의하고, 여러 화면에 흩어져 있던 6개의 핵심 정보를 한 화면에서 확인할 수 있도록 재배치했습니다. 사용자가 가장 먼저 확인해야 할 정보가 시선의 시작점에 오도록 구조를 설계했습니다.',
               bullets: [
                  '• 6개 핵심 정보 한 화면 통합',
                  '• 우선순위 중심 레이아웃 재배치',
                  '• 핵심 정보와 조작 영역의 거리 축소',
               ],
            },
            {
               heading: '핵심 솔루션 2 | Single-view 구조 전환',
               body: '초기 확인 영역, 판단 보조 영역, 세부 확인 영역, 작업 영역으로 구조를 나눠 정보 확인부터 작업 수행까지 한 흐름 안에서 이어지도록 설계했습니다. 화면을 오가는 비용 자체를 줄여 판단 속도와 조작 정확도를 동시에 높이는 것이 핵심이었습니다.',
               bullets: [
                  '• 초기 확인과 후속 조작 연결',
                  '• 분산 탐색 구조를 Single-view로 전환',
                  '• 확인과 실행이 끊기지 않는 흐름 설계',
               ],
            },
            {
               heading: '핵심 솔루션 3 | 점진적 정보 노출 설계',
               body: '핵심 정보는 1단계에 상시 노출하고 상세 정보는 필요할 때 확인하는 Progressive Disclosure 구조를 적용해 탐색 단계를 줄였습니다. 정보량은 유지하되 인지 부담은 줄이는 방식으로 정리했습니다.',
               bullets: [
                  '• 인라인 피드백 루프 설계',
                  '• 조작 오류를 줄이는 단계적 노출 구조',
                  '• 정보량 유지와 인지 부담 감소의 균형',
               ],
            },
         ],
      },
      process: {
         title: '프로젝트 2 | 핵심 기능 및 설계 | IA와 협업 기준 기반 구조 구체화',
         sections: [
            {
               heading: 'IA 및 구조 설계',
               body: 'IA는 초기 확인 영역, 판단 보조 영역, 세부 확인 영역, 작업 영역 구조로 재구성해 정보 우선순위가 자연스럽게 드러나도록 정리했습니다. 먼저 볼 정보와 후속 작업 정보를 한 화면 안에서 단계적으로 배치했습니다.',
               bullets: [
                  '• 초기 확인 → 판단 보조 → 작업 영역 구조화',
                  '• 6개 핵심 정보 중심 재배치',
                  '• 시선 흐름에 맞춘 정보 계층 정리',
               ],
            },
            {
               heading: 'User Flow',
               body: '기존에는 여러 화면을 오가며 개별 항목을 순차적으로 파악해야 했지만, 개선 후에는 초기 확인에서 세부 확인과 작업까지 단일 화면 안에서 이어지도록 설계했습니다. 정보 확인과 조작이 끊기지 않도록 흐름을 정리한 점이 중요했습니다.',
               bullets: [
                  '• 정보 확인 → 세부 확인 → 작업 수행 단일화',
                  '• 탐색 단계 6단계에서 1단계로 축소',
                  '• 후속 작업까지 이어지는 사용자 흐름 정리',
               ],
            },
            {
               heading: '설계 기준 및 협업 포인트',
               body: '점진적 정보 노출과 인라인 피드백 원칙을 기준으로 고객 인터뷰 인사이트와 화면 설계안을 연결했고, 실제 표준안 반영이 가능하도록 구조 설계 논리를 명확하게 공유했습니다. 보안 제약이 큰 환경에서도 설계 기준이 흔들리지 않도록 문서화와 합의 기준을 함께 정리했습니다.',
               bullets: [
                  '• Progressive Disclosure 기준 정리',
                  '• 실제 표준안 반영을 위한 설계 의도 공유',
                  '• 구조 설계 논리를 바탕으로 협업 기준 정렬',
               ],
            },
         ],
      },
   },
   {
      key: 'lig-monitoring',
      headerTitle: 'LIG 넥스원 장비 점검 통합 모니터링 및 상태 진단 시스템',
      problem: {
         family: 'corporate',
         title: '프로젝트 3 | 문제 정의 | 데이터 시각화를 통한 선제적 유지보수와 운영 효율성 확보',
         cover: 'lig-monitoring-cover.png',
         kicker: 'B2G Dfense Industry',
         summary:
            '텍스트 중심 로그 구조로는 파악하기 어려웠던 장비 상태와 점검 이력을 한 흐름 안에서 볼 수 있도록, 모니터링 구조와 대응 흐름을 다시 설계한 통합 점검 프로젝트입니다.',
         chips: ['Monitoring', 'Alert Flow', 'Data Visualization'],
         sections: [
            {
               heading: '프로젝트 배경 및 목적',
               body: '텍스트 중심 로그 구조로 인해 장비 이상 징후를 직관적으로 파악하기 어려웠습니다.',
               bullets: [
                  '• 텍스트 위주 구조로 가시성 부족',
                  '• 필요한 정보까지 다단계 탐색 발생',
                  '• 반복 이슈를 누적 정보로 보기 어려움',
               ],
            },
            {
               heading: '리서치 기반 인사이트',
               body: '장비 점검 업무는 빠른 상태 확인보다도 이상 징후를 놓치지 않고 후속 조치로 바로 연결하는 구조가 중요했습니다.',
               bullets: [
                  '• 과업 중심 빠른 진입 구조 배치',
                  '• 이상 알림 기반 직접 진입 흐름 설계',
                  '• 점검 이력 시각화 구조 도입',
               ],
            },
            {
               heading: '페인 포인트 분석',
               body: '불필요한 스크롤이 반복되고 장비 상태를 누적 관점에서 보기 어려웠습니다.',
               bullets: [
                  '• Before: 메뉴 탐색 후 기록 확인',
                  '• After: 직접 진입 후 이력 확인',
                  '• 반복 이슈 추적이 가능한 시계열 구조',
               ],
            },
         ],
      },
      solution: {
         title: '프로젝트 3 | 솔루션 및 해결방안 | 과업 중심 빠른 진입 구조, 이상 알림 기반 직접 진입 흐름, 점검 이력 시각화',
         imageLabel: 'SOLUTION WIREFRAME',
         imageName: { ia: 'lig-monitoring-ia.png', solution: 'lig-monitoring-screen.png' },
         sections: [
            {
               heading: '핵심 솔루션 1 | 과업 중심 빠른 진입 구조',
               body: '사용자 행동 패턴을 분석해 주요 점검 항목으로 즉시 이동 가능한 과업 중심 빠른 진입 구조를 상단에 배치하고 탐색 시간을 최소화했습니다.',
               bullets: ['• 과업 중심 빠른 진입 구조 상단 배치', '• 반복 점검 흐름의 초기 진입 시간 단축'],
            },
            {
               heading: '핵심 솔루션 2 | 이상 알림 기반 직접 진입 흐름',
               body: '이상 알림 발생 시 클릭 한 번으로 해당 장비의 상세 진단 및 조치 화면으로 이어지도록 이상 알림 기반 직접 진입 흐름을 제안했습니다.',
               bullets: ['• 중요 이벤트 즉시 액션 구조 설계', '• 상태 확인에서 세부 조치까지 한 흐름 연결'],
            },
            {
               heading: '핵심 솔루션 3 | 점검 이력 시각화',
               body: '단순 로그를 시계열 그래프로 전환해 장비별 고장 빈도와 상태 추이를 한눈에 파악할 수 있는 관리 기능을 기획했습니다. 이상 징후를 단발성 이벤트가 아니라 누적 패턴으로 보게 만드는 것이 핵심이었습니다.',
               bullets: ['• 이력 확인까지 이어지는 직접 진입 흐름 구성', '• 반복 이슈 추적이 가능한 시계열 구조 정리'],
            },
         ],
      },
      process: {
         title: '프로젝트 3 | 핵심 기능 및 설계 | IA와 와이어프레임 기반 구조 구체화',
         sections: [
            {
               heading: 'IA 및 구조 설계',
               body: '장비 상태를 빠르게 확인하고 필요한 작업으로 이어질 수 있도록, 모니터링 구조를 과업 기준으로 다시 묶고 점검 이력 확인 흐름을 포함해 설계했습니다.',
               bullets: ['• 과업 중심 빠른 진입 구조 배치', '• 상태 확인과 이력 확인을 함께 보는 구조'],
            },
            {
               heading: 'User Flow',
               body: '기존에는 알림 확인 후 장비를 다시 검색하고 상세 화면으로 이동해야 했지만, 개선 후에는 이상 알림에서 바로 상세 진단 및 조치 화면으로 이어지는 흐름을 제안했습니다.',
               bullets: ['• 이상 알림 기반 직접 진입 흐름 설계', '• 불필요한 탐색과 스크롤 축소'],
            },
            {
               heading: '운영 기준 및 협업 포인트',
               body: '과업 중심 빠른 진입 구조 우선순위와 점검 이력 시각화 기준을 개발팀과 함께 정리해, 로그 데이터와 실제 업무 흐름 사이의 해석 차이를 줄이고 선제 대응이 가능한 운영 기준으로 연결했습니다. 시각화가 단순 표현이 아니라 실제 대응 기준이 되도록 설계 의도를 함께 맞췄습니다.',
               bullets: ['• 데이터 시각화 기준 정리', '• 선제적 유지보수를 위한 운영 기준 정립'],
            },
         ],
      },
   },
];

const consumerProjects = [
   {
      key: 'minie',
      headerTitle: 'Minie 끝까지 다 쓰는 경험을 설계하는 소용량 뷰티 플랫폼',
      problem: {
         family: 'consumer',
         title: '프로젝트 4 | 문제 정의 | 끝까지 다 쓰는 경험을 설계하는 소용량 뷰티 플랫폼',
         cover: 'minie-cover.png',
         kicker: 'B2C Beauty Commerce',
         summary:
            '소용량 제품을 가볍게 탐색하고, 끝까지 사용한 뒤 인증 리뷰와 재구매로 이어지도록 사용자 행동 루프를 설계한 뷰티 커머스 프로젝트입니다.',
         chips: ['Commerce', 'Reminder', 'Review Trust'],
         sections: [
            {
               heading: '프로젝트 배경 및 목적',
               body: '1인 가구와 실속형 소비가 확대되는 상황에서, 본품 중심 뷰티 커머스 구조를 소용량 탐색 경험으로 전환하는 것이 핵심 과제였습니다.',
               bullets: [
                  '• 본품 중심 구조로 테스트 비용 부담',
                  '• 광고성 리뷰로 신뢰 판단 어려움',
                  '• 구매 후 사용 완료를 돕는 장치 부재',
               ],
            },
            {
               heading: '리서치 기반 인사이트',
               body: '사용자는 제품을 가볍게 시도하고 끝까지 사용해본 뒤 신뢰할 수 있는 후기를 남길 수 있는 구조를 필요로 하고 있었습니다.',
               bullets: [
                  '• 단위 가격 인덱스로 비교 기준 제공',
                  '• AI 리마인드로 사용 완료 유도',
                  '• 클린 챌린지로 공병 인증 리뷰 구조 설계',
               ],
            },
            {
               heading: '페인 포인트 분석',
               body: '문제는 단순 가격 경쟁이 아니라 탐색, 사용, 인증, 재구매가 끊겨 있는 구조였고 이를 하나의 루프로 재설계할 필요가 있었습니다.',
               bullets: [
                  '• Before: 탐색-구매 후 이탈',
                  '• After: 탐색-구매-사용-인증-재구매',
                  '• 후기보다 사용 증빙 중심 신뢰 구조',
               ],
            },
         ],
      },
      solution: {
         title: '프로젝트 4 | 솔루션 및 해결방안 | 단위 가격 인덱스, AI 리마인드, 클린 챌린지',
         assets: [
            {
               label: '단위 가격 인덱스',
               image: 'main.png',
               alt: 'Minie 단위 가격 인덱스 화면',
               description: '시장 평균가와 단위 가격을 함께 비교해 구매 판단 기준을 빠르게 보여줍니다.',
            },
            {
               label: 'AI 리마인드',
               image: 'mypageremind.png',
               alt: 'Minie AI 리마인드 화면',
               description: '소진 주기를 바탕으로 사용 완료 시점을 예측해 재사용을 유도합니다.',
            },
            {
               label: '클린 챌린지',
               image: '챌린지 홈.png',
               alt: 'Minie 클린 챌린지 화면',
               description: '공병 인증과 보상 구조를 결합해 사용 완료 경험을 행동으로 연결합니다.',
            },
         ],
         sections: [
            {
               heading: '핵심 솔루션 1 | 단위 가격 인덱스',
               body: '10ml/g당 가격을 비교 그래프 형태로 제공해 전체 시장 평균가와의 차이를 직관적으로 확인하도록 설계했습니다. 할인 정보보다 실제 구매 판단 기준이 먼저 보이도록 했고, 소용량 제품 간 비교 피로를 줄이는 데 집중했습니다.',
               bullets: ['• 소용량 비교 기준을 시각적으로 제공', '• 탐색 단계에서 구매 실패 비용 감소 유도'],
            },
            {
               heading: '핵심 솔루션 2 | AI 사용 리마인드',
               body: '카테고리별 표준 소진 데이터를 기반으로 사용 완료 시점을 예측해 알림을 발송하고, 사용자가 주기를 직접 조정할 수 있도록 설계했습니다. 구매 이후에도 서비스와 관계가 이어지도록 사용 단계의 동기를 만들었습니다.',
               bullets: ['• 구매 후 사용 완료를 유도하는 알림 구조', '• 탐색-사용-재구매 루프 연결'],
            },
            {
               heading: '핵심 솔루션 3 | 공병 인증 챌린지',
               body: '첫인상 리뷰와 완전 소진 후의 공병 인증 리뷰를 분리하고, 공병 사진 인증 시 배지와 포인트를 제공하도록 설계했습니다. 리뷰 수보다 실제 사용 증빙의 질이 드러나도록 구조를 바꾸고, 사용 완료 경험이 다시 재구매로 이어지도록 설계했습니다.',
               bullets: ['• 구매 이력 기반 인증 정책 수립', '• 리뷰보다 실사용 증빙 중심의 신뢰 구조 구축'],
            },
         ],
      },
      process: {
         title: '프로젝트 4 | 핵심 기능 및 설계 | IA, 정책 정의서, 협업 기준 정리',
         assets: [
            {
               label: 'IA',
               image: 'IA - Minie.png',
               alt: 'Minie IA 화면',
               description:
                  '사용자 영역과 운영 영역을 분리해 핵심 행동 루프가 서비스 구조 안에서 자연스럽게 이어지도록 정리했습니다.',
            },
            {
               label: 'USER FLOW',
               image: 'User Flow - minie.png',
               alt: 'Minie 사용자 흐름 화면',
               description: '탐색, 사용, 인증, 재구매가 끊기지 않도록 사용자 행동 순서 중심으로 흐름을 설계했습니다.',
            },
            {
               label: 'POLICY',
               image: 'minie-policy-reward-clean.png',
               alt: 'Minie 리워드 및 공병 인증 정책 정의서',
               description: '인증 기준과 리워드 조건을 문서화해 운영 가능성과 어뷰징 방지 기준을 함께 정리했습니다.',
            },
         ],
         sections: [
            {
               heading: 'IA 및 구조 설계',
               body: '홈, 탐색, 상품 상세, 클린 챌린지, 마이페이지로 이어지는 사용자 구조와 관리자 운영 구조를 분리해 설계했습니다. 핵심 행동 루프가 서비스 구조 전체에서 이어지도록 정리했습니다.',
               bullets: ['• 사용자 영역과 관리자 영역 구조 분리', '• 탐색-사용-인증-재구매 루프를 반영한 IA 구성'],
            },
            {
               heading: 'User Flow',
               body: '탐색 단계에서 단위 가격으로 비교하고, 구매 후에는 리마인드 알림을 거쳐 소진 인증과 재구매로 이어지는 핵심 행동 루프를 설계했습니다. 사용 완료 경험까지 서비스의 일부로 묶은 흐름이 핵심입니다.',
               bullets: ['• 탐색 → 사용 → 인증 → 재구매 단계 설계', '• 구매 이후 사용 완료 경험까지 연결'],
            },
            {
               heading: '정책 정의서 및 협업 기준',
               body: '구매 이력 기반 인증, 상품 운영 기준, 공병 인증 및 리뷰 신뢰, 포인트 리워드를 중심으로 정책을 구조화해 구현 우선순위와 운영 가능성을 함께 맞췄습니다. 기획 의도가 운영 규칙으로 이어지도록 문서 기준을 먼저 세웠습니다.',
               bullets: ['• 회원/상품 운영 정책과 리워드 정책 분리 정리', '• 악용 방지와 운영 가능성 기준 함께 설계'],
            },
         ],
      },
   },
   {
      key: 'myway',
      headerTitle: 'MyWay 지도 기반 이벤트 동행 매칭 플랫폼 UX/UI 설계',
      problem: {
         family: 'consumer',
         title: '프로젝트 5 | 문제 정의 | 지도기반 이벤트 동행 매칭 플랫폼 UX/UI 설계',
         cover: 'myway-cover.png',
         kicker: 'B2C event Community',
         summary:
            '여러 플랫폼에 나뉘어 있던 이벤트 탐색과 동행 모집 과정을 지도 기반 단일 흐름으로 묶고, 신청 전환을 돕는 신뢰 정책까지 함께 설계한 서비스입니다.',
         chips: ['Map-based', 'Trust Policy', 'Matching Flow'],
         sections: [
            {
               heading: '프로젝트 배경 및 목적',
               body: '이벤트 탐색과 동행 모집이 여러 플랫폼에 분산된 상황에서, 참여 전환까지 이어지는 단일 서비스 흐름을 만드는 것이 핵심 과제였습니다.',
               bullets: [
                  '• 탐색 여정이 여러 플랫폼에 분산',
                  '• 노쇼와 비매너에 대한 불안 존재',
                  '• 광고성 정보로 행사 신뢰 판단 어려움',
               ],
            },
            {
               heading: '리서치 기반 인사이트',
               body: '사용자는 이벤트를 발견한 뒤 위치 확인, 동행 탐색, 신청 여부 판단까지 한 화면 안에서 이어지는 원스톱 경험을 필요로 하고 있었습니다.',
               bullets: [
                  '• 지도 위 이벤트와 파티 현황 연결',
                  '• 마이웨이 지수 기반 신뢰 구조 설계',
                  '• 호스트 중심 현장 인증/보증금 정책 수립',
               ],
            },
            {
               heading: '페인 포인트 분석',
               body: '핵심 문제는 기능 부족이 아니라 분산된 여정과 부족한 신뢰 근거였고, 이를 지도 기반 단일 흐름으로 통합할 필요가 있었습니다.',
               bullets: [
                  '• Before: 이벤트 탐색/동행 모집 분리',
                  '• After: 지도 탐색-신청 연결형 구조',
                  '• 정책과 UX를 동시에 설계한 신뢰 구조',
               ],
            },
         ],
      },
      solution: {
         title: '프로젝트 5 | 솔루션 및 해결방안 | 지도 기반 원스톱 탐색, 마이웨이 지수, 보증금 정책',
         assets: [
            {
               label: '지도 기반 탐색',
               image: 'myway-screen-route-updated.png',
               alt: 'MyWay 지도 기반 탐색 화면',
               description: '지도와 이벤트 패널을 결합해 발견부터 상세 확인까지의 이탈을 줄입니다.',
            },
            {
               label: '이벤트-파티 연결',
               image: 'myway-screen-party-list.png',
               alt: 'MyWay 파티 리스트 화면',
               description: '이벤트 정보와 파티 현황을 바로 이어서 보여주며 신청 판단 맥락을 제공합니다.',
            },
            {
               label: '보증금 정책',
               image: 'myway-screen-party-deposit.png',
               alt: 'MyWay 보증금 정책 화면',
               description: '신뢰 지표와 보증금 정책을 결합해 참여 전환의 심리적 장벽을 낮춥니다.',
            },
         ],
         sections: [
            {
               heading: '핵심 솔루션 1 | 지도 기반 원스톱 탐색',
               body: '지도 위 이벤트 마커를 클릭하면 이벤트 패널에서 파티 모집 현황까지 바로 확인할 수 있도록 설계해 탐색과 매칭 사이의 전환 비용을 줄였습니다. 발견, 위치 확인, 참여 판단이 한 흐름 안에서 이어지도록 한 것이 핵심입니다.',
               bullets: ['• 지도 위 이벤트와 상세 패널 연결', '• 위치 기반 탐색 흐름 단순화'],
            },
            {
               heading: '핵심 솔루션 2 | 이벤트-파티 신청 연결',
               body: '행동 로그를 기반으로 한 마이웨이 지수를 제공해, 사용자가 상대방의 주관적 평판이 아니라 실제 이력을 보고 신청 여부를 판단할 수 있도록 했습니다. 탐색에서 신청으로 이어지는 맥락이 끊기지 않도록 설계했습니다.',
               bullets: ['• 이벤트 탐색에서 신청까지 단일 플로우 연결', '• 파티 모집 현황과 신청 액션 연동'],
            },
            {
               heading: '핵심 솔루션 3 | 마이웨이 지수 기반 신뢰 구조',
               body: '호스트 승인 후 보증금 결제 완료 시 최종 참여가 확정되도록 하고, 현장 인증과 취소·환불 기준을 함께 설계해 노쇼 리스크를 줄이고자 했습니다. 신뢰 정책이 실제 전환을 돕는 UX 요소로 작동하도록 구조화했습니다.',
               bullets: ['• 행동 로그 기반 마이웨이 지수 설계', '• 노쇼 리스크 제어용 신뢰 정책 연결'],
            },
         ],
      },
      process: {
         title: '프로젝트 5 | 핵심 기능 및 설계 | IA, 정책 정의서, 협업 기준 정리',
         assets: [
            {
               label: 'IA',
               image: 'myway-ia-user.png',
               alt: 'MyWay 사용자 IA',
               description: '지도 탐색, 이벤트 확인, 파티 신청 흐름이 자연스럽게 이어지도록 구조를 재정리했습니다.',
            },
            {
               label: 'USER FLOW',
               image: 'Myway-유저 플로우.png',
               alt: 'MyWay 사용자 흐름',
               description: '이벤트 탐색에서 실제 신청까지 앱 이탈 없이 이어지는 핵심 전환 흐름입니다.',
            },
            {
               label: 'POLICY',
               image: 'myway-policy-trust-doc.png',
               alt: 'MyWay 신뢰 정책 정의서',
               description: '보증금, 참여 확인, 환불 기준을 정책으로 문서화해 신뢰 구조를 규칙으로 연결했습니다.',
            },
         ],
         sections: [
            {
               heading: 'IA 및 구조 설계',
               body: '지도 탐색 → 이벤트 확인 → 파티 현황 확인 → 신청으로 이어지는 사용자 구조와 운영 관리용 관리자 구조를 분리해 설계했습니다. 발견 단계와 신청 단계를 하나의 흐름으로 연결하는 데 집중했습니다.',
               bullets: ['• 사용자 영역과 관리자 영역 IA 분리', '• 지도와 패널을 결합한 하이브리드 UI 적용'],
            },
            {
               heading: 'User Flow',
               body: '이벤트 탐색과 동행 모집이 분산되던 기존 흐름을, 지도에서 발견한 이벤트의 동행 현황을 즉시 확인하고 참여까지 이어지는 원스톱 구조로 정리했습니다. 여러 플랫폼을 오가며 의사결정하지 않도록 흐름을 단순화했습니다.',
               bullets: ['• 탐색부터 신청까지 단일 화면 흐름', '• 앱 이탈 없이 참여 전환으로 연결'],
            },
            {
               heading: '정책 정의서 및 협업 기준',
               body: '보증금, 취소·환불, 참여 확인, 신뢰지수 정책을 중심으로 운영 기준을 구조화하고, PM과 프론트엔드 역할을 함께 수행하며 실제 구현 범위와 연결했습니다. UX 결정이 운영 규칙으로 이어지도록 정책과 구현 범위를 함께 정리했습니다.',
               bullets: ['• 취소 시점별 환불 기준과 신뢰지수 감점 규칙 설계', '• 정책 문서와 구현 문서를 함께 관리'],
            },
         ],
      },
   },
];

export function renderSlides() {
   return [
      <CoverSlide key="cover" />,
      <AboutSlide key="about" />,
      <IndexSlide key="index" />,
      <ProblemSlide
         key="hyundai-problem"
         family="corporate"
         headerTitle="현대 오토에버 네비게이션 UX 기획"
         title="프로젝트 1 | 문제 정의 | 안전한 주행 경험을 위한 구조적 기준 마련"
         cover="hyundai-cover.png"
         kicker="B2C Mobility"
         summary="플랫폼별로 분산되어 있던 내비게이션 구조를 주행 맥락에 맞게 다시 정리하고, 통합 설정과 드라이브 코스를 중심으로 공통 UX 기준을 설계한 프로젝트입니다."
         chips={['7 Platforms', 'IA Restructure', 'UX Planning']}
         sections={[
            {
               heading: '프로젝트 배경 및 목적',
               body: '기능 확장에 따른 복잡도를 수용하면서도, 안전한 주행 경험을 위한 구조적 기준 마련이 핵심 과제였습니다.',
               bullets: [
                  '• 기기별 사양과 해상도 차이로 설계 파편화 발생',
                  '• 드라이브 코스 등 신규 기능을 기존 구조와 충돌 없이 통합 필요',
                  '• 다양한 차량 환경에서 적용 가능한 화면 설계 표준 정립 필요',
               ],
            },
            {
               heading: '리서치 기반 인사이트',
               body: '클라이언트로부터 전달받은 리서치 결과를 분석해, 기획 단계에서 반영해야 할 핵심 주행 맥락을 도출했습니다.',
               bullets: [
                  '• 익숙한 경로에서도 실시간 상황에 따른 경로 변경이 빈번',
                  '• 주행 중에는 정보 탐색보다 즉각적 판단과 조작성 우선',
                  '• 음성 인식 실패를 보완할 직관적 대체 입력 UX 필요',
               ],
            },
            {
               heading: '페인 포인트 분석',
               body: '기존 시스템의 구조적 결함은 설정 기능의 분산, 우선순위 부재, 플랫폼 간 일관성 부족으로 정리할 수 있었습니다.',
               bullets: [
                  '• Depth 과부하로 핵심 과업 수행 시 인지 부하 증가',
                  '• 빈번 사용 기능과 저빈도 기능이 동일 위계에 배치',
                  '• 플랫폼 간 용어와 구조 차이로 사용자 혼란과 관리 비용 발생',
               ],
            },
         ]}
      />,
      <HyundaiSolutionSlide key="hyundai-solution" />,
      <HyundaiProcess1Slide key="hyundai-process-1" />,
      <HyundaiProcess2Slide key="hyundai-process-2" />,
      <ProblemSlide
         key="lig-tactical-problem"
         headerTitle={corporateProjects[0].headerTitle}
         {...corporateProjects[0].problem}
      />,
      <LIGTacticalSolutionSlide key="lig-tactical-solution" />,
      <LIGTacticalProcessSlide key="lig-tactical-process" />,
      <ProblemSlide
         key="lig-monitoring-problem"
         headerTitle={corporateProjects[1].headerTitle}
         {...corporateProjects[1].problem}
      />,
      <LIGMonitoringSolutionSlide key="lig-monitoring-solution" />,
      <LIGMonitoringProcessSlide key="lig-monitoring-process" />,
      ...consumerProjects.flatMap(project => [
         <ProblemSlide key={`${project.key}-problem`} headerTitle={project.headerTitle} {...project.problem} />,
         <ConsumerSolutionSlide
            key={`${project.key}-solution`}
            headerTitle={project.headerTitle}
            {...project.solution}
         />,
         <ConsumerProcessSlide key={`${project.key}-process`} headerTitle={project.headerTitle} {...project.process} />,
      ]),
      <ClosingSlide key="closing" />,
   ];
}
