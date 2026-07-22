import React, { useState } from "react";
import { FolderTree, Plus, Edit, Sparkles, Image, Check } from "lucide-react";
import { CATEGORIES } from "../data/mockData";
import { Card, SectionTitle, Button, Badge } from "../components/common/Primitives";

export function CategoriesPage({ notify }) {
  const [categories, setCategories] = useState(CATEGORIES);
  const [newCat, setNewCat] = useState({ name: "", sub: "", featured: false });

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCat.name) return;
    const created = {
      id: `CAT-${categories.length + 1}`,
      name: newCat.name,
      sub: newCat.sub ? newCat.sub.split(",").map((s) => s.trim()) : ["General"],
      products: 0,
      active: true,
      featured: newCat.featured,
      image: "🧵"
    };
    setCategories([...categories, created]);
    setNewCat({ name: "", sub: "", featured: false });
    notify(`Category "${created.name}" created!`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Category List Cards */}
      <div className="lg:col-span-2 space-y-4">
        {categories.map((c) => (
          <Card key={c.id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-2xl shadow-sm">
                  {c.image}
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-100">{c.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">{c.products} active products</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {c.featured && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                    Featured
                  </span>
                )}
                <Badge status={c.active ? "Active" : "Expired"} />
                <button
                  onClick={() => notify(`Editing category ${c.name}`)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  <Edit size={15} />
                </button>
              </div>
            </div>
            {/* Subcategories tags */}
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60">
              {c.sub.map((s) => (
                <span
                  key={s}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Add Category Form Card */}
      <Card>
        <SectionTitle title="Add Category" subtitle="Create new catalog grouping" />
        <form onSubmit={handleCreateCategory} className="space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-500">Category Name</label>
            <input
              required
              value={newCat.name}
              onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
              placeholder="e.g. Designer Dupattas"
              className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500">Subcategories (comma separated)</label>
            <input
              value={newCat.sub}
              onChange={(e) => setNewCat({ ...newCat, sub: e.target.value })}
              placeholder="e.g. Silk, Banarasi, Cotton"
              className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500">SEO Slug</label>
            <input
              placeholder="e.g. designer-dupattas"
              className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
            />
          </div>

          {/* Banner Upload Box */}
          <div className="w-full h-24 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-indigo-500 transition-colors">
            <Image size={20} className="mb-1 text-slate-400" />
            <span>Upload category banner image</span>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={newCat.featured}
              onChange={(e) => setNewCat({ ...newCat, featured: e.target.checked })}
              className="rounded accent-indigo-600"
            />
            Mark as featured category on store homepage
          </label>

          <Button variant="primary" type="submit" className="w-full justify-center mt-2">
            Create Category
          </Button>
        </form>
      </Card>
    </div>
  );
}
