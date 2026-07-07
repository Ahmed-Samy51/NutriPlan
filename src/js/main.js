/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

const baseUrl = 'https://nutriplan-api.vercel.app/api';

const searchInput = document.getElementById('search-input');
const recipesGrid = document.getElementById('recipes-grid');

const areasSection = document.getElementById('areas-section');
const CategoriesSection = document.getElementById('categories-grid');
const RecipesSectionLength = document.getElementById('recipes-count');
const mealDetails = document.getElementById('meal-details');
const headerH1 = document.querySelector('#header h1');
const headerp = document.querySelector('#header p');
const backToMealsBtn = document.getElementById('back-to-meals-btn');
const loadingOverlay = document.getElementById('app-loading-overlay');
let mealDetailId;
let allProducts = [];

// FOOD LOG SECTION
const foodLogDate = document.getElementById('foodlog-date');

const date = new Date();
const formattedDate = date.toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'short',
  day: 'numeric'
});

foodLogDate.innerHTML = formattedDate;


function showLoading() {
  loadingOverlay.style.display = 'flex';
}
function hideLoading() {
  loadingOverlay.style.display = 'none';
}

function showMealsSection() {
  document.getElementById('search-filters-section').style.display = "block";
  document.getElementById('meal-categories-section').style.display = "block";
  document.getElementById('all-recipes-section').style.display = "block";
  document.getElementById('products-section').style.display = "none";
  document.getElementById('foodlog-section').style.display = "none";
  mealDetails.style.display = "none";



  document.querySelector('#showMeals a').classList.add('bg-emerald-50', 'text-emerald-700');
  document.querySelector('#showProducts a').classList.remove('bg-emerald-50', 'text-emerald-700');
  document.querySelector('#showLogs a').classList.remove('bg-emerald-50', 'text-emerald-700');

}
function showProductsSection() {
  document.getElementById('products-section').style.display = "block";
  document.getElementById('search-filters-section').style.display = "none";
  document.getElementById('meal-categories-section').style.display = "none";
  document.getElementById('all-recipes-section').style.display = "none";
  document.getElementById('foodlog-section').style.display = "none";
  mealDetails.style.display = "none";


  document.querySelector('#showProducts a').classList.add('bg-emerald-50', 'text-emerald-700');
  document.querySelector('#showMeals a').classList.remove('bg-emerald-50', 'text-emerald-700');
  document.querySelector('#showLogs a').classList.remove('bg-emerald-50', 'text-emerald-700');

}
function showFoodLogSection() {

  document.getElementById('foodlog-section').style.display = "block";
  document.getElementById('products-section').style.display = "none";
  document.getElementById('search-filters-section').style.display = "none";
  document.getElementById('meal-categories-section').style.display = "none";
  document.getElementById('all-recipes-section').style.display = "none";
  mealDetails.style.display = "none";


  document.querySelector('#showLogs a').classList.add('bg-emerald-50', 'text-emerald-700');
  document.querySelector('#showMeals a').classList.remove('bg-emerald-50', 'text-emerald-700');
  document.querySelector('#showProducts a').classList.remove('bg-emerald-50', 'text-emerald-700');

  displayLoggedData();

}




// MEALS SECTION
async function getAllMeals() {
  try {
    showLoading()
    const response = await fetch(`${baseUrl}/meals/random?count=12`);
    const { results } = await response.json();
    hideLoading()
    displayMeals(results);

  } catch (error) {
    console.log('All Meals', error)
  }

}
async function getAllAreas() {

  try {
    const response = await fetch(`${baseUrl}/meals/areas`);
    const { results } = await response.json();
    displayAllAreas(results.slice(0, 10));

  } catch (error) {
    console.log('All Areas', error)
  }


}
async function getAllCategories() {
  try {
    const response = await fetch(`${baseUrl}/meals/categories`);
    const { results } = await response.json();
    displayAllCategories(results.slice(0, 12));

  } catch (error) {
    console.log('All Categories', error)
  }
}
async function getMealDetails(mealID) {
  try {
    showLoading()
    headerH1.innerHTML = 'Recipe Details';
    headerp.innerHTML = 'View full recipe information and nutrition facts';

    document.getElementById('search-filters-section').style.display = "none";
    document.getElementById('meal-categories-section').style.display = "none";
    document.getElementById('all-recipes-section').style.display = "none";
    document.getElementById('products-section').style.display = "none";
    document.getElementById('foodlog-section').style.display = "none";
    mealDetails.style.display = "block";

    const response = await fetch(`${baseUrl}/meals/${mealID}`);
    const mealDetail = await response.json();
    displayMealDetails(mealDetail.result);
    hideLoading()
    return mealDetail.result;
  } catch (error) {
    console.log('Meal Details', error)
  }

}

