'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye,
  EyeOff,
  MoreVertical,
  FileText,
  Filter
} from 'lucide-react';

export default function AdminDocsPage() {
  const [docs, setDocs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [docsRes, catsRes] = await Promise.all([
        fetch('/api/docs'),
        fetch('/api/categories')
      ]);
      
      const docsData = await docsRes.json();
      const catsData = await catsRes.json();
      
      setDocs(docsData.data || []);
      setCategories(catsData.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/docs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setDocs(docs.filter(d => d._id !== id));
        setDeleteModal(null);
      }
    } catch (error) {
      console.error('Error deleting doc:', error);
    }
  };

  const togglePublish = async (doc) => {
    try {
      const res = await fetch(`/api/docs/${doc._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !doc.isPublished })
      });
      
      if (res.ok) {
        setDocs(docs.map(d => 
          d._id === doc._id ? { ...d, isPublished: !d.isPublished } : d
        ));
      }
    } catch (error) {
      console.error('Error updating doc:', error);
    }
  };

  const filteredDocs = docs.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !filterCategory || doc.category?._id === filterCategory;
    const matchesStatus = !filterStatus || 
      (filterStatus === 'published' ? doc.isPublished : !doc.isPublished);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Documents</h1>
          <p className="text-zinc-400 mt-1">Manage your documentation content</p>
        </div>
        <Link
          href="/admin/docs/new"
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Document
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-green-500"
          />
        </div>
        <div className="flex gap-3">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-green-500"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-green-500"
          >
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Docs List */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="spinner mx-auto mb-4" />
            <p className="text-zinc-500">Loading documents...</p>
          </div>
        ) : filteredDocs.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
            <h3 className="text-lg font-medium mb-2">No documents found</h3>
            <p className="text-zinc-500 mb-4">
              {searchQuery || filterCategory || filterStatus 
                ? 'Try adjusting your filters'
                : 'Get started by creating your first document'}
            </p>
            <Link
              href="/admin/docs/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Document
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Title</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400 hidden md:table-cell">Category</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400 hidden sm:table-cell">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400 hidden lg:table-cell">Updated</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => (
                <tr key={doc._id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                  <td className="px-6 py-4">
                    <div>
                      <Link 
                        href={`/admin/docs/${doc._id}`}
                        className="font-medium hover:text-green-400 transition-colors"
                      >
                        {doc.title}
                      </Link>
                      <p className="text-sm text-zinc-500 truncate max-w-xs">{doc.excerpt}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">
                      {doc.category?.name || 'Uncategorized'}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span className={`px-2 py-1 rounded text-xs ${
                      doc.isPublished 
                        ? 'bg-green-500/10 text-green-400' 
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      {doc.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500 hidden lg:table-cell">
                    {new Date(doc.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => togglePublish(doc)}
                        className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                        title={doc.isPublished ? 'Unpublish' : 'Publish'}
                      >
                        {doc.isPublished ? (
                          <EyeOff className="w-4 h-4 text-zinc-400" />
                        ) : (
                          <Eye className="w-4 h-4 text-zinc-400" />
                        )}
                      </button>
                      <Link
                        href={`/admin/docs/${doc._id}`}
                        className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-zinc-400" />
                      </Link>
                      <button
                        onClick={() => setDeleteModal(doc)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-2">Delete Document</h3>
            <p className="text-zinc-400 mb-6">
              Are you sure you want to delete "{deleteModal.title}"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteModal._id)}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
