import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '서비스 소개 | 아기속풀이 PRO',
  description:
    '아기속풀이 PRO는 사주 오행과 60갑자로 아기의 타고난 기질을 읽어주는 무료 육아 서비스입니다. 1인 개발자가 AI와 함께 만들고 있으며, 기질 도감·원더윅스·타로·판결소·커플·난이도·이름 궁합 기능을 회원가입 없이 이용할 수 있습니다.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: '서비스 소개 | 아기속풀이 PRO',
    description:
      '우리 아이의 생년월일로 타고난 기질을 읽어주는 무료 육아 서비스, 아기속풀이 PRO를 소개합니다.',
    url: 'https://baby-sokpuli.vercel.app/about',
    siteName: '아기속풀이 PRO',
    locale: 'ko_KR',
    type: 'article',
  },
};

const FEATURES: { href: string; title: string; description: string }[] = [
  {
    href: '/temperament',
    title: '우리 아이 기질 도감',
    description:
      '아이의 이름과 생년월일, 태어난 시간을 입력하면 60갑자와 사주 오행으로 타고난 기질을 읽어 포토 카드로 만들어줍니다.',
  },
  {
    href: '/wonder-weeks',
    title: '원더윅스 10대 도약기 백과',
    description:
      '출산 예정일을 기준으로 지금이 정신적 도약기인지, 탈출까지 며칠 남았는지 D-day로 알려줍니다.',
  },
  {
    href: '/tarot',
    title: '오늘의 아기 속마음 타로',
    description:
      '말 못 하는 우리 아이가 오늘은 어떤 기분일지, 타로 카드 한 장으로 가볍게 들여다보는 재미 콘텐츠입니다.',
  },
  {
    href: '/court',
    title: '오늘 밤 육아 당번 판결소',
    description:
      '밤중 수유와 새벽 당번을 누가 맡을지 부부가 재미있게 정하는 판결 콘텐츠입니다.',
  },
  {
    href: '/couple',
    title: '커플 가상 2세 시뮬레이터',
    description:
      '두 사람의 생년월일로 가상 2세의 오행 기질과 성향을 미리 그려보는 커플 콘텐츠입니다.',
  },
  {
    href: '/difficulty',
    title: '부모-자녀 육아 난이도 진단',
    description:
      '부모와 아이의 오행 관계를 비교해 우리 집 육아 난이도를 5단계로 진단합니다.',
  },
  {
    href: '/name-match',
    title: '아기 이름 궁합',
    description:
      '엄마·아빠 이름과 아기 이름의 오행 조합으로 이름 궁합을 점수와 등급으로 확인합니다.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] app-bg flex justify-center py-0 sm:py-8 font-sans antialiased text-slate-900">
      <div className="w-full max-w-xl bg-[#FFFFFF] min-h-screen sm:min-h-0 sm:rounded-[32px] shadow-[0_20px_40px_rgba(0,0,0,0.06)] flex flex-col p-6 sm:p-8 border border-slate-100/80 space-y-6">
        {/* 상단 내비게이션 */}
        <header className="flex justify-between items-center border-b border-slate-100 pb-4">
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors"
          >
            <span>←</span> 아기속풀이 홈으로
          </Link>
          <span className="text-[11px] font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100">
            서비스 소개
          </span>
        </header>

        {/* 본문 아티클 */}
        <article className="space-y-6 text-slate-800 leading-relaxed text-sm sm:text-base break-keep">
          <div className="space-y-2 border-b border-slate-100 pb-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              ABOUT
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
              아기속풀이 PRO란?
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm font-medium">
              우리 아이의 생년월일과 태어난 시간으로 타고난 기질을 읽어주는 무료 육아 서비스예요.
            </p>
          </div>

          <p className="text-slate-600">
            아기속풀이 PRO는 수천 년 동안 사람의 성향을 설명해온 사주 오행(목·화·토·금·수)과 60갑자 체계를
            오늘의 육아 언어로 풀어낸 서비스입니다. 아이가 왜 이렇게 예민한지, 왜 잠투정이 심한지, 왜 어떤 날은
            유난히 육아가 힘들게 느껴지는지 — 기질을 알면 아이의 행동이 조금씩 읽히기 시작해요. 기질 분석에
            원더윅스 도약기 계산을 더해, 지금 아이가 어떤 성장 구간에 있는지와 오늘 해볼 수 있는 대처까지 함께
            안내합니다.
          </p>

          {/* 만든 사람 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-black text-slate-900">누가 만들었나요?</h2>
            <p className="text-slate-600">
              아기속풀이 PRO는 두 아이를 키우는 1인 개발자가 AI와 함께 만들고 운영하는 서비스예요. 밤중 수유를
              하며 &lsquo;우리 아이는 왜 이럴까&rsquo;를 궁금해하던 부모의 마음에서 시작했습니다. 육아의 답을
              알려주기보다, 아이를 이해하는 하나의 관점을 재미있게 전하는 것이 이 서비스의 목표입니다.
            </p>
            <p className="text-slate-600">
              모든 기능은 회원가입이나 결제 없이, 생년월일만 입력하면 바로 이용할 수 있습니다. 입력한 정보는
              운영자의 서버에 저장되지 않고 이용자 기기의 브라우저 안에만 보관됩니다. 자세한 내용은{' '}
              <Link href="/privacy" className="font-bold text-indigo-600 underline underline-offset-4">
                개인정보처리방침
              </Link>
              에서 확인할 수 있어요.
            </p>
          </section>

          {/* 기능 안내 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-black text-slate-900">이런 기능을 쓸 수 있어요</h2>
            <ul className="space-y-3">
              {FEATURES.map((feature) => (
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
          </section>

          {/* 문의처 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-black text-slate-900">문의하기</h2>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/90 space-y-1.5">
              <p className="text-slate-600 text-xs sm:text-sm">
                이메일:{' '}
                <a
                  href="mailto:hamin.save.moment@gmail.com"
                  className="font-bold text-slate-800 underline underline-offset-2"
                >
                  hamin.save.moment@gmail.com
                </a>
              </p>
              <p className="text-slate-600 text-xs sm:text-sm">
                인스타그램:{' '}
                <a
                  href="https://www.instagram.com/hamin_hayoon_day/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-slate-800 underline underline-offset-2"
                >
                  @hamin_hayoon_day
                </a>
              </p>
            </div>
            <p className="text-slate-600">
              서비스 이용 중 궁금한 점이나 제안하고 싶은 기능이 있으면 언제든 연락해 주세요.
            </p>
          </section>

          <p className="text-sm text-slate-500 leading-relaxed">
            아기속풀이 PRO의 모든 분석은 재미와 참고를 위한 콘텐츠이며, 의학적 진단이나 전문 상담을 대신하지
            않습니다. 아이의 발달이나 건강에 대한 판단은 소아과 전문의 등 전문가 상담을 기준으로 해주세요.
          </p>
        </article>

        {/* 홈 바로가기 버튼 */}
        <div className="pt-4">
          <Link
            href="/"
            className="block w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm rounded-2xl text-center transition-all shadow-md"
          >
            아기속풀이 홈으로 가기
          </Link>
        </div>
      </div>
    </main>
  );
}
