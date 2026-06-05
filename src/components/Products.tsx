import Image from "next/image";

const products = [
  {
    title: "Vapes, Snacks & Drinks",
    description: "Huge selection of devices, disposable vapes, premium e-liquids, and hard-to-find international American candies and sodas.",
    image: "/image_7cd7de.png",
    tag: "Daily Restock"
  },
  {
    title: "CBD Wellness Shots",
    description: "Cutting-edge full-spectrum CBD workout shots. Perfect for pre-workout energy or post-workout recovery.",
    image: "/image_7cd7a4.png",
    tag: "Fitness & Recovery"
  },
  {
    title: "Artisan CBD Coffee",
    description: "GoodLives Panacea Blend. Full-spectrum CBD-infused artisan coffee for a perfectly balanced morning ritual.",
    image: "/image_7cd781.png",
    tag: "Morning Ritual"
  }
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-[#0f172a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Premium Stock. <span className="text-[#06b6d4]">Everyday Prices.</span>
          </h2>
          <p className="text-slate-400 text-lg">
            We carry an extensive range of products, from international drinks and rare snacks to specialized CBD supplements and vaping hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-[#06b6d4] transition-colors group">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute top-4 left-4 bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  {product.tag}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#06b6d4] transition-colors">
                  {product.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}