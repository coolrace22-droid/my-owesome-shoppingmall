export function Footer() {
  return (
    <footer id="contact" className="bg-foreground py-20 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-serif text-2xl tracking-widest">MAISON</p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
              시대를 초월한 우아함과
              <br />
              현대적 감각의 조화
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-xs tracking-[0.2em] text-primary-foreground/40 uppercase">
              탐색
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#about" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  브랜드 소개
                </a>
              </li>
              <li>
                <a href="#collection" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  컬렉션
                </a>
              </li>
              <li>
                <a href="#values" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  브랜드 가치
                </a>
              </li>
              <li>
                <a href="#team" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  팀 소개
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-xs tracking-[0.2em] text-primary-foreground/40 uppercase">
              연락처
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="text-sm text-primary-foreground/70">
                서울시 강남구 압구정로 123
              </li>
              <li>
                <a href="tel:02-1234-5678" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  02-1234-5678
                </a>
              </li>
              <li>
                <a href="mailto:hello@maison.kr" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  hello@maison.kr
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-xs tracking-[0.2em] text-primary-foreground/40 uppercase">
              소셜 미디어
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                  KakaoTalk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-primary-foreground/40">
            {"2025 MAISON. All rights reserved."}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-primary-foreground/40 transition-colors hover:text-primary-foreground/70">
              개인정보처리방침
            </a>
            <a href="#" className="text-xs text-primary-foreground/40 transition-colors hover:text-primary-foreground/70">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
