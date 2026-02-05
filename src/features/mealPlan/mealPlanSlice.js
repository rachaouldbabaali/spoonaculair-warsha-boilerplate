import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  meals: {},
  loading: false,
  error: null,
};

const mealPlanSlice = createSlice({
  name: 'mealPlan',
  initialState,
  reducers: {
    addMeal: (state, action) => {
      const { day, mealType, recipe } = action.payload;
      const key = `${day}-${mealType}`;
      state.meals[key] = recipe;
    },
    removeMeal: (state, action) => {
      const { day, mealType } = action.payload;
      const key = `${day}-${mealType}`;
      delete state.meals[key];
    },
    clearMealPlan: (state) => {
      state.meals = {};
    },
    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { addMeal, removeMeal, clearMealPlan, setLoading, setError } =
  mealPlanSlice.actions;
//selectors

export const selectAllMeals = (state) => state.mealPlan.meals;

export const selectMealByDayAndType = (state, day, mealType) => {
  const key = `${day}-${mealType}`;
  return state.mealPlan.meals[key] || null;
};
export const selectMealByDay = (state, day) => {
  const mealTypes = ["Breakfast", "Lunch", "Dinner"];
  const dayMeals = {};
  mealTypes.forEach((mealType) => {
    const key = `${day}-${mealType}`;
    dayMeals[mealType] = state.mealPlan.meals[key]|| null;
  });
  return dayMeals;
};

// selector to generate shopping list from mealplan 

export default mealPlanSlice.reducer;
