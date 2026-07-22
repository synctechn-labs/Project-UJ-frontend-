import React, { useState } from "react";
import { Newspaper, Plus, Eye, Edit } from "lucide-react";
import { BLOGS } from "../data/mockData";
import { Card, SectionTitle, Button, Table, Row, Td, Badge, Modal } from "../components/common/Primitives";

export function BlogsPage({ notify }) {
  const [blogs, setBlogs] = useState(BLOGS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const handleCreateBlog = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    const created = {
      id: `BLOG-${100 + blogs.length + 1}`,
      title: newTitle,
      category: "Textile Guide",
      author: "UNGAL JAULEE Editorial",
      views: 0,
      date: "21 Jul 2026",
      status: "Published"
    };
    setBlogs([created, ...blogs]);
    setShowAddModal(false);
    setNewTitle("");
    notify("Blog post published!");
  };

  return (
    <div className="space-y-5">
      <Card noPad>
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Fashion & Textile Blog Manager</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Content articles, care guides, and SEO stories</p>
          </div>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddModal(true)}>
            New Article
          </Button>
        </div>

        <div className="p-5">
          <Table headers={["Article Title", "Category", "Author", "Views", "Published Date", "Status"]}>
            {blogs.map((b) => (
              <Row key={b.id}>
                <Td className="font-bold text-xs text-slate-800 dark:text-slate-100">{b.title}</Td>
                <Td className="text-xs">{b.category}</Td>
                <Td className="text-xs">{b.author}</Td>
                <Td className="font-bold text-xs">{b.views.toLocaleString("en-IN")}</Td>
                <Td className="text-xs">{b.date}</Td>
                <Td><Badge status={b.status} /></Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>

      {showAddModal && (
        <Modal open={showAddModal} title="Create Blog Article" onClose={() => setShowAddModal(false)}>
          <form onSubmit={handleCreateBlog} className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-500">Article Title</label>
              <input
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. How Handloom Cotton is Woven in Kanchipuram"
                className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
              />
            </div>
            <div>
              <label className="font-bold text-slate-500">Body Content Preview</label>
              <textarea
                rows={4}
                placeholder="Write article summary..."
                className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium resize-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3">
              <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Publish Story</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
