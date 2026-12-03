import React from 'react';
import Link from 'next/link';
import HomeClient from './HomeClient';

/**
 * 홈(/) 서버 컴포넌트.
 *
 * 기존 전체 앱('use client')은 HomeClient로 그대로 이동했고, 이 파일은 그 아래에
 * 서버에서 렌더링되는 정적 소개 섹션을 붙인다. 목적은 SEO/애드센스 심사 대응:
 * 클라이언트 앱은 마운트 전 로딩 화면만 서버 HTML에 남기기 때문에, 크롤러가 읽을
 * 본문 텍스트가 초기 HTML에 거의 없었다. 아래 섹션은 앱 동작과 무관한 순수 정적
 * 콘텐츠이며, 앱(인터랙티브 영역)은 기존과 동일하게 먼저 렌더링된다.
 */

const FEATURE_SECTIONS: { href: string; title: string; description: string }[] = [
  {
    href: '/temperament',
    title: '우리 아이 기질 도감',
    description:
      '아이의 이름과 생년월일, 태어난 시간을 입력하면 60갑자와 사주 오행으로 타고난 기질을 읽어 포토 카드로 만들어주는 아기 기질 테스트예요. 호기심·활동량 같은 성향 점수와 함께, 카톡으로 공유할 수 있는 기질 카드를 받을 수 있습니다.',
  },
  {
    href: '/wonder-weeks',
    title: '원더윅스 10대 도약기 백과',
    description:
      '출산 예정일을 기준으로 지금이 정신적 도약기인지, 탈출까지 며칠 남았는지 D-day로 알려줘요. 도약기마다 자주 보이는 아기 신호와 오늘 바로 해볼 수 있는 대처법, 부모 멘탈 처방전까지 함께 안내합니다.',
  },
  {
    href: '/tarot',
    title: '오늘의 아기 속마음 타로',
    description:
      '말 못 하는 우리 아이가 오늘은 어떤 기분일지, 타로 카드 한 장으로 가볍게 들여다보는 재미 콘텐츠예요. 아이의 속마음과 오늘의 육아 처방을 카드로 뽑아볼 수 있습니다.',
  },
  {
    href: '/court',
    title: '오늘 밤 육아 당번 판결소',
    description:
      '밤중 수유와 새벽 당번을 누가 맡을지 부부가 재미있게 정하는 판결 콘텐츠예요. 양쪽의 피로도와 상황을 따져 오늘 밤 당번을 판결문처럼 알려줍니다.',
  },
  {
    href: '/couple',
    title: '커플 가상 2세 시뮬레이터',
    description:
      '두 사람의 생년월일로 가상 2세의 오행 기질과 성향을 미리 그려보는 커플 콘텐츠예요. 예비 부모는 물론, 연인끼리 가볍게 즐기는 궁합 놀이로도 활용할 수 있습니다.',
  },
  {
    href: '/difficulty',
    title: '부모-자녀 육아 난이도 진단',
    description:
      '부모와 아이의 오행 관계를 비교해 우리 집 육아 난이도를 5단계로 진단해요. 왜 어떤 날은 유난히 힘든지, 부모와 아이의 기질 케미를 기준으로 풀어드립니다.',
  },
  {
    href: '/name-match',
    title: '아기 이름 궁합',
    description:
      '엄마·아빠 이름과 아기 이름의 오행 조합으로 이름 궁합을 점수와 등급으로 확인해요. 아기 이름을 고민 중인 예비 부모가 후보 이름을 비교해볼 때 참고할 수 있습니다.',
  },
];

