import Sidebar from '@/components/Sidebar';
import dbConnect from '@/lib/mongodb';
import Category from '@/models/Category';
import Doc from '@/models/Doc';

async function getNavigationData() {
  try {
    await dbConnect();
    
    const categories = await Category.find({ isPublished: true })
      .sort({ order: 1 })
      .lean();
    
    const docs = await Doc.find({ isPublished: true })
      .select('title slug category order')
      .sort({ order: 1 })
      .lean();

    // Convert ObjectIds to strings for serialization
    return {
      categories: categories.map(cat => ({
        ...cat,
        _id: cat._id.toString(),
      })),
      docs: docs.map(doc => ({
        ...doc,
        _id: doc._id.toString(),
        category: doc.category?.toString(),
      })),
    };
  } catch (error) {
    console.error('Error fetching navigation data:', error);
    return { categories: [], docs: [] };
  }
}

export default async function DocsLayout({ children }) {
  const { categories, docs } = await getNavigationData();

  return (
    <div className="flex min-h-screen">
      <Sidebar categories={categories} docs={docs} />
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  );
}
