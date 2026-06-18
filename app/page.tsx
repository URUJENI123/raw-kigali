// RAW KIGALI - Home Page

import dynamic from 'next/dynamic';
import { Metadata } from 'next';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

// Dynamic imports for 3D components
const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), {
  ssr: false,
  loading: () => <div className="w-full h-screen bg-[#0F0E0D]" />,
});

export const metadata: Metadata = {
  title: 'RAW KIGALI - Unfinished. Unapologetic.',
  description: 'Premium denim clothing brand from Kigali, Rwanda. Immersive 3D shopping experience.',
  openGraph: {
    title: 'RAW KIGALI',
    description: 'Unfinished. Unapologetic.',
    type: 'website',
  },
};

export default function HomePage() {
  const featuredProducts = [
    {
      id: '1',
      name: 'Classic Denim Jacket',
      price: 85000,
      image: '/products/jacket-1.jpg',
    },
    {
      id: '2',
      name: 'Oversized Denim Shirt',
      price: 65000,
      image: '/products/shirt-1.jpg',
    },
    {
      id: '3',
      name: 'Raw Denim Jeans',
      price: 75000,
      image: '/products/jeans-1.jpg',
    },
    {
      id: '4',
      name: 'Vintage Wash Jacket',
      price: 95000,
      image: '/products/jacket-2.jpg',
    },
    {
      id: '5',
      name: 'Cropped Denim Vest',
      price: 55000,
      image: '/products/vest-1.jpg',
    },
    {
      id: '6',
      name: 'Patched Denim Jacket',
      price: 105000,
      image: '/products/jacket-3.jpg',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full h-screen">
        <HeroScene />
      </section>

      {/* Featured Products */}
      <section className="section section-dark">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#F7F4EF] tracking-widest mb-4">
              Featured Collection
            </h2>
            <p className="text-[#C9BFA8] font-light max-w-2xl">
              Discover our latest pieces crafted with precision and passion.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg bg-[#1C1C1C] aspect-square mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                </div>
                <h3 className="text-[#F7F4EF] font-semibold tracking-widest mb-2">
                  {product.name}
                </h3>
                <p className="text-[#F7E8C0] font-bold">
                  RWF {product.price.toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link href="/shop">
              <a className="inline-block px-8 py-3 bg-[#2B2D5E] text-[#F7F4EF] rounded font-semibold tracking-widest hover:bg-[#3B5070] transition-colors">
                View All Products
              </a>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Manifesto */}
      <section className="section section-light py-20 md:py-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-[#F7F4EF] tracking-widest mb-6">
              We don't do fast.
            </h2>
            <p className="text-2xl md:text-3xl text-[#C9BFA8] font-light mb-8">
              We do denim.
            </p>
            <p className="text-[#C9BFA8] font-light text-lg leading-relaxed">
              Every piece tells a story. From the raw indigo threads to the final stitch, 
              we craft with intention. Our denim is unfinished, unapologetic, and authentically Kigali.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How to Order */}
      <section className="section section-dark">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#F7F4EF] tracking-widest">
              How to Order
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Browse & Select',
                description: 'Explore our collection and find your perfect piece.',
              },
              {
                step: '02',
                title: 'Customize & Checkout',
                description: 'Choose your size, color, and proceed to secure payment.',
              },
              {
                step: '03',
                title: 'Receive & Enjoy',
                description: 'Get your order delivered to your door in Kigali.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <div className="text-5xl font-bold text-[#2B2D5E] mb-4 tracking-widest">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-[#F7F4EF] mb-2 tracking-widest">
                  {item.title}
                </h3>
                <p className="text-[#C9BFA8] font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="section section-light py-20 md:py-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#F7F4EF] tracking-widest mb-4">
              Have a Vision?
            </h2>
            <p className="text-[#C9BFA8] font-light text-lg mb-8">
              Create your custom denim piece. Tell us your story, and we'll bring it to life.
            </p>
            <Link href="/custom">
              <a className="inline-block px-8 py-3 bg-[#2B2D5E] text-[#F7F4EF] rounded font-semibold tracking-widest hover:bg-[#3B5070] transition-colors">
                Start Custom Order
              </a>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
