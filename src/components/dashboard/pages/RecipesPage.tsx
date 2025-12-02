import React, { useState } from 'react';
import { Plus, BookOpen, ChefHat, Package } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { getRecipes, getIngredients } from '../../../data/mockData';

interface RecipeIngredient {
  ingredientName: string;
  quantity: number;
  unit: string;
}

interface Recipe {
  id: string;
  dishName: string;
  servingSize: number;
  ingredients: RecipeIngredient[];
  instructions: string;
  totalCost: number;
}

const RecipesPage: React.FC = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState(getRecipes());
  const [ingredients, setIngredients] = useState(getIngredients());
  const [showAddModal, setShowAddModal] = useState(false);

  
  const [newRecipe, setNewRecipe] = useState<{
    dishName: string;
    servingSize: number;
    instructions: string;
    ingredients: RecipeIngredient[];
  }>({
    dishName: '',
    servingSize: 1,
    instructions: '',
    ingredients: []
  });
  
  const [currentIngredient, setCurrentIngredient] = useState<RecipeIngredient>({
    ingredientName: '',
    quantity: 0,
    unit: ''
  });

  
  const canEdit = user?.role === 'Admin';

  const handleAddIngredient = () => {
    if (currentIngredient.ingredientName && currentIngredient.quantity > 0 && currentIngredient.unit) {
      setNewRecipe({
        ...newRecipe,
        ingredients: [...newRecipe.ingredients, currentIngredient]
      });
      setCurrentIngredient({
        ingredientName: '',
        quantity: 0,
        unit: ''
      });
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setNewRecipe({
      ...newRecipe,
      ingredients: newRecipe.ingredients.filter((_, i) => i !== index)
    });
  };
  
  const handleSaveRecipe = () => {
    if (newRecipe.dishName && newRecipe.servingSize > 0 && newRecipe.ingredients.length > 0 && newRecipe.instructions) {
      const totalCost = newRecipe.ingredients.reduce((total, ing) => {
        const ingredient = ingredients.find(i => i.name === ing.ingredientName);
        return total + (ingredient ? ingredient.costPerUnit * ing.quantity : 0);
      }, 0);
      
      const newRecipeData: Recipe = {
        id: `recipe-${Date.now()}`,
        dishName: newRecipe.dishName,
        servingSize: newRecipe.servingSize,
        instructions: newRecipe.instructions,
        ingredients: newRecipe.ingredients,
        totalCost: totalCost
      };
      
      setRecipes([...recipes, newRecipeData]);
      
     
      setNewRecipe({
        dishName: '',
        servingSize: 1,
        instructions: '',
        ingredients: []
      });
      setShowAddModal(false);
    }
  };
    const handleCancel = () => {
    setNewRecipe({
      dishName: '',
      servingSize: 1,
      instructions: '',
      ingredients: []
    });
    setCurrentIngredient({
      ingredientName: '',
      quantity: 0,
      unit: ''
    });
    setShowAddModal(false);
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Recipes Management</h1>
            <p className="text-gray-600">Manage dish recipes and ingredient requirements</p>
          </div>
          {canEdit && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Recipe</span>
            </button>
          )}
        </div>
      </div>

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{recipe.dishName}</h3>
                  <p className="text-sm text-gray-600">Serves {recipe.servingSize}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Cost</p>
                <p className="text-lg font-bold text-orange-600">${recipe.totalCost.toFixed(2)}</p>
              </div>
            </div>

            {/* Ingredients */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
                <Package className="w-4 h-4" />
                <span>Ingredients ({recipe.ingredients.length})</span>
              </h4>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {recipe.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center justify-between bg-orange-50 p-3 rounded-lg">
                    <span className="text-sm font-medium text-gray-800">{ingredient.ingredientName}</span>
                    <span className="text-sm text-orange-600 font-semibold">
                      {ingredient.quantity} {ingredient.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">Instructions</h4>
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{recipe.instructions}</p>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <button className="flex-1 bg-orange-50 text-orange-600 py-2 px-3 rounded-lg font-medium hover:bg-orange-100 transition-colors">
                View Details
              </button>
              {canEdit && (
                <button className="bg-blue-50 text-blue-600 py-2 px-3 rounded-lg font-medium hover:bg-blue-100 transition-colors">
                  Edit Recipe
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Ingredients Stock Overview */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <Package className="w-6 h-6 text-orange-600" />
          <span>Ingredient Stock Overview</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {ingredients.map((ingredient) => (
            <div key={ingredient.id} className="bg-orange-50 rounded-xl p-4 border border-orange-100">
              <h4 className="font-semibold text-gray-900 mb-2">{ingredient.name}</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Stock:</span>
                  <span className={`font-semibold ${
                    ingredient.stockQuantity <= ingredient.minimumStock 
                      ? 'text-red-600' 
                      : 'text-green-600'
                  }`}>
                    {ingredient.stockQuantity} {ingredient.unit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Min Stock:</span>
                  <span className="text-gray-800">{ingredient.minimumStock} {ingredient.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cost/Unit:</span>
                  <span className="text-gray-800">${ingredient.costPerUnit.toFixed(2)}</span>
                </div>
              </div>
              
              {ingredient.stockQuantity <= ingredient.minimumStock && (
                <div className="mt-3 bg-red-100 text-red-800 px-3 py-2 rounded-lg text-xs font-semibold">
                  Low Stock Alert!
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
           
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                    <ChefHat className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Add New Recipe</h2>
                </div>
                {/* <button
                  onClick={handleCancel}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button> */}
              </div>
            </div>

           
            <div className="p-6 space-y-6">
             
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dish Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newRecipe.dishName}
                      onChange={(e) => setNewRecipe({ ...newRecipe, dishName: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="Enter dish name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Serving Size <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={newRecipe.servingSize}
                      onChange={(e) => setNewRecipe({ ...newRecipe, servingSize: parseInt(e.target.value) || 1 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="Number of servings"
                    />
                  </div>
                </div>
              </div>

             
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Ingredients</h3>
                <div className="bg-orange-50 p-4 rounded-lg space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ingredient Name</label>
                      <select
                        value={currentIngredient.ingredientName}
                        onChange={(e) => setCurrentIngredient({ ...currentIngredient, ingredientName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      >
                        <option value="">Select ingredient</option>
                        {ingredients.map(ing => (
                          <option key={ing.id} value={ing.name}>{ing.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={currentIngredient.quantity}
                        onChange={(e) => setCurrentIngredient({ ...currentIngredient, quantity: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                        placeholder="Quantity"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                      <select
                        value={currentIngredient.unit}
                        onChange={(e) => setCurrentIngredient({ ...currentIngredient, unit: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      >
                        <option value="">Select unit</option>
                        <option value="kg">kg</option>
                        <option value="g">g</option>
                        <option value="L">L</option>
                        <option value="ml">ml</option>
                        <option value="piece">piece</option>
                        <option value="cup">cup</option>
                        <option value="tbsp">tbsp</option>
                        <option value="tsp">tsp</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={handleAddIngredient}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Ingredient</span>
                  </button>
                </div>

                
                {newRecipe.ingredients.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Added Ingredients:</p>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {newRecipe.ingredients.map((ing, index) => (
                        <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200">
                          <span className="text-sm font-medium text-gray-800">
                            {ing.ingredientName} - {ing.quantity} {ing.unit}
                          </span>
                          <button
                            onClick={() => handleRemoveIngredient(index)}
                            className="text-red-600 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Cooking Instructions</h3>
                <textarea
                  value={newRecipe.instructions}
                  onChange={(e) => setNewRecipe({ ...newRecipe, instructions: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                  placeholder="Enter step-by-step cooking instructions..."
                />
              </div>
            </div>

           
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveRecipe}
                  disabled={!newRecipe.dishName || newRecipe.ingredients.length === 0 || !newRecipe.instructions}
                  className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                    newRecipe.dishName && newRecipe.ingredients.length > 0 && newRecipe.instructions
                      ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Save Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipesPage;