import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import type { Product } from './types';

const mockProducts: Product[] = [
  { id: 'prod_001', name: 'UI/UX Design Course', price: 149.00, description: 'A comprehensive course on modern UI/UX principles, from wireframing to prototyping.', imageUrl: 'https://picsum.photos/seed/course/400/300', category: 'Courses', payhipUrl: 'https://payhip.com/b/YjAf' },
  { id: 'prod_002', name: 'Minimalist Icon Set', price: 29.00, description: 'Over 500 vector icons perfect for web and mobile projects. Clean and professional.', imageUrl: 'https://picsum.photos/seed/icons/400/300', category: 'Assets', payhipUrl: 'https://payhip.com/b/2bQp' },
  { id: 'prod_003', name: 'E-book: The Art of Code', price: 19.99, description: 'Learn about writing clean, efficient, and maintainable code in this best-selling e-book.', imageUrl: 'https://picsum.photos/seed/ebook/400/300', category: 'E-Books', payhipUrl: 'https://payhip.com/b/O1z2' },
  { id: 'prod_004', name: 'Project Management Template', price: 49.00, description: 'A Notion template to organize your projects, tasks, and team collaboration seamlessly.', imageUrl: 'https://picsum.photos/seed/template/400/300', category: 'Templates', payhipUrl: 'https://payhip.com/b/jVv3' },
  { id: 'prod_005', name: 'Photography Preset Pack', price: 39.00, description: 'A collection of 20 professional Lightroom presets for stunning landscape photos.', imageUrl: 'https://picsum.photos/seed/presets/400/300', category: 'Assets', payhipUrl: 'https://payhip.com/b/rE4r' },
  { id: 'prod_006', name: 'React for Beginners Course', price: 99.00, description: 'Get started with React and build your first web application from scratch.', imageUrl: 'https://picsum.photos/seed/react/400/300', category: 'Courses', payhipUrl: 'https://payhip.com/b/tY5t' },
  { id: 'prod_007', name: 'Social Media Kit', price: 59.00, description: 'Canva templates for Instagram posts, stories, and Facebook banners.', imageUrl: 'https://picsum.photos/seed/social/400/300', category: 'Templates', payhipUrl: 'https://payhip.com/b/uI6u' },
  { id: 'prod_008', name: 'Digital Planner 2024', price: 15.00, description: 'A hyperlinked PDF planner for GoodNotes, Notability, and other apps.', imageUrl: 'https://picsum.photos/seed/planner/400/300', category: 'Templates', payhipUrl: 'https://payhip.com/b/wP7w' },
];

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const allCategories = new Set(mockProducts.map(p => p.category));
    return ['All', ...Array.from(allCategories)];
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return mockProducts;
    }
    return mockProducts.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <Sidebar 
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <div className="flex-1">
              <ProductGrid products={filteredProducts} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;