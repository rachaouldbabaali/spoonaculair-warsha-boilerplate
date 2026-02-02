import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Calendar } from "lucide-react";
import { addMeal, selectAllMeals } from "../features/mealPlan/mealPlanSlice";
import { spoonacularApi } from "../services/spoonacularApi";

const AddToMealPlanModal = ({ isOpen, onClose, recipe }) => {
	const dispatch = useDispatch();
	const meals = useSelector(selectAllMeals);
	const [recipes, setRecipes] = useState([]);
	const [loading, setLoading] = useState(false);

	// Fetch recipes when modal opens
	useEffect(() => {
		const fetchRecipes = async () => {
			if (!isOpen) return;

			setLoading(true);
			try {
				// Get recipes from API
				const data = await spoonacularApi.getRandomRecipes(12);
				setRecipes(data.recipes || []);
			} catch (err) {
				console.error("Error fetching recipes:", err);
				setRecipes([]);
			} finally {
				setLoading(false);
			}
		};

		fetchRecipes();
	}, [isOpen]);

	const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
	const mealTypes = ["Breakfast", "Lunch", "Dinner"];

	const [selectedDay, setSelectedDay] = useState("Monday");
	const [selectedMealType, setSelectedMealType] = useState("Lunch");
	const [selectedRecipe, setSelectedRecipe] = useState(recipe);

	// Update selected recipe when recipe prop changes
	useEffect(() => {
		setSelectedRecipe(recipe);
	}, [recipe]);

	if (!isOpen) return null;

	const handleAddToMealPlan = () => {
		if (selectedRecipe) {
			dispatch(
				addMeal({
					day: selectedDay,
					mealType: selectedMealType,
					recipe: selectedRecipe,
				}),
			);
			onClose();
		}
	};

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
			<div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
				{/* Header */}
				<div className="sticky top-0 flex items-center justify-between p-6 border-b bg-white">
					<div className="flex items-center gap-2">
						<Calendar className="w-5 h-5 text-emerald-600" />
						<h2 className="text-xl font-bold text-gray-800">Add to Meal Plan</h2>
					</div>
					<button
						onClick={onClose}
						className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
					>
						<X className="w-6 h-6 text-gray-600" />
					</button>
				</div>

				{/* Content */}
				<div className="p-6 space-y-6">
					{/* Selected Recipe Preview */}
					{selectedRecipe && (
						<div className="bg-gray-50 rounded-lg p-3 flex gap-3">
							<img
								src={selectedRecipe.image}
								alt={selectedRecipe.title}
								className="w-16 h-16 rounded-lg object-cover"
							/>
							<div className="flex-1 min-w-0">
								<p className="text-xs text-gray-500 uppercase tracking-wide">Recipe</p>
								<p className="font-semibold text-gray-800 line-clamp-2">{selectedRecipe.title}</p>
							</div>
						</div>
					)}

					{/* Day Selection */}
					<div>
						<label className="block text-sm font-semibold text-gray-700 mb-2">Select Day</label>
						<select
							value={selectedDay}
							onChange={(e) => setSelectedDay(e.target.value)}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
						>
							{days.map((day) => (
								<option
									key={day}
									value={day}
								>
									{day}
								</option>
							))}
						</select>
					</div>

					{/* Meal Type Selection */}
					<div>
						<label className="block text-sm font-semibold text-gray-700 mb-2">Meal Type</label>
						<div className="grid grid-cols-3 gap-2">
							{mealTypes.map((mealType) => (
								<button
									key={mealType}
									onClick={() => setSelectedMealType(mealType)}
									className={`py-2 px-3 rounded-lg font-medium transition-all ${
										selectedMealType === mealType ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
									}`}
								>
									{mealType}
								</button>
							))}
						</div>
					</div>

					{/* Recipe Selection */}
					<div>
						<label className="block text-sm font-semibold text-gray-700 mb-2">Choose Recipe</label>
						<div className="space-y-2 max-h-64 overflow-y-auto">
							{loading ? (
								<div className="text-center py-8">
									<div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mb-2"></div>
									<p className="text-gray-500 text-sm">Loading recipes...</p>
								</div>
							) : (
								recipes.map((rec) => (
									<button
										key={rec._id || rec.id}
										onClick={() => setSelectedRecipe(rec)}
										className={`w-full flex gap-3 p-3 rounded-lg border-2 transition-all ${
											selectedRecipe?._id === rec._id || selectedRecipe?.id === rec.id ? "border-emerald-600 bg-emerald-50" : "border-gray-200 hover:border-gray-300"
										}`}
									>
										<img
											src={rec.image}
											alt={rec.title}
											className="w-12 h-12 rounded object-cover flex-shrink-0"
										/>
										<div className="text-left flex-1 min-w-0">
											<p className="font-medium text-gray-800 line-clamp-1">{rec.title}</p>
											<p className="text-xs text-gray-500">{rec.readyInMinutes ? `${rec.readyInMinutes} min` : "N/A"}</p>
										</div>
									</button>
								))
							)}
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className="sticky bottom-0 flex gap-3 p-6 border-t bg-white">
					<button
						onClick={onClose}
						className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
					>
						Cancel
					</button>
					<button
						onClick={handleAddToMealPlan}
						disabled={!selectedRecipe}
						className="flex-1 px-4 py-2 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
					>
						Add to Plan
					</button>
				</div>
			</div>
		</div>
	);
};

export default AddToMealPlanModal;