const values = [
  {
    number: "01",
    title: "장인 정신",
    description:
      "한 땀 한 땀 정성을 담아 만듭니다. 숙련된 장인들의 손끝에서 완성되는 디테일은 MAISON만의 가치입니다.",
  },
  {
    number: "02",
    title: "지속 가능성",
    description:
      "환경을 생각하는 소재 선택과 윤리적 생산 과정. 패션이 지구와 공존할 수 있다고 믿습니다.",
  },
  {
    number: "03",
    title: "시대를 초월한 디자인",
    description:
      "트렌드를 넘어서는 클래식한 아름다움. 10년 후에도 사랑받을 옷을 디자인합니다.",
  },
  {
    number: "04",
    title: "고객 경험",
    description:
      "옷을 입는 순간부터 느껴지는 특별함. 고객 한 분 한 분을 위한 맞춤형 서비스를 제공합니다.",
  },
];

export function ValuesSection() {
  return (
    <section id="values" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-sm tracking-[0.3em] text-accent uppercase">Our Values</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-5xl text-balance">
            우리가 중요하게 생각하는 것
          </h2>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.number}
              className="group bg-background p-10 transition-colors hover:bg-secondary lg:p-14"
            >
              <span className="font-serif text-4xl text-accent">{value.number}</span>
              <h3 className="mt-6 font-serif text-2xl text-foreground">{value.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