const ELEMENT_SUMMARIES: { slug: string; name: string; summary: string }[] = [
  {
    slug: 'wood',
    name: '목(木) — 나무의 기운',
    summary:
      '뻗어나가는 나무처럼 호기심과 탐색 욕구가 강한 기질이에요. 새로운 자극에 눈을 반짝이지만 제약이 많으면 답답해하므로, 안전한 공간에서 마음껏 움직이며 에너지를 발산하게 해주는 것이 중요합니다.',
  },
  {
    slug: 'fire',
    name: '화(火) — 불의 기운',
    summary:
      '타오르는 불꽃처럼 감정 표현이 풍부하고 사교적인 기질이에요. 잘 웃는 만큼 불만도 즉각적이고 격렬하게 표현합니다. 부모의 풍부한 리액션과 즉각적인 호응이 정서 발달에 큰 힘이 됩니다.',
  },
  {
    slug: 'earth',
    name: '토(土) — 흙의 기운',
    summary:
      '넓은 대지처럼 신중하고 안정감을 추구하는 기질이에요. 환경 변화에 경계심이 높아 낯선 자극에는 관찰 시간이 필요합니다. 일정한 수면 의식과 규칙적인 생활 리듬이 가장 잘 통하는 아이입니다.',
  },
  {
    slug: 'metal',
    name: '금(金) — 쇠의 기운',
    summary:
      '단단한 원석처럼 원칙이 뚜렷하고 감각이 섬세한 기질이에요. 소리, 온도, 옷의 질감 같은 작은 변화에도 민감하게 반응합니다. 예민함을 까다로움으로 보지 않고 섬세한 관찰력으로 인정해주는 태도가 필요합니다.',
  },
  {
    slug: 'water',
    name: '수(水) — 물의 기운',
    summary:
      '흐르는 물처럼 유연하고 감수성이 풍부한 기질이에요. 분위기를 잘 읽고 공감 능력이 뛰어나지만, 감정의 파도에 쉽게 휩쓸릴 수 있습니다. 차분한 목소리와 안정적인 스킨십으로 감정을 가라앉혀 주는 것이 도움이 됩니다.',
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: '아기속풀이 PRO는 어떤 서비스인가요?',
    a: '아기의 생년월일과 태어난 시간을 바탕으로 사주 오행과 60갑자로 타고난 기질을 분석해주는 무료 육아 콘텐츠 서비스예요. 기질 도감, 원더윅스 도약기 분석, 육아 난이도 진단, 아기 이름 궁합 등 아이와 부모를 위한 여러 도구를 회원가입 없이 바로 사용할 수 있습니다.',
  },
  {
    q: '기질 분석 결과는 정확한가요?',
    a: '기질 분석은 동양의 사주 오행 이론을 재미와 참고 목적으로 풀어낸 콘텐츠예요. 아이를 이해하는 하나의 관점으로 가볍게 즐겨 주시고, 아이의 발달이나 건강에 대한 판단은 소아과 전문의 등 전문가 상담을 기준으로 해주세요.',
  },
  {
    q: '이용 요금이 있나요?',
    a: '아니요, 아기속풀이 PRO의 모든 기능은 무료로 이용할 수 있어요. 별도의 회원가입이나 결제 없이 생년월일만 입력하면 결과를 바로 확인할 수 있습니다.',
  },
  {
    q: '입력한 아이 정보는 어디에 저장되나요?',
    a: '아이 정보는 서버로 전송되거나 외부에 저장되지 않고, 사용하시는 기기의 브라우저 안(로컬 저장소)에만 저장돼요. 그래서 다른 기기에서는 정보가 보이지 않으며, 브라우저 데이터를 지우면 함께 삭제됩니다.',
  },
  {
    q: '개인정보는 어떻게 처리하나요?',
    a: '아기속풀이 PRO는 이름, 생년월일 등 입력 정보를 수집 서버에 보관하지 않습니다. 자세한 내용은 개인정보처리방침 페이지에서 확인할 수 있어요.',
  },
];

