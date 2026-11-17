import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CatalogSection } from './components/CatalogSection';
import { CompareFloatingModal } from './components/CompareFloatingModal';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DEMO_IPHONES, demoIPhoneRepository } from './data/iphones';
import { IPhoneProduct } from './types/iphone';

export default function App() {
  const [products, setProducts] = useState<IPhoneProduct[]>(DEMO_IPHONES);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<IPhoneProduct | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    async function loadCatalog() {
      try {
        const items = await demoIPhoneRepository.fetchAll();
        if (mounted) {
          setProducts(items);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }
    loadCatalog();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSelectProduct = useCallback((product: IPhoneProduct) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const handleToggleCompare = useCallback((product: IPhoneProduct) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, product.id];
    });
  }, []);

  const handleRemoveCompare = useCallback((productId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const handleClearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => products.find((item) => item.id === id))
        .filter((item): item is IPhoneProduct => Boolean(item)),
    [compareIds, products]
  );

  const featuredProducts = useMemo(
    () => products.filter((item) => item.featured),
    [products]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#030304] text-zinc-100">
        <Navbar />

        <main>
          <HeroSection />
          <CatalogSection
            products={products}
            isLoading={isLoading}
            compareIds={compareIds}
            onSelectProduct={handleSelectProduct}
            onToggleCompare={handleToggleCompare}
          />
          <FeaturedCarousel
            products={featuredProducts}
            onSelectProduct={handleSelectProduct}
          />
          <WhyChooseUs />
        </main>

        <Footer hasCompareBar={compareIds.length > 0} />

        <CompareFloatingModal
          products={comparedProducts}
          onRemoveProduct={handleRemoveCompare}
          onClearAll={handleClearCompare}
          onInspectProduct={handleSelectProduct}
        />

        <ProductDetailModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      </div>
    </MotionConfig>
  );
}
