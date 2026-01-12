import Link from 'next/link';
import { 
  Database, 
  Server, 
  Code2, 
  Zap, 
  Shield, 
  Rocket,
  BookOpen,
  Terminal,
  Layers,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    icon: Server,
    title: 'Node.js',
    description: 'Master server-side JavaScript with async programming, modules, and the Node.js runtime.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Zap,
    title: 'Express.js',
    description: 'Build robust APIs with routing, middleware, authentication, and error handling.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Database,
    title: 'MongoDB',
    description: 'Design schemas, perform CRUD operations, and master aggregation pipelines.',
    color: 'from-green-600 to-teal-600',
  },
  {
    icon: Shield,
    title: 'Authentication',
    description: 'Implement JWT, sessions, OAuth, and secure your applications.',
    color: 'from-purple-500 to-indigo-600',
  },
];

const categories = [
  {
    icon: Terminal,
    title: 'Node.js Fundamentals',
    slug: 'nodejs',
    description: 'Core concepts, modules, async patterns, and runtime essentials.',
    docCount: 12,
  },
  {
    icon: Server,
    title: 'Express.js Framework',
    slug: 'expressjs',
    description: 'Routing, middleware, REST APIs, and application architecture.',
    docCount: 15,
  },
  {
    icon: Database,
    title: 'MongoDB & Mongoose',
    slug: 'mongodb',
    description: 'Database design, queries, aggregation, and ODM patterns.',
    docCount: 14,
  },
  {
    icon: Shield,
    title: 'Authentication & Security',
    slug: 'authentication',
    description: 'JWT, sessions, encryption, and security best practices.',
    docCount: 8,
  },
  {
    icon: Layers,
    title: 'API Development',
    slug: 'api-development',
    description: 'RESTful design, validation, error handling, and documentation.',
    docCount: 10,
  },
  {
    icon: Rocket,
    title: 'Deployment & DevOps',
    slug: 'deployment',
    description: 'CI/CD, containers, cloud platforms, and production setup.',
    docCount: 6,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">MERN Docs</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link 
                href="/docs/nodejs/introduction" 
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                Documentation
              </Link>
              <Link 
                href="/admin" 
                className="text-sm bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors"
              >
                Admin Panel
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-500/5 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800/50 rounded-full text-sm text-zinc-400 mb-8 border border-zinc-700/50">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Backend Development Guide
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Master the{' '}
            <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              MERN Backend
            </span>
          </h1>
          
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Comprehensive documentation for building production-ready APIs with 
            Node.js, Express.js, and MongoDB. From fundamentals to deployment.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link 
              href="/docs/nodejs/introduction"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
            >
              <BookOpen className="w-5 h-5" />
              Start Learning
            </Link>
            <Link 
              href="/docs/expressjs/getting-started"
              className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-6 py-3 rounded-xl font-semibold transition-all border border-zinc-700"
            >
              Quick Start Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-all hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Documentation Categories</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Explore comprehensive guides organized by topic. Each section builds 
              on the previous, creating a complete learning path.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Link 
                key={index}
                href={`/docs/${category.slug}/introduction`}
                className="group p-6 bg-zinc-800/30 rounded-2xl border border-zinc-800 hover:border-green-500/50 transition-all hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-green-500/10 transition-colors">
                    <category.icon className="w-5 h-5 text-zinc-400 group-hover:text-green-500 transition-colors" />
                  </div>
                  <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded-full">
                    {category.docCount} docs
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-green-400 transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-8 sm:p-12 bg-gradient-to-b from-zinc-800/50 to-zinc-900/50 rounded-3xl border border-zinc-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-transparent to-emerald-500/10" />
            <div className="relative">
              <h2 className="text-3xl font-bold mb-4">Ready to build something amazing?</h2>
              <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
                Start with the fundamentals or jump straight into advanced topics. 
                Our documentation guides you every step of the way.
              </p>
              <Link 
                href="/docs/nodejs/introduction"
                className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-zinc-200 transition-all"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold">MERN Docs</span>
          </div>
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} MERN Backend Documentation. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
