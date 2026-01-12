'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Terminal, 
  Server, 
  Database, 
  Shield, 
  Layers, 
  Rocket,
  ChevronDown,
  ChevronRight,
  FileText,
  Home
} from 'lucide-react';
import { useState, useEffect } from 'react';

const categoryIcons = {
  'nodejs': Terminal,
  'expressjs': Server,
  'mongodb': Database,
  'authentication': Shield,
  'api-development': Layers,
  'deployment': Rocket,
};

export default function Sidebar({ categories, docs }) {
  const pathname = usePathname();
  const [expandedCategories, setExpandedCategories] = useState({});

  // Auto-expand the current category
  useEffect(() => {
    if (pathname) {
      const parts = pathname.split('/');
      if (parts.length >= 3) {
        const currentCategory = parts[2];
        setExpandedCategories(prev => ({ ...prev, [currentCategory]: true }));
      }
    }
  }, [pathname]);

  const toggleCategory = (slug) => {
    setExpandedCategories(prev => ({
      ...prev,
      [slug]: !prev[slug]
    }));
  };

  // Group docs by category
  const docsByCategory = {};
  categories?.forEach(cat => {
    docsByCategory[cat.slug] = docs?.filter(doc => 
      doc.category?._id === cat._id || doc.category === cat._id
    ) || [];
  });

  return (
    <aside className="w-72 h-screen sticky top-0 border-r border-zinc-800 bg-[#0a0a0b] overflow-hidden flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-zinc-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight">MERN Docs</span>
            <p className="text-xs text-zinc-500">Backend Guide</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {/* Home Link */}
        <Link
          href="/"
          className={`sidebar-link ${pathname === '/' ? 'active' : ''}`}
        >
          <Home className="w-4 h-4" />
          Home
        </Link>

        <div className="pt-4">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-3 mb-2">
            Documentation
          </p>
        </div>

        {/* Categories */}
        {categories?.map((category) => {
          const Icon = categoryIcons[category.slug] || FileText;
          const isExpanded = expandedCategories[category.slug];
          const categoryDocs = docsByCategory[category.slug] || [];
          const isActive = pathname?.includes(`/docs/${category.slug}`);

          return (
            <div key={category._id} className="space-y-1">
              <button
                onClick={() => toggleCategory(category.slug)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-green-500/10 text-green-400' 
                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {/* Category Docs */}
              {isExpanded && categoryDocs.length > 0 && (
                <div className="ml-4 pl-4 border-l border-zinc-800 space-y-1">
                  {categoryDocs
                    .sort((a, b) => a.order - b.order)
                    .map((doc) => {
                      const docPath = `/docs/${category.slug}/${doc.slug}`;
                      const isDocActive = pathname === docPath;

                      return (
                        <Link
                          key={doc._id}
                          href={docPath}
                          className={`block px-3 py-1.5 rounded-lg text-sm transition-colors ${
                            isDocActive
                              ? 'bg-green-500/10 text-green-400 font-medium'
                              : 'text-zinc-500 hover:text-white hover:bg-zinc-800/50'
                          }`}
                        >
                          {doc.title}
                        </Link>
                      );
                    })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-zinc-800">
        <Link
          href="/admin"
          className="block w-full text-center py-2 px-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors"
        >
          Admin Panel
        </Link>
      </div>
    </aside>
  );
}
