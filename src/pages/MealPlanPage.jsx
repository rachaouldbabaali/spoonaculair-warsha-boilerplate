import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { X, Plus } from "lucide-react";
import AddToMealPlanModal from "../components/AddToMealPlanModal";
import {
  selectMealByDay,
  removeMeal,
} from "../features/mealPlan/mealPlanSlice";

const MealPlanPage = () => {
  const dispatch = useDispatch();
  
	const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  // const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const mealTimes = ["Breakfast", "Lunch", "Dinner"];
  const [showMealPlanModal, setShowMealPlanModal] = useState(false);
  const [selectedDayForModal, setSelectedDayForModal] = useState(null);
  const [selectedDMealTypeForModal, setSelectedMealTypeForModal] =
    useState(null);
  const handleRemoveMeal = (day, mealType) => {
    dispatch(removeMeal({ day, mealType }));
  };

  const handleOpenModal = (day, mealType) => {
    setSelectedDayForModal(day);
    setSelectedMealTypeForModal(mealType);
    setShowMealPlanModal(true);
  };

  const handleCloseModal = () => {
    setShowMealPlanModal(false);
    setSelectedDayForModal(null);
    setSelectedMealTypeForModal(null)
  }


  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Weekly Meal Plan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {days.map((day, index) => (
            <div key={day} className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-semibold text-gray-800 mb-3">{day}</h3>
              <div className="space-y-2">
                {mealTimes.map((mealTime) => {
                  console.log(mealTimes , mealTime)
                  const meals = useSelector((state) =>

                    selectMealByDay(state, day)
                  );
                  const meal = meals[mealTime];
                  return (
                    <div key={mealTime}>
                      <div className="text-xs text-gray-500 uppercase mb-1">
                        {mealTime}
                      </div>
                      {meal ? (
                        <div className="relative group">
                          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded p-2 cursor-pointer hover:shadow-md transition-shadow">
                            {meal.image && (
                              <img
                                src={meal.image}
                                alt={meal.title}
                                className="w-full h-20 rounded object-cover mb-2"
                              />
                            )}
                            <p className="text-sm font-medium text-gray-800 line-clamp-2">
                              {" "}
                              {meal.title}{" "}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveMeal(day, mealTime)}
                            className="absolute -top-2 -right-2 bg-red-500 p-1 text-white rounded-full opacity-0 hover:bg-red-600 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleOpenModal(day, mealTime)}
                          className="w-full h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
                        >
                          <div className="flex flex-col items-center gap-1">
                            <Plus className="w-5 h-5 " />
                            <span className="text-xs fonct-medium">
                              Add Meal
                            </span>
                          </div>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <AddToMealPlanModal
        isOpen={showMealPlanModal}
        onClose={handleCloseModal}
        recipe={null}
      />
    </div>
  );
};

export default MealPlanPage;