function displayMeals(meals, recipeKeyword) {

  let htmlContainer;

  // console.log(meals.length)
  recipeKeyword = recipeKeyword || 'recipes';
  RecipesSectionLength.innerHTML = `Showing ${meals.length} ${recipeKeyword}`;

  if (meals.length === 0) {

    htmlContainer = `
            <div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;

  }
  else {
    htmlContainer = '';
    meals.map(function (meal) {
      htmlContainer += `
     <div
            class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            data-meal-id="${meal.id}">
            <div class="relative h-48 overflow-hidden">
              <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                src="${meal.thumbnail}" alt="${meal.name}"
                loading="lazy" />
              <div class="absolute bottom-3 left-3 flex gap-2">
                <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                  ${meal.category}
                </span>
                <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                  ${meal.area}
                </span>
              </div>
            </div>
            <div class="p-4">
              <h3
                class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                ${meal.name}
              </h3>
              <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                ${meal.instructions}!
              </p>
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-gray-900">
                  <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                  ${meal.category}
                </span>
                <span class="font-semibold text-gray-500">
                  <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                  ${meal.area}
                </span>
              </div>
            </div>
          </div>
    `
    })
  }
  recipesGrid.innerHTML = htmlContainer;

}
function displayAllAreas(areas) {

  let htmlContainer = `
    <button data-target='AllCuisines'
            class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all">
            All Cuisines
          </button>`;

  areas.map(function (area) {
    htmlContainer += `
          <button  data-target=${area.name}
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all">
            ${area.name}
          </button>
        `

  })
  areasSection.innerHTML = htmlContainer;

}
function displayAllCategories(categories) {

  let htmlContainer = ``;

  categories.map(function (category) {
    htmlContainer += `
           <div
            class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
            data-category="${category.name}">
            <div class="flex items-center gap-2.5">
              <div
                class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
             
             <img src='${category.thumbnail}' />
                </div>
              <div>
                <h3 class="text-sm font-bold text-gray-900">${category.name}</h3>
              </div>
            </div>
          </div>
        
        `

  })
  CategoriesSection.innerHTML = htmlContainer;

}
function displayMealDetails(meal) {
  let ingredientsHTML = '';
  let instructionsHTML = ''

  meal.ingredients.map(function (ingredient) {
    ingredientsHTML += ` <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                  <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
                  <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${ingredient.measure}</span> ${ingredient.ingredient}
                    
                  </span>
                </div>` ;


  })


  meal.instructions.map(function (item, idx) {
    instructionsHTML += `<div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div
                    class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                    ${idx + 1}
                  </div>
                  <p class="text-gray-700 leading-relaxed pt-2">
                    ${item}.
                  </p>
                </div>`

  })


  let htmlContainer = `
       <div class="max-w-7xl mx-auto">
        <!-- Back Button -->
        <button id="back-to-meals-btn"
          class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
          <i class="fa-solid fa-arrow-left"></i>
          <span>Back to Recipes</span>
        </button>

        <!-- Hero Section -->
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div class="relative h-80 md:h-96">
            <img src=${meal.thumbnail}
              alt=${meal.name} class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-8">
              <div class="flex items-center gap-3 mb-3">
                <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${meal.category}</span>
                <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${meal.area}</span>
                <span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${meal.tags[0]}</span>
              </div>
              <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                ${meal.name}
              </h1>
              <div class="flex items-center gap-6 text-white/90">
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-clock"></i>
                  <span>30 min</span>
                </span>
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-utensils"></i>
                  <span id="hero-servings">4 servings</span>
                </span>
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-fire"></i>
                  <span id="hero-calories">485 cal/serving</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap gap-3 mb-8">
          <button id="log-meal-btn"
            class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            data-meal-id=${meal.id}>
            <i class="fa-solid fa-clipboard-list"></i>
            <span>Log This Meal</span>
          </button>
        </div>

        <!-- Main Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column - Ingredients & Instructions -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Ingredients -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-list-check text-emerald-600"></i>
                Ingredients
                <span class="text-sm font-normal text-gray-500 ml-auto">9 items</span>
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
             ${ingredientsHTML}               
            
              </div>
            </div>

            <!-- Instructions -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                Instructions
              </h2>
              <div class="space-y-4">
           ${instructionsHTML}
             
                
              </div>
            </div>

            <!-- Video Section -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-video text-red-500"></i>
                Video Tutorial
              </h2>
              <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
          
<a href="${meal.youtube}" target="_blank"></a>              </div>
            </div>
          </div>

          <!-- Right Column - Nutrition -->
          <div class="space-y-6">
            <!-- Nutrition Facts -->
            <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                Nutrition Facts
              </h2>
              <div id="nutrition-facts-container">
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                  <p class="text-sm text-gray-600">Calories per serving</p>
                  <p class="text-4xl font-bold text-emerald-600">485</p>
                  <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">42g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-emerald-500 h-2 rounded-full" style="width: 84%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">52g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full" style="width: 17%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">8g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-purple-500 h-2 rounded-full" style="width: 12%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">4g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-orange-500 h-2 rounded-full" style="width: 14%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                      <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">12g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: 24%"></div>
                  </div>
                </div>

                <div class="mt-6 pt-6 border-t border-gray-100">
                  <h3 class="text-sm font-semibold text-gray-900 mb-3">
                    Vitamins & Minerals (% Daily Value)
                  </h3>
                  <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Vitamin A</span>
                      <span class="font-medium">15%</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Vitamin C</span>
                      <span class="font-medium">25%</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Calcium</span>
                      <span class="font-medium">4%</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Iron</span>
                      <span class="font-medium">12%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;




  mealDetails.innerHTML = htmlContainer;

}

async function searchMeals(searchTerm) {
  try {
    const response = await fetch(`${baseUrl}/meals/search?q=${searchTerm}&page=1&limit=25`);
    const { results } = await response.json();
    return results;
  } catch (error) {
    console.log('Search Meals', error)
  }

}
async function filterMeals(filterType, filterName) {
  try {
    const response = await fetch(`${baseUrl}/meals/filter?${filterType}=${filterName}&page=1&limit=25`);
    const { results } = await response.json();
    // console.log(results)
    displayMeals(results, `${filterName} recipes`);
  } catch (error) {
    console.log('Filtered Meals', error)
  }

}



//PRODUCT SCANNER SECTION



async function searchProductsCategories(searchTerm, searchBy) {
  let response;
  try {
    if (searchBy == "Barcode")
      { response = await fetch(`${baseUrl}/products/${searchTerm}/3017620422003`);}
    else
     {  response = await fetch(`${baseUrl}/products/search?q=${searchTerm}&page=1&limit=24`);}
    const { results } = await response.json();
     allProducts = results;
    return results;
  } catch (error) {
    console.log('Search ProductsCategories', error)
  }

}
function displayProductsCategories(products = [], productkeyword) {

  let htmlContainer;

  document.getElementById('products-count').innerHTML = `Showing ${products.length} ${productkeyword}`;

  if (products.length === 0) {

    htmlContainer = `
         <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-gray-900">Search Results</h3>
            <p id="products-count" class="text-sm text-gray-600">
              Search for products to see results
            </p>
          </div>`;

  }
  else {
    htmlContainer = '';
    products.map(function (product) {
      htmlContainer += `
           <div
              class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-barcode=${product.barcode}>
              <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src=${product.image} alt=${product.name} loading="lazy" />

                <!-- Nutri-Score Badge -->
                <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                     ${product.nutritionGrade}
                </div>

                <!-- NOVA Badge -->
                <div
                  class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 2">
                  ${product.novaGroup}
                </div>
              </div>

              <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                   ${product.brand}
                </p>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                  ${product.name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span><i class="fa-solid fa-weight-scale mr-1"></i>${product.nutrients.fat}g</span>
                  <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories}kcal/100g</span>
                </div>

                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                  <div class="bg-emerald-50 rounded p-1.5">
                    <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein}g</p>
                    <p class="text-[10px] text-gray-500">Protein</p>
                  </div>
                  <div class="bg-blue-50 rounded p-1.5">
                    <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs}g</p>
                    <p class="text-[10px] text-gray-500">Carbs</p>
                  </div>
                  <div class="bg-purple-50 rounded p-1.5">
                    <p class="text-xs font-bold text-purple-700">${product.nutrients.fat}g</p>
                    <p class="text-[10px] text-gray-500">Fat</p>
                  </div>
                  <div class="bg-orange-50 rounded p-1.5">
                    <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar}g</p>
                    <p class="text-[10px] text-gray-500">Sugar</p>
                  </div>
                </div>
              </div>
            </div>
  
    `
    })
  }
  document.getElementById('products-grid').innerHTML = htmlContainer;

}

async function getAllProductsCategories() {
  try {
    const response = await fetch(`${baseUrl}/products/categories`);
    const { results } = await response.json();
    displayAllProductsCategories(results);

  } catch (error) {
    console.log('All Products Categories', error)
  }
}
function displayAllProductsCategories(ProductsCategories) {

  let htmlContainer = ``;

  ProductsCategories.map(function (category) {
    htmlContainer += `
          <button data-category="${category.id}"
              class="product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all">
              <i class="fa-solid fa-cookie mr-1.5"></i>${category.name}
            </button>
        
        `

  })
  document.getElementById('product-categories').innerHTML = htmlContainer;

}

function filterProducts(letter) {

 if(letter === "all") {
    displayProductsCategories(allProducts,"All products");
    return;
  }

  const filteredProducts = allProducts.filter(product => 
    product.nutritionGrade.toLowerCase() === letter.toLowerCase()
  );

  displayProductsCategories(filteredProducts,`Nutri-Score ${letter} products`);
}








//LOGG SECTION
function displayLoggedData() {

  const today = new Date().toISOString().split("T")[0];
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};
  const todayData = foodLog[today];

  document.getElementById("foodlog-date").innerHTML = new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });


  const calories = todayData?.totalCalories || 0;
  const protein = todayData?.totalProtein || 0;
  const carbs = todayData?.totalCarbs || 0;
  const fat = todayData?.totalFat || 0;
  updateNutritionProgress("log-calories-text", "log-calories-bar", calories, 2000);
  updateNutritionProgress("log-protein-text", "log-protein-bar", protein, 50);
  updateNutritionProgress("log-carbs-text", "log-carbs-bar", carbs, 250);
  updateNutritionProgress("log-fat-text", "log-fat-bar", fat, 65);



  const mealsContainer = document.getElementById("logged-items-list");

  const count = document.getElementById("logged-items-count");



  if (!todayData || todayData.meals.length === 0) {
    document.getElementById('clear-foodlog').style.display = "none";

    count.innerHTML = "Logged Items (0)";

    mealsContainer.innerHTML = `
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm">Add meals from the Meals page or scan products</p>
      </div>
    `;
    displayWeeklyStats(foodLog);
    return;
  }

  document.getElementById('clear-foodlog').style.display = "block";

  count.innerHTML = `Logged Items (${todayData.meals.length})`;



  let html = "";

  todayData.meals.forEach(meal => {


    html += `

    <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-4">

      <img src="${meal.thumbnail || 'https://via.placeholder.com/80'}" class="w-20 h-20 rounded-xl object-cover">

      <div class="flex-1">
        <h5 class="font-bold text-gray-900">${meal.name}</h5>
        <p class="text-sm text-gray-500">1 serving • Recipe</p>
        <p class="text-xs text-gray-400 mt-1">${meal.time || ""}</p>
      </div>


      <div class="text-right">

        <p class="font-bold text-gray-900">${meal.calories} kcal</p>

        <div class="text-xs text-gray-600 mt-1">

          <span>${meal.protein}g P</span>
          <span class="mx-2">${meal.carbs}g C</span>
          <span>${meal.fat}g F</span>

        </div>
      

      </div>
  <button id="removeMeal" class="text-red-500 hover:text-red-700" data-meal-id="${meal.mealId}">
  <i class="fa-solid fa-trash"></i>
</button>

    </div> `;

  });


  mealsContainer.innerHTML = html;
  displayWeeklyStats(foodLog);

}
function displayWeeklyStats(foodLog) {

  let calories = 0, items = 0, days = 0;

  for (let date in foodLog) {
    calories += foodLog[date].totalCalories || 0;
    items += foodLog[date].meals.length || 0;
    days++;
  }

  document.getElementById("WeeklyAverage").innerHTML = `${days ? Math.round(calories / days) : 0} kcal`;
  document.getElementById("totalItems").innerHTML = `${items} items `;
}

