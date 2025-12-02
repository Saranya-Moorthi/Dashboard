import React, { useState ,useEffect} from 'react';
import { Plus, Edit, Trash2, Eye, Upload } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { Dish } from '../../../types';
import { getDishes, addDish ,uploadDishImage} from '../../../services/dishService';
import { getCategories} from '../../../services/categoryService';

const DishesPage: React.FC = () => {
  const { user } = useAuth();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

    const [newDish, setNewDish] = useState({
    id:0,
    name: '',
    description: '',
    price: 0,
    categoryid: 0,
    imageUrl: '',
    isAvailable: true ,
    preparationTime: 15,
    //tenantid:''
  });

const [categories, setCategory] = useState<{ value: number; label: string }[]>([]);
const [selectedCategory, setselectedCategory] = useState<string>("All");

 const fetchDishes = async () => {
  try {
    const dishesData = await getDishes();
    setDishes(dishesData);
  } catch (err) {
    console.error("Error fetching dishes:", err);
  }
};

useEffect(() => {
  const fetchCategories = async () => {
    try {
      const categoriesData = await getCategories();
      setCategory(categoriesData);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

   
  fetchCategories();
  fetchDishes();
}, []);


  //const categories = ['All', 'Appetizers', 'Main Course', 'Desserts', 'Beverages'];

  const filteredDishes = selectedCategory === 'All' 
    ? dishes 
    : dishes.filter(dish => dish.categoryId.toString() === selectedCategory);

  //const filteredDishes = dishes;

  const canEdit = user?.role === 'Admin' || true;

const uploadImage = async (file: File) => {
  try {
    const imageUrl = await uploadDishImage(file);
    return imageUrl; // already returns URL like https://localhost:7190/uploads/dishes/abc.png
  } catch (err) {
    console.error("❌ Image upload failed:", err);
    throw err;
  }
};

  const handleAddDish = async () => {
      try {
      const result = await addDish(newDish); // ✅ clean, no need for .status or .data
      console.log("✅ Dish added successfully:", result);
      await fetchDishes(); // refresh list
      setNewDish({
      id: 0,
      name: '',
      description: '',
      price: 0,
      categoryid: 0,
      imageUrl: '',
      isAvailable: true,
      preparationTime: 15,
    });
      setShowAddModal(false);
    } catch (error: any) {
      alert("❌ Failed to add dish");
      console.error("❌ API Error:", error.response?.data || error.message);
    }
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Dishes Management</h1>
            <p className="text-gray-600">Manage restaurant menu items and pricing</p>
          </div>
          {canEdit && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add New Dish</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
        <div className="flex flex-wrap gap-3">
          {/* All Button + Dynamic Categories */}
<button
  key="all"
  onClick={() => setselectedCategory("All")}
  className={`px-4 py-2 rounded-xl font-medium transition-all ${
    selectedCategory === "All"
      ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg"
      : "bg-orange-50 text-orange-600 hover:bg-orange-100"
  }`}
>
  All
</button>

{categories.map((cat) => (
  <button
    key={cat.value}
    onClick={() => setselectedCategory(cat.value.toString())}
    className={`px-4 py-2 rounded-xl font-medium transition-all ${
      selectedCategory === cat.value.toString()
        ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg"
        : "bg-orange-50 text-orange-600 hover:bg-orange-100"
    }`}
  >
    {cat.label}
  </button>
))}

       </div>
      </div>

      {/* Dishes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDishes.map((dish) => (
          <div key={dish.id} className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden hover:shadow-lg transition-all">
            {/* Dish Image */}
            <div className="relative h-48 bg-gradient-to-br from-orange-100 to-amber-100">
              <img
                src={dish.imageUrl}
                alt={dish.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  dish.isAvailable 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {dish.isAvailable ? 'Available' : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Dish Info */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900">{dish.name}</h3>
                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-lg text-xs font-semibold">
                  {dish.categoryName}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{dish.description}</p>

              {/* Pricing */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Base Price:</span>
                  <span className="font-medium">${dish.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GST ():</span>
                  <span className="font-medium">${(1/ 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-orange-600 pt-2 border-t border-gray-200">
                  <span>Final Price:</span>
                  <span>${dish.price.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-orange-50 text-orange-600 py-2 px-3 rounded-lg font-medium hover:bg-orange-100 transition-colors flex items-center justify-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>View</span>
                </button>
                
                {canEdit && (
                  <>
                    <button className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center justify-center space-x-2">
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    <button className="bg-red-50 text-red-600 py-2 px-3 rounded-lg font-medium hover:bg-red-100 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

   {/* Add Dish Modal */}
{showAddModal && canEdit && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">Add New Dish</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Dish Name + Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Dish Name</label>
            <input
              type="text"
              value={newDish.name}
              onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter dish name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
             <select
  value={selectedCategory}
  onChange={(e) => {
    setselectedCategory(e.target.value);
    setNewDish({ ...newDish, categoryid: parseInt(e.target.value) });
  }}
  className="border border-gray-300 rounded-md px-3 py-2 w-full"
>
  <option value={0}>Select Category</option>
  {Array.isArray(categories) &&
    categories.map((cat) => (
      <option key={cat.value} value={cat.value}>
        {cat.label}
      </option>
    ))}
</select>


          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
          <textarea
            rows={3}
            value={newDish.description}
            onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Enter dish description"
          />
        </div>

        {/* Pricing & Prep Time */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Base Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={newDish.price}
              onChange={(e) => setNewDish({ ...newDish, price: parseFloat(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
             // placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Prep Time (min)</label>
            <input
              type="number"
              value={newDish.preparationTime}
              onChange={(e) => setNewDish({ ...newDish, preparationTime: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="15"
            />
          </div>
        </div>

        {/* Image Upload - keep same UI */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Dish Image</label>
          <div
            className="border-2 border-dashed border-orange-300 rounded-xl p-8 text-center hover:border-orange-400 transition-colors cursor-pointer"
            onClick={() => document.getElementById('dishImageInput')?.click()}
          >
            <Upload className="w-12 h-12 text-orange-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
            <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>

            {/* Preview */}
            {newDish.imageUrl && (
              <img
                src={newDish.imageUrl}
                alt="Dish Preview"
                className="mt-4 mx-auto w-32 h-32 object-cover rounded-xl border border-gray-200"
              />
            )}
          </div>

         <input
  id="dishImageInput"
  type="file"
  accept="image/*"
  className="hidden"
  onChange={async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Show instant preview (not saved to backend)
      const reader = new FileReader();
      reader.onloadend = () => {
        // Use a temporary preview field (optional)
        setNewDish((prev) => ({ ...prev, previewImage: reader.result as string }));
      };
      reader.readAsDataURL(file);

      // Upload to backend
      const uploadedUrl = await uploadImage(file);
      console.log("✅ Uploaded Image URL:", uploadedUrl);

      // Update imageUrl (final field for DB)
      setNewDish((prev) => ({ ...prev, imageUrl: uploadedUrl }));
    } catch (error: any) {
      console.error("❌ Image upload failed:", error.response?.data || error.message);
    }
  }}
/>


        </div>
      </div>

      {/* Modal Buttons */}
      <div className="p-6 border-t border-gray-200 flex space-x-4">
        <button
          onClick={() => setShowAddModal(false)}
          className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleAddDish}
          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          Add Dish
        </button>
      </div>
    </div>
  </div>
)}

  
    </div>
  );
};

export default DishesPage;