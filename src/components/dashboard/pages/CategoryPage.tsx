import React, { useState, useEffect } from "react";
import { Plus, Image as ImageIcon, Edit3, Layers } from "lucide-react";
import { Switch } from "../../ui/switch";
import { addCategory,getCategory } from '../../../services/categoryService';

interface Category {
  id: number;
  name: string;
  description: string;
  imageUrl?: string;
  displayOrder: number;
  isActiveCategory: boolean;
}

const CategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [newCategory, setNewCategory] = useState({
    id: 0,
    name: "",
    description: "",
    imageUrl: "",
    displayOrder: 0,
    isActiveCategory: true,
  });

  const fetchCategories = async () => {
    try {
      const categoriesData = await getCategory();
      setCategories(categoriesData);
    } catch (err) {
      console.error("Error fetching dishes:", err);
    }
  };
  
  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setEditId(null);
    setNewCategory({
      id: 0,
      name: "",
      description: "",
      imageUrl: "",
      displayOrder: 0,
      isActiveCategory: true,
    });
    setShowModal(true);
  };

  const openEditModal = (cat: Category) => {
    setEditId(cat.id);
    setNewCategory({
      id: cat.id,
      name: cat.name,
      description: cat.description,
      imageUrl: cat.imageUrl || "",
      displayOrder: cat.displayOrder,
      isActiveCategory: cat.isActiveCategory,
    });
    setShowModal(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCategory({ ...newCategory, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

    const handleSave = async () => {
        try {
        const result = await addCategory(newCategory); // ✅ clean, no need for .status or .data
        console.log("✅ Category added successfully:", result);
        await fetchCategories(); // refresh list
        setNewCategory({
        id: 0,
        name: '',
        description: '',
        imageUrl: '',
        displayOrder: 0,
        isActiveCategory: true
      });
        setShowModal(false);
      } catch (error: any) {
        alert("❌ Failed to add Category");
        console.error("❌ API Error:", error.response?.data || error.message);
      }
    };
  

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Category Management
            </h1>
            <p className="text-gray-600">Manage your food categories</p>
          </div>

          <button
            onClick={openAddModal}
            className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* Category List (Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 hover:shadow-lg transition-all"
          >
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                {cat.imageUrl ? (
                  <img
                    src={cat.imageUrl}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{cat.name}</h3>
                <p className="text-sm text-gray-600">{cat.description}</p>

                <p className="text-xs text-gray-500 mt-1">
                  Order:{" "}
                  <span className="font-semibold">{cat.displayOrder}</span>
                </p>

                <p className="text-xs text-gray-500">
                  Status:{" "}
                  <span
                    className={
                      cat.isActiveCategory
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {cat.isActiveCategory ? "Active" : "Inactive"}
                  </span>
                </p>
              </div>

              <button
                onClick={() => openEditModal(cat)}
                className="bg-orange-50 hover:bg-orange-100 text-orange-600 p-2 rounded-lg"
              >
                <Edit3 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {editId ? "Edit Category" : "Add Category"}
                </h2>
              </div>
            </div>

            {/* Form */}
            <div className="p-6 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  value={newCategory.name}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, name: e.target.value })
                  }
                  placeholder="Enter category name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  value={newCategory.description}
                  onChange={(e) =>
                    setNewCategory({
                      ...newCategory,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter description"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Image
                </label>
                <input type="file" onChange={handleFileChange} />

                {newCategory.imageUrl && (
                  <img
                    src={newCategory.imageUrl}
                    className="mt-3 h-32 w-full rounded-lg object-cover"
                  />
                )}
              </div>

              {/* Order */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Order
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  value={newCategory.displayOrder}
                  onChange={(e) =>
                    setNewCategory({
                      ...newCategory,
                      displayOrder: parseInt(e.target.value),
                    })
                  }
                />
              </div>

              {/* Toggle */}
              <div className="flex items-center space-x-3">
                <span className="font-medium text-gray-700">Active</span>
                <Switch
                  checked={newCategory.isActiveCategory}
                  onCheckedChange={(val) =>
                    setNewCategory({ ...newCategory, isActiveCategory: val })
                  }
                />
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t p-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-3 bg-gray-100 rounded-xl font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
