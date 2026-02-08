import Image from "next/image";

export function TeamSection() {
  return (
    <section id="team" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm tracking-[0.3em] text-accent uppercase">Our Team</p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-5xl text-balance">
              열정으로 만드는 팀
            </h2>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              MAISON의 팀은 패션에 대한 깊은 사랑과 전문성을 가진 사람들로 구성되어 있습니다.
              디자이너, 패턴 메이커, 소재 전문가, 스타일리스트 등 각 분야의 전문가들이 모여
              하나의 완벽한 옷을 만들어냅니다.
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              서울 본사를 중심으로 밀라노, 파리의 소재 연구팀과 협업하며,
              글로벌 시각과 한국적 감성을 조화롭게 담아냅니다.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="font-serif text-3xl text-foreground">50+</p>
                <p className="mt-1 text-sm text-muted-foreground">전문 인력</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground">3</p>
                <p className="mt-1 text-sm text-muted-foreground">글로벌 거점</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground">10+</p>
                <p className="mt-1 text-sm text-muted-foreground">브랜드 경력</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden">
            <Image
              src="/images/team.jpg"
              alt="MAISON 디자인 팀이 작업하는 모습"
              width={800}
              height={1000}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