export default function HomePage() {
  return (
    <>
      <HomeClient />

      {/* ===== 서버 렌더링 정적 소개 섹션 (SEO/심사 대응, 앱 아래에 이어짐) ===== */}
      <section
        aria-label="아기속풀이 PRO 소개"
        className="bg-[#F8FAFC] app-bg flex justify-center pb-0 sm:pb-10 font-sans antialiased text-slate-900"
      >
        <div className="w-full max-w-lg bg-[#FFFFFF] sm:rounded-[32px] shadow-[0_10px_30px_rgba(0,0,0,0.04)] sm:shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100/80 p-6 sm:p-10 space-y-10">
          {/* 서비스 소개 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">아기속풀이 PRO란?</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              아기속풀이 PRO는 우리 아이의 생년월일과 태어난 시간으로 타고난 기질을 읽어주는 무료 육아 서비스예요.
              수천 년 동안 사람의 성향을 설명해온 사주 오행(목·화·토·금·수)과 60갑자 체계를 오늘의 육아 언어로
              풀어내, 아이의 기질을 한 장의 포토 카드와 쉬운 설명으로 보여줍니다.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              아이가 왜 이렇게 예민한지, 왜 잠투정이 심한지, 왜 어떤 날은 유난히 육아가 힘들게 느껴지는지 — 기질을
              알면 아이의 행동이 조금씩 읽히기 시작해요. 아기속풀이 PRO는 기질 분석에 원더윅스 도약기 계산을 더해,
              지금 아이가 어떤 성장 구간에 있는지와 오늘 해볼 수 있는 대처까지 함께 안내합니다.
            </p>
          </div>

          {/* 기능 소개 */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">이런 기능을 쓸 수 있어요</h2>
            <ul className="space-y-3">
              {FEATURE_SECTIONS.map((feature) => (
                <li key={feature.href} className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                  <Link
                    href={feature.href}
                    className="font-bold text-slate-900 underline decoration-rose-300 decoration-2 underline-offset-4 hover:text-rose-600"
                  >
                    {feature.title}
                  </Link>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* 오행 기질 요약 */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">오행으로 읽는 다섯 가지 기질</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              사주 오행은 세상과 사람의 성향을 목(木)·화(火)·토(土)·금(金)·수(水) 다섯 가지 기운으로 나누어 설명해요.
              아이의 생년월일에서 도출한 대표 기운에 따라 타고난 성향과 양육 포인트가 달라집니다. 각 기질의 자세한
              특징과 수면 솔루션, 양육 조언은{' '}
              <Link href="/guide" className="font-bold text-indigo-600 underline underline-offset-4">
                사주 오행 기질 백서
              </Link>
              에서 확인할 수 있어요.
            </p>
            <ul className="space-y-3">
              {ELEMENT_SUMMARIES.map((element) => (
                <li key={element.slug} className="bg-white border border-slate-200 rounded-2xl p-4">
                  <Link
                    href={`/guide/${element.slug}`}
                    className="font-bold text-slate-900 underline decoration-indigo-200 decoration-2 underline-offset-4 hover:text-indigo-600"
                  >
                    {element.name}
                  </Link>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{element.summary}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* 원더윅스 소개 */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">원더윅스란 무엇인가요?</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              원더윅스(Wonder Weeks)는 아기가 생후 20개월까지 겪는 정신적 도약기를 설명하는 발달 이론이에요. 도약기에는
              아기의 세상을 받아들이는 방식이 한 단계 훌쩍 자라듯 바뀌기 때문에, 평소보다 더 보채고, 잠을 설치고, 엄마에게
              매달리는 시기가 찾아옵니다. 총 10번의 도약기가 있으며, 출산 예정일을 기준으로 각 도약기의 시작과 끝을
              계산할 수 있어요.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              아기속풀이 PRO의{' '}
              <Link href="/wonder-weeks" className="font-bold text-indigo-600 underline underline-offset-4">
                원더윅스 10대 도약기 백과
              </Link>
              에서는 도약기별 아기 변화와 증상, 구간별 솔루션과 부모를 위한 팁을 정리해 두었어요. 기질 도감에서 우리
              아이의 현재 도약 상태를 D-day로 바로 확인할 수도 있습니다.
            </p>
          </div>

          {/* FAQ */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">자주 묻는 질문</h2>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <div key={faq.q} className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">Q. {faq.q}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 문의 및 안내 */}
          <footer className="space-y-3 border-t border-slate-100 pt-6">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">문의하기</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              서비스 이용 중 궁금한 점이나 제안하고 싶은 기능이 있으면 언제든 연락해 주세요. 이메일{' '}
              <a href="mailto:hamin.save.moment@gmail.com" className="font-bold text-indigo-600 underline underline-offset-4">
                hamin.save.moment@gmail.com
              </a>
              으로 보내주시거나, 인스타그램{' '}
              <a
                href="https://www.instagram.com/hamin_hayoon_day/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-indigo-600 underline underline-offset-4"
              >
                @hamin_hayoon_day
              </a>
              로 메시지를 남겨주셔도 됩니다.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              아기속풀이 PRO의 모든 분석은 재미와 참고를 위한 콘텐츠이며, 의학적 진단이나 전문 상담을 대신하지
              않습니다. 서비스에 대한 자세한 소개는{' '}
              <Link href="/about" className="font-bold text-slate-600 underline underline-offset-4">
                서비스 소개
              </Link>
              에서, 개인정보 처리에 대한 자세한 내용은{' '}
              <Link href="/privacy" className="font-bold text-slate-600 underline underline-offset-4">
                개인정보처리방침
              </Link>
              에서 확인할 수 있어요.
            </p>
          </footer>
        </div>
      </section>
    </>
  );
}
