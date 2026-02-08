import Image from "next/image";

const collections = [
  {
    title: "The Coat Edit",
    description: "구조적인 실루엣과 프리미엄 울 소재의 시그니처 코트 컬렉션",
    image: "/images/collection-1.jpg",
    alt: "베이지 울 코트 컬렉션",
  },
  {
    title: "Silk & Flow",
    description: "부드럽게 흐르는 실크 드레스와 블라우스 라인",
    image: "/images/collection-2.jpg",
    alt: "아이보리 실크 드레스 컬렉션",
  },
  {
    title: "Essential Knit",
    description: "매일 입고 싶은 캐시미어 니트 에센셜 컬렉션",
    image: "/images/collection-3.jpg",
    alt: "오트밀 캐시미어 니트 컬렉션",
  },
];

export function CollectionSection() {
  return (
    <section id="collection" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm tracking-[0.3em] text-accent uppercase">Collection</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-5xl text-balance">
            우리가 만드는 옷
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">
            각 컬렉션은 계절의 감성과 일상의 필요를 깊이 고민하여 탄생합니다.
            MAISON만의 절제된 아름다움을 경험해보세요.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {collections.map((item) => (
            <article key={item.title} className="group cursor-pointer">
              <div className="overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.alt}
                  width={600}
                  height={800}
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
