import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock, Tag, Edit } from 'lucide-react';
import dbConnect from '@/lib/mongodb';
import Category from '@/models/Category';
import Doc from '@/models/Doc';
import MarkdownContent from '@/components/MarkdownContent';

async function getDoc(categorySlug, docSlug) {
  try {
    await dbConnect();
    
    const category = await Category.findOne({ slug: categorySlug }).lean();
    if (!category) return null;

    const doc = await Doc.findOne({ 
      slug: docSlug, 
      category: category._id,
      isPublished: true 
    })
      .populate('category', 'name slug')
      .lean();

    if (!doc) return null;

    // Get prev/next docs
    const allDocs = await Doc.find({ 
      category: category._id,
      isPublished: true 
    })
      .select('title slug order')
      .sort({ order: 1 })
      .lean();

    const currentIndex = allDocs.findIndex(d => d._id.toString() === doc._id.toString());
    const prevDoc = currentIndex > 0 ? allDocs[currentIndex - 1] : null;
    const nextDoc = currentIndex < allDocs.length - 1 ? allDocs[currentIndex + 1] : null;

    return {
      doc: {
        ...doc,
        _id: doc._id.toString(),
        category: {
          ...doc.category,
          _id: doc.category._id.toString(),
        },
      },
      prevDoc: prevDoc ? { ...prevDoc, _id: prevDoc._id.toString() } : null,
      nextDoc: nextDoc ? { ...nextDoc, _id: nextDoc._id.toString() } : null,
    };
  } catch (error) {
    console.error('Error fetching doc:', error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const result = await getDoc(params.category, params.slug);
  
  if (!result) {
    return {
      title: 'Not Found - MERN Docs',
    };
  }

  return {
    title: `${result.doc.title} - MERN Docs`,
    description: result.doc.excerpt || `Learn about ${result.doc.title} in our comprehensive MERN stack documentation.`,
  };
}

export default async function DocPage({ params }) {
  const result = await getDoc(params.category, params.slug);

  if (!result) {
    notFound();
  }

  const { doc, prevDoc, nextDoc } = result;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-zinc-800">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href={`/docs/${doc.category.slug}`}
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {doc.category.name}
            </Link>
          </div>
          <Link
            href={`/admin/docs/${doc._id}`}
            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
        </div>
      </header>

      {/* Content */}
      <article className="px-8 lg:px-12 py-10 max-w-4xl">
        {/* Title Section */}
        <div className="mb-8 pb-8 border-b border-zinc-800">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">
            {doc.title}
          </h1>
          
          {doc.excerpt && (
            <p className="text-lg text-zinc-400 leading-relaxed mb-4">
              {doc.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Updated {new Date(doc.updatedAt).toLocaleDateString()}</span>
            </div>
            {doc.tags?.length > 0 && (
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <div className="flex gap-2">
                  {doc.tags.map((tag, i) => (
                    <span key={i} className="bg-zinc-800 px-2 py-0.5 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Markdown Content */}
        <MarkdownContent content={doc.content} />

        {/* Navigation */}
        <nav className="mt-12 pt-8 border-t border-zinc-800">
          <div className="flex items-center justify-between gap-4">
            {prevDoc ? (
              <Link
                href={`/docs/${doc.category.slug}/${prevDoc.slug}`}
                className="group flex-1 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all"
              >
                <div className="flex items-center gap-2 text-sm text-zinc-500 mb-1">
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </div>
                <div className="font-medium group-hover:text-green-400 transition-colors">
                  {prevDoc.title}
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {nextDoc ? (
              <Link
                href={`/docs/${doc.category.slug}/${nextDoc.slug}`}
                className="group flex-1 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all text-right"
              >
                <div className="flex items-center justify-end gap-2 text-sm text-zinc-500 mb-1">
                  Next
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="font-medium group-hover:text-green-400 transition-colors">
                  {nextDoc.title}
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}
          </div>
        </nav>
      </article>
    </div>
  );
}
