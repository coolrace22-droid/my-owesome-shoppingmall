import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Fashion editorial - elegant model in modern space"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/40" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 text-sm tracking-[0.3em] text-primary-foreground/80 uppercase">
          Since 2015
        </p>
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-primary-foreground md:text-7xl lg:text-8xl text-balance">
          {"Timeless Elegance,"}
          <br />
          {"Modern Sensibility"}
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
          {"시대를 초월한 우아함과 현대적 감각의 조화."}
          <br />
          {"당신의 일상에 스며드는 아름다운 옷, MAISON."}
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#about"
            className="inline-flex items-center justify-center bg-primary-foreground px-8 py-3.5 text-sm tracking-wider text-foreground transition-opacity hover:opacity-90"
          >
            브랜드 스토리
          </a>
          <a
            href="#collection"
            className="inline-flex items-center justify-center border border-primary-foreground/50 px-8 py-3.5 text-sm tracking-wider text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            컬렉션 보기
          </a>
        </div>
      </div>
    </section>
  );
}
