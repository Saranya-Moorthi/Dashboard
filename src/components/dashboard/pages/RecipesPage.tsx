import React, { useState } from 'react';
import { Plus, BookOpen, ChefHat, Package } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { getRecipes, getIngredients } from '../../../data/mockData';

const RecipesPage: React.FC = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState(getRecipes());
  const [ingredients, setIngredients] = useState(getIngredients());
  const [showAddModal, setShowAddModal] = useState(false);

  const canEdit = user?.role === 'Admin';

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
    </div>
  );
};

export default RecipesPage;