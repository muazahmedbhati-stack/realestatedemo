/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InsightModal } from './components/InsightModal';
import { LegalModal } from './components/LegalModal';
import { SearchModal } from './components/SearchModal';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SavedPropertiesProvider } from './context/SavedPropertiesContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import type { InsightArticle } from './types/property';

function AppShell() {
  const { pathname } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeInsight, setActiveInsight] = useState<InsightArticle | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  const renderPage = () => {
    if (normalizedPath === '/') {
      return <HomePage onSelectInsight={setActiveInsight} />;
    }
    if (normalizedPath === '/properties') {
      return <PropertiesPage />;
    }
    if (normalizedPath.startsWith('/properties/')) {
      const slug = normalizedPath.slice('/properties/'.length);
      return <PropertyDetailPage slug={slug} />;
    }
    if (normalizedPath === '/about') {
      return <AboutPage />;
    }
    if (normalizedPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onSelectInsight={setActiveInsight} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#20231F]">
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onOpenLegal={setLegalDoc} />

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <InsightModal
        article={activeInsight}
        onClose={() => setActiveInsight(null)}
      />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <SavedPropertiesProvider>
        <AppShell />
      </SavedPropertiesProvider>
    </RouterProvider>
  );
}
