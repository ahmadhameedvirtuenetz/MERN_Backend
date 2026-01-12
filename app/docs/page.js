import Link from 'next/link';
import { Terminal, Server, Database, Shield, Layers, Rocket, ArrowRight } from 'lucide-react';

const categories = [
  {
    icon: Terminal,
    title: 'Node.js Fundamentals',
    slug: 'nodejs',
    description: 'Core concepts, modules, async patterns, and runtime essentials.',
    firstDoc: 'introduction',
  },
  {
    icon: Server,
    title: 'Express.js Framework',
    slug: 'expressjs',
    description: 'Routing, middleware, REST APIs, and application architecture.',
    firstDoc: 'getting-started',
  },
  {
    icon: Database,
    title: 'MongoDB & Mongoose',
    slug: 'mongodb',
    description: 'Database design, queries, aggregation, and ODM patterns.',
    firstDoc: 'introduction',
  },
  {
    icon: Shield,
    title: 'Authentication & Security',
    slug: 'authentication',
    description: 'JWT, sessions, encryption, and security best practices.',
    firstDoc: 'introduction',
  },
  {
    icon: Layers,
    title: 'API Development',
    slug: 'api-development',
    description: 'RESTful design, validation, error handling, and documentation.',
    firstDoc: 'rest-principles',
  },
  {
    icon: Rocket,
    title: 'Deployment & DevOps',
    slug: 'deployment',
    description: 'CI/CD, containers, cloud platforms, and production setup.',
    firstDoc: 'introduction',
  },
];

export default function DocsIndexPage() {
  return (
    <div className="p-8 lg:p-12 max-w-5xl">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          Documentation
        </h1>
        <p className="text-xl text-zinc-400 leading-relaxed">
          Comprehensive guides for building production-ready backend applications 
          with the MERN stack. Choose a topic to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category, index) => (
          <Link
            key={index}
            href={`/docs/${category.slug}/${category.firstDoc}`}
            className="group p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-green-500/30 transition-all hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-green-500/10 transition-colors shrink-0">
                <category.icon className="w-6 h-6 text-zinc-400 group-hover:text-green-500 transition-colors" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1 group-hover:text-green-400 transition-colors flex items-center gap-2">
                  {category.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {category.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
