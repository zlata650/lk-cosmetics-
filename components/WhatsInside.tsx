export default function WhatsInside() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16 border-t border-light-gray">
      <div className="max-w-3xl">
        <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-10 tracking-tight">
          Состав системы / What's inside
        </h2>

        <div className="space-y-10">
          <div>
            <h3 className="text-lg font-light text-dark-gray mb-3 tracking-tight">
              Cream Base
            </h3>
            <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
              Гипоаллергенная основа для смешивания, усиливающая действие активов.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-light text-dark-gray mb-3 tracking-tight">
              Hydra Collagen Booster
            </h3>
            <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
              Концентрированное увлажнение, коллагеновый комплекс, гиалуроновая кислота.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-light text-dark-gray mb-3 tracking-tight">
              Energy & Glow Booster
            </h3>
            <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
              Сияние, свежий тон, антиоксиданты, мягкие ферменты.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