function updateNutritionProgress(textId, barId, value, goal) {

  document.getElementById(textId).innerHTML = `${Math.round(value)} / ${goal} ${textId.includes("calories") ? "kcal" : "g"}`;
  const percentage = Math.min((value / goal) * 100, 100);
  document.getElementById(barId).style.width = `${percentage}%`;

}
async function logMeal(mealId) {

  try {

    const mealDetail = await getMealDetails(mealId);

    const response = await fetch(`${baseUrl}/nutrition/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "cCr079lNtCwZFnTI7dIsnEuUGZrccgdD9NfdrEo0"
      },
      body: JSON.stringify({
        recipeName: mealDetail.name,
        ingredients: mealDetail.ingredients.map(
          item => `${item.measure} ${item.ingredient}`
        )
      })
    });


    const nutritionData = await response.json();
    const today = new Date().toISOString().split("T")[0];


    const mealData = {
      type: "meal",
      name: mealDetail.name,
      mealId: mealDetail.id,
      thumbnail: mealDetail.thumbnail,

      category: mealDetail.category,

      calories: nutritionData.data.perServing.calories,
      protein: nutritionData.data.perServing.protein,
      carbs: nutritionData.data.perServing.carbs,
      fat: nutritionData.data.perServing.fat,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };


    let foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};


    if (!foodLog[today]) {
      foodLog[today] = { meals: [], totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 };
    }


    foodLog[today].meals.push(mealData);
    foodLog[today].totalCalories += mealData.calories;
    foodLog[today].totalProtein += mealData.protein;
    foodLog[today].totalCarbs += mealData.carbs;
    foodLog[today].totalFat += mealData.fat;
    localStorage.setItem("foodLog", JSON.stringify(foodLog));

    console.log(foodLog);


    alert("✅ Meal logged successfully!");

  }

  catch (error) {
    console.log(error);
  }

}
function removeMeal(mealId) {

  const today = new Date().toISOString().split("T")[0];

  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};

  let meal = foodLog[today].meals.find(m => m.mealId == mealId);

  if (meal) {
    foodLog[today].totalCalories -= meal.calories;
    foodLog[today].totalProtein -= meal.protein;
    foodLog[today].totalCarbs -= meal.carbs;
    foodLog[today].totalFat -= meal.fat;
  }

  foodLog[today].meals = foodLog[today].meals.filter(
    m => m.mealId != mealId
  );

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  displayLoggedData();
}
function ClearAll() {


  const today = new Date().toISOString().split("T")[0];

  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};

  delete foodLog[today];

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  displayLoggedData();

}













document.getElementById('showMeals').addEventListener('click', showMealsSection)
document.getElementById('showProducts').addEventListener('click', showProductsSection)
document.getElementById('showLogs').addEventListener('click', showFoodLogSection)


//MEALS SECTION
searchInput.addEventListener('keydown', async function (e) {
  // console.log(e)
  if (e.key != 'Enter') return;

  const searchTerm = e.target.value.trim();
  const meals = await searchMeals(searchTerm);

  displayMeals(meals, `for "${searchTerm}"`)

})
areasSection.addEventListener('click', async function (e) {
  const btn = e.target.closest('button');
  // console.log(btn)
  if (!btn) return;
  filterMeals('area', btn.dataset.target)

})
CategoriesSection.addEventListener('click', async function (e) {
  const div = e.target.closest('.category-card');
  // console.log(div)
  if (!div) return;
  filterMeals('category', div.dataset.category)

})
recipesGrid.addEventListener('click', async function (e) {
  mealDetailId = e.target.closest('.recipe-card')?.dataset?.mealId;

  if (!mealDetailId) return;
  console.log(mealDetailId)

  getMealDetails(mealDetailId)

})
mealDetails.addEventListener('click', function (e) {
  const btn = e.target.closest('#back-to-meals-btn');
  if (!btn) return;

  headerH1.innerHTML = 'Meals & Recipes';
  headerp.innerHTML = 'Discover delicious and nutritious recipes tailored for you';
  showMealsSection();
})
//LOG MEAL BTN
mealDetails.addEventListener('click', function (e) {

  const btn = e.target.closest('#log-meal-btn');

  if (!btn) return;

  const mealID = btn.dataset.mealId;
  logMeal(mealID);
  hideLoading();

});




//PRODUCT SCANNER SECTION
document.getElementById('product-search-input').addEventListener('keydown', async function (e) {
  // console.log(e)
  if (e.key != 'Enter') return;

  const searchTerm = e.target.value.trim();
  const products = await searchProductsCategories(searchTerm);

  displayProductsCategories(products, `for "${searchTerm}"`,'name')

})

document.getElementById('barcode-input').addEventListener('keydown', async function (e) {
  // console.log(e)
  if (e.key != 'Enter') return;

  const searchTerm = e.target.value.trim();
  const products = await searchProductsCategories(searchTerm);

  displayProductsCategories(products, `for "${searchTerm}"`,'Barcode')

})

document.getElementById("nutrition-filter").addEventListener("click", function(e){

  const btn = e.target.closest("button");

  if(!btn) return;

  filterProducts(btn.dataset.grade);

});





//LOGG SECTION
document.getElementById("logged-items-list").addEventListener("click", function (e) {

  const btn = e.target.closest("#removeMeal");

  if (!btn) return;

  const mealId = btn.dataset.mealId;

  removeMeal(mealId);

});
document.getElementById("clear-foodlog").addEventListener("click", ClearAll);







getAllAreas();
getAllCategories();
getAllMeals();

getAllProductsCategories();




