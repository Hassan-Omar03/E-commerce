import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ShoppingCart, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Apple Watch Ultra 2",
    category: "Wearables",
    price: "$799",
    originalPrice: "$899",
    rating: 4.9,
    reviews: 2841,
    badge: "Best Seller",
    image: "/images/apple-watch.png",
  },
  {
    id: 2,
    name: "PS5 Pro",
    category: "Gaming",
    price: "$699",
    originalPrice: "$799",
    rating: 4.8,
    reviews: 5120,
    badge: "New",
    image: "/images/ps5.png",
  },
  {
    id: 3,
    name: "Meta Quest 3",
    category: "VR / AR",
    price: "$499",
    originalPrice: "$549",
    rating: 4.7,
    reviews: 3302,
    badge: "Trending",
    image: "/images/quest3.png",
  },
  {
    id: 4,
    name: "Beoplay A9",
    category: "Audio",
    price: "$899",
    originalPrice: "$999",
    rating: 4.9,
    reviews: 1204,
    badge: "Exclusive",
    image: "/images/bo-speaker.png",
  },
  {
    id: 5,
    name: "iPhone 17 Pro",
    category: "Smartphones",
    price: "$1,199",
    originalPrice: "$1,299",
    rating: 4.9,
    reviews: 8421,
    badge: "Launch",
    image: "/images/iphone.png",
  },
  {
    id: 6,
    name: "MacBook Pro M4",
    category: "Laptops",
    price: "$2,499",
    originalPrice: "$2,699",
    rating: 4.9,
    reviews: 4102,
    badge: "Premium",
    image: "/images/macbook.png",
  },
  {
    id: 7,
    name: "AirPods Pro 3",
    category: "Audio",
    price: "$279",
    originalPrice: "$329",
    rating: 4.8,
    reviews: 9103,
    badge: "Popular",
    image: "/images/airpods.png",
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: "$349",
    originalPrice: "$399",
    rating: 4.8,
    reviews: 6744,
    badge: "Award Winner",
    image: "/images/sony-headphones.png",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${star <= Math.floor(rating) ? "text-amber-400 fill-amber-400" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-32 bg-[#050505] relative z-10" id="products">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <p className="text-blue-400 text-sm tracking-[0.3em] uppercase mb-4">
              Curated Collection
            </p>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
              Featured Exclusives
            </h2>
            <p className="text-white/40 mt-4 max-w-md text-sm leading-relaxed tracking-wide">
              Handpicked by our luxury curators — only the finest technology
              earns a place in this collection.
            </p>
          </div>
          <a
            href="#"
            className="interactive text-sm text-white/50 hover:text-white uppercase tracking-widest transition-colors mt-6 md:mt-0 flex items-center gap-2 group"
          >
            View Full Collection
            <span className="group-hover:translate-x-1 transition-transform inline-block">
              →
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group interactive relative"
            >
              <div className="glass rounded-2xl relative overflow-hidden transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-[0_30px_60px_-15px_rgba(255,255,255,0.07)]">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 bg-white/10 backdrop-blur-md text-white/80 rounded-full border border-white/10">
                    {product.badge}
                  </span>
                </div>

                {/* Wishlist */}
                <button className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/10">
                  <Heart className="w-3.5 h-3.5 text-white/60" />
                </button>

                {/* Image */}
                <div className="p-8 pt-14 pb-6 aspect-[4/3] flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain filter drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Info */}
                <div className="px-6 pb-6 space-y-3">
                  <p className="text-white/30 text-[11px] tracking-[0.25em] uppercase">
                    {product.category}
                  </p>
                  <h4 className="text-white text-base font-medium tracking-wide leading-snug">
                    {product.name}
                  </h4>

                  <div className="flex items-center gap-2">
                    <StarRating rating={product.rating} />
                    <span className="text-white/30 text-xs">
                      ({product.reviews.toLocaleString()})
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <span className="text-white text-lg font-semibold">
                        {product.price}
                      </span>
                      <span className="text-white/30 text-sm line-through ml-2">
                        {product.originalPrice}
                      </span>
                    </div>

                    <button className="interactive w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 group/btn">
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
