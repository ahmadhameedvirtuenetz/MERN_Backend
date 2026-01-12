'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Plus, 
  Edit, 
  Trash2, 
  FolderOpen,
  Eye,
  EyeOff,
  GripVertical
} from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      setCategories(data.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCategories(categories.filter(c => c._id !== id));
        setDeleteModal(null);
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  const togglePublish = async (cat) => {
    try {
      const res = await fetch(`/api/categories/${cat._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !cat.isPublished })
      });
      
      if (res.ok) {
        setCategories(categories.map(c => 
          c._id === cat._id ? { ...c, isPublished: !c.isPublished } : c
        ));
      }
    } catch (error) {
      console.error('Error updating category:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-zinc-400 mt-1">Organize your documentation</p>
        </div>
        <Link
          href="/admin/categories/new"
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Category
        </Link>
      </div>

      {/* Categories List */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="spinner mx-auto mb-4" />
            <p className="text-zinc-500">Loading categories...</p>
          </div>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center">
            <FolderOpen className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
            <h3 className="text-lg font-medium mb-2">No categories yet</h3>
            <p className="text-zinc-500 mb-4">
              Create categories to organize your documentation
            </p>
            <Link
              href="/admin/categories/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Category
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-zinc-800">
            {categories
              .sort((a, b) => a.order - b.order)
              .map((cat) => (
              <div 
                key={cat._id} 
                className="flex items-center justify-between p-4 hover:bg-zinc-800/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="text-zinc-600 cursor-grab">
                    <GripVertical className="w-5 h-5" />
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                    <FolderOpen className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div>
                    <Link 
                      href={`/admin/categories/${cat._id}`}
                      className="font-medium hover:text-green-400 transition-colors"
                    >
                      {cat.name}
                    </Link>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-zinc-500">/docs/{cat.slug}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        cat.isPublished 
                          ? 'bg-green-500/10 text-green-400' 
                          : 'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {cat.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-500 mr-4">
                    Order: {cat.order}
                  </span>
                  <button
                    onClick={() => togglePublish(cat)}
                    className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                    title={cat.isPublished ? 'Unpublish' : 'Publish'}
                  >
                    {cat.isPublished ? (
                      <EyeOff className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-zinc-400" />
                    )}
                  </button>
                  <Link
                    href={`/admin/categories/${cat._id}`}
                    className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <button
                    onClick={() => setDeleteModal(cat)}
                    className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-2">Delete Category</h3>
            <p className="text-zinc-400 mb-6">
              Are you sure you want to delete "{deleteModal.name}"? All documents in this category will become uncategorized.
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
