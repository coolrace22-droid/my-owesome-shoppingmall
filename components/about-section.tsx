import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-sm tracking-[0.3em] text-accent uppercase">Our Story</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-5xl text-balance">
            장인의 손끝에서 탄생하는 아름다움
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden">
            <Image
              src="/images/about.jpg"
              alt="장인이 원단을 작업하는 모습"
              width={800}
              height={1000}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h3 className="mb-4 font-serif text-2xl text-foreground">브랜드 철학</h3>
              <p className="leading-relaxed text-muted-foreground">
                MAISON은 2015년, 진정한 아름다움은 시간이 지나도 변하지 않는다는 믿음으로 시작되었습니다.
                우리는 유행을 쫓기보다 시대를 초월하는 디자인을 추구하며,
                한 벌의 옷이 가져다주는 자신감과 편안함을 소중히 여깁니다.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-serif text-2xl text-foreground">소재와 품질</h3>
              <p className="leading-relaxed text-muted-foreground">
                이탈리아와 프랑스의 최고급 원단만을 엄선하여 사용합니다.
                캐시미어, 실크, 메리노울 등 자연에서 온 소재를 통해
                피부에 닿는 순간부터 느껴지는 차별화된 품질을 선사합니다.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-serif text-2xl text-foreground">지속 가능한 패션</h3>
              <p className="leading-relaxed text-muted-foreground">
                환경을 생각하는 지속 가능한 생산 방식을 지향합니다.
                소량 생산과 윤리적 제조 과정을 통해 패션 산업의 새로운 기준을 만들어갑니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
