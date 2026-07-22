import React, { useState, useMemo } from "react";
import {
  Search, Plus, Upload, Download, Edit, Eye, Trash2, X, ChevronLeft, ChevronRight, Filter
} from "lucide-react";
import { PRODUCTS } from "../data/mockData";
import { Card, Button, Table, Row, Td, Badge, EmptyState, ConfirmDialog, Drawer, Modal, RenderImageOrEmoji } from "../components/common/Primitives";

export function ProductsPage({ notify }) {
  const [productList, setProductList] = useState(PRODUCTS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selected, setSelected] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [drawerProduct, setDrawerProduct] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: "", sku: "", category: "Sarees", brand: "UNGAL JAULEE Heritage",
    fabric: "Cotton", color: "Red", size: "Free", stock: 25, price: 1999, discount: 10, hsn: "5208", img: "🧵"
  });

  const categories = ["All", ...new Set(productList.map((p) => p.category))];

  const filtered = useMemo(() => {
    return productList.filter((p) => {
      const matchCat = categoryFilter === "All" || p.category === categoryFilter;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [productList, search, categoryFilter]);

  const toggleSelect = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    if (selected.length === filtered.length) {
      setSelected([]);
    } else {
      setSelected(filtered.map((p) => p.id));
    }
  };

  const handleDelete = (id) => {
    if (id === "bulk") {
      setProductList((prev) => prev.filter((p) => !selected.includes(p.id)));
      setSelected([]);
      notify(`${selected.length} products deleted`);
    } else {
      setProductList((prev) => prev.filter((p) => p.id !== id));
      notify("Product removed from catalog");
    }
    setConfirmDeleteId(null);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.sku) {
      notify("Please fill in Product Name and SKU");
      return;
    }
    const created = {
      ...newProduct,
      id: `PRD-${1000 + productList.length + 1}`,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      discount: Number(newProduct.discount),
      status: Number(newProduct.stock) > 10 ? "Active" : Number(newProduct.stock) > 0 ? "Low Stock" : "Out of Stock"
    };
    setProductList([created, ...productList]);
    setShowAddModal(false);
    notify(`Product "${created.name}" added successfully!`);
    setNewProduct({
      name: "", sku: "", category: "Sarees", brand: "UNGAL JAULEE Heritage",
      fabric: "Cotton", color: "Red", size: "Free", stock: 25, price: 1999, discount: 10, hsn: "5208", img: "🧵"
    });
  };

  return (
    <div className="space-y-5">
      <Card noPad>
        {/* Top Header Controls */}
        <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Product Management</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{filtered.length} products available</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" icon={Upload} onClick={() => notify("CSV Import template generated")}>Import</Button>
            <Button variant="outline" size="sm" icon={Download} onClick={() => notify("Catalog exported as CSV")}>Export</Button>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddModal(true)}>Add Product</Button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-5 pt-4 flex flex-col md:flex-row gap-3 md:items-center">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl flex-1 bg-slate-100 dark:bg-slate-800">
            <Search size={16} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, SKU, or brand..."
              className="bg-transparent outline-none text-xs w-full text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategoryFilter(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${categoryFilter === c
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Bulk Operations Toolbar */}
        {selected.length > 0 && (
          <div className="px-5 pb-3 flex items-center gap-3 animate-fade-in">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{selected.length} items selected</span>
            <Button variant="ghost" size="sm" icon={Edit} onClick={() => notify("Bulk update trigger")}>Bulk Edit</Button>
            <Button variant="danger" size="sm" icon={Trash2} onClick={() => setConfirmDeleteId("bulk")}>Delete Selected</Button>
          </div>
        )}

        {/* Products Table */}
        {filtered.length === 0 ? (
          <EmptyState title="No products found" subtitle="Try adjusting your search query or category filter" />
        ) : (
          <div className="px-5 pb-5">
            <Table headers={[
              <input type="checkbox" checked={selected.length === filtered.length} onChange={toggleSelectAll} className="rounded accent-indigo-600" />,
              "Product", "SKU", "Category", "Fabric & Specs", "Stock", "Price", "Status", "Actions"
            ]}>
              {filtered.map((p) => (
                <Row key={p.id}>
                  <Td>
                    <input type="checkbox" checked={selected.includes(p.id)} onChange={() => toggleSelect(p.id)} className="rounded accent-indigo-600" />
                  </Td>
                  <Td>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-slate-100 dark:bg-slate-700/60 shadow-inner overflow-hidden p-0.5">
                        <RenderImageOrEmoji src={p.img} alt={p.name} className="w-8 h-8 object-contain" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100 text-xs">{p.name}</p>
                        <p className="text-[10px] text-slate-400">{p.brand}</p>
                      </div>
                    </div>
                  </Td>
                  <Td className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">{p.sku}</Td>
                  <Td className="text-xs font-medium">{p.category}</Td>
                  <Td className="text-xs text-slate-500">{p.fabric} · {p.color} · {p.size}</Td>
                  <Td className="font-semibold text-xs">
                    <span className={p.stock === 0 ? "text-rose-500 font-bold" : p.stock < 10 ? "text-amber-500 font-bold" : ""}>
                      {p.stock} units
                    </span>
                  </Td>
                  <Td>
                    <div>
                      <span className="font-extrabold text-xs">₹{p.price.toLocaleString("en-IN")}</span>
                      {p.discount > 0 && <span className="text-emerald-500 text-[10px] font-bold ml-1">-{p.discount}%</span>}
                    </div>
                  </Td>
                  <Td><Badge status={p.status} /></Td>
                  <Td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setDrawerProduct(p)} className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50">
                        <Eye size={15} />
                      </button>
                      <button onClick={() => setDrawerProduct(p)} className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50">
                        <Edit size={15} />
                      </button>
                      <button onClick={() => setConfirmDeleteId(p.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </Td>
                </Row>
              ))}
            </Table>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between mt-4 text-xs">
              <span className="text-slate-400">Showing 1-{filtered.length} of {filtered.length} products</span>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><ChevronLeft size={15} /></button>
                <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">1</span>
                <button className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><ChevronRight size={15} /></button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Drawer Detail & Edit */}
      {drawerProduct && (
        <Drawer open={!!drawerProduct} title="Product Profile & Specs" onClose={() => setDrawerProduct(null)}>
          <div className="space-y-4">
            <div className="w-full h-36 rounded-2xl bg-gradient-to-tr from-slate-100 to-indigo-50 dark:from-slate-700 dark:to-indigo-950 flex items-center justify-center text-7xl shadow-inner overflow-hidden p-4">
              <RenderImageOrEmoji src={drawerProduct.img} alt={drawerProduct.name} className="w-24 h-24 object-contain" />
            </div>
            <div>
              <h4 className="font-extrabold text-lg text-slate-800 dark:text-slate-100">{drawerProduct.name}</h4>
              <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-bold">{drawerProduct.sku}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40">
              <div><p className="text-slate-400">Category</p><p className="font-bold">{drawerProduct.category}</p></div>
              <div><p className="text-slate-400">Brand</p><p className="font-bold">{drawerProduct.brand}</p></div>
              <div><p className="text-slate-400">Fabric Type</p><p className="font-bold">{drawerProduct.fabric}</p></div>
              <div><p className="text-slate-400">Color Shade</p><p className="font-bold">{drawerProduct.color}</p></div>
              <div><p className="text-slate-400">Size / Fit</p><p className="font-bold">{drawerProduct.size}</p></div>
              <div><p className="text-slate-400">HSN Tax Code</p><p className="font-bold">{drawerProduct.hsn || "5208"}</p></div>
              <div><p className="text-slate-400">Stock Available</p><p className="font-bold">{drawerProduct.stock} units</p></div>
              <div><p className="text-slate-400">Retail Price</p><p className="font-bold text-indigo-600">₹{drawerProduct.price.toLocaleString("en-IN")}</p></div>
            </div>
            <div className="flex gap-2 pt-4">
              <Button variant="primary" className="flex-1 justify-center" onClick={() => { setDrawerProduct(null); notify("Product updated"); }}>
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setDrawerProduct(null)}>Close</Button>
            </div>
          </div>
        </Drawer>
      )}

      {/* Modal Add Product */}
      {showAddModal && (
        <Modal open={showAddModal} title="Add New Textile Product" onClose={() => setShowAddModal(false)}>
          <form onSubmit={handleAddProduct} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="text-xs font-bold text-slate-500">Product Name</label>
                <input
                  required
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="e.g. Kanchipuram Pure Silk Saree"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">SKU Code</label>
                <input
                  required
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                  placeholder="e.g. SAR-SLK-099"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                >
                  <option>Sarees</option>
                  <option>Men's Shirts</option>
                  <option>Kurtis</option>
                  <option>Kids Wear</option>
                  <option>Home Linen</option>
                  <option>Men's Wear</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Fabric Type</label>
                <input
                  value={newProduct.fabric}
                  onChange={(e) => setNewProduct({ ...newProduct, fabric: e.target.value })}
                  placeholder="e.g. 100% Cotton"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Color</label>
                <input
                  value={newProduct.color}
                  onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
                  placeholder="e.g. Royal Blue"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Price (₹)</label>
                <input
                  type="number"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Initial Stock</label>
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-700 outline-none font-medium"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Create Product</Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        open={!!confirmDeleteId}
        title={confirmDeleteId === "bulk" ? "Delete selected products?" : "Delete product?"}
        body="This item will be permanently removed from your textile inventory."
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => handleDelete(confirmDeleteId)}
      />
    </div>
  );
}
