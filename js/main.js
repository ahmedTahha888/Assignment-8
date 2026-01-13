// ? array of objects to store all meals
var meals = [
  {
    name: "Chicken Tikka Masala",
    desc: "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    region: "Asian",
    rating: "4.7",
    reviews: "389",
    preTime: "20 min",
    coockTime: "30 min",
    servings: "4 people",
    isExtended: true,
    imagSource: "./images/meal-1.jpg",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    nutrition: {
      Calories: "450 kcal",
      Carbohydrates: "24g",
      Fiber: "4g",
      Protein: "38g",
      Fat: "22g",
      Sodium: "760mg",
    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },

  {
    name: "Beef Stroganoff",
    desc: "Creamy Russian beef strips with mushrooms and sour cream",
    difficulty: "Intermediate",
    region: "European",
    rating: "4.8",
    reviews: "567",
    preTime: "15 min",
    coockTime: "25 min",
    servings: "4 people",
    isExtended: false,
    imagSource: "./images/meal-2.jpg",
    ingredients: [
      "800g beef sirloin strips",
      "300g mushrooms",
      "1 large onion",
      "3 tbsp butter",
      "250ml sour cream",
      "2 tbsp mustard",
      "Beef stock",
      "Fresh parsley",
    ],
    instructions: [
      "Sear beef quickly, remove.",
      "Sauté onion + mushrooms in butter.",
      "Add flour, stock, mustard.",
      "Return beef, simmer 10 min.",
      "Remove from heat, stir in sour cream.",
      "Serve over egg noodles or rice.",
    ],
    nutrition: {
      Calories: "580 kcal",
      Carbohydrates: "18g",
      Fiber: "2g",
      Protein: "48g",
      Fat: "36g",
      Sodium: "720mg",
    },
    tips: [
      "Cut beef against the grain for tenderness",
      "Don’t boil after adding sour cream",
      "Add a splash of brandy for luxury version",
    ],
  },

  {
    name: "Feijoada",
    desc: "Brazil’s national black bean stew with mixed meats",
    difficulty: "Advanced",
    region: "South American",
    rating: "4.9",
    reviews: "892",
    preTime: "30 min",
    coockTime: "3 min",
    servings: "8 people",
    isExtended: false,
    imagSource: "./images/meal-3.jpeg",
    ingredients: [
      "1kg black beans",
      "500g pork ribs",
      "300g smoked sausage",
      "200g carne seca or beef jerky",
      "2 onions",
      "Bay leaves",
      "Orange slices",
    ],
    instructions: [
      "Soak beans + jerky overnight.",
      "Cook all meats slowly with beans 3 hours.",
      "Sauté onions, garlic, add to pot.",
      "Simmer until thick.",
      "Serve with rice, farofa, collards, orange.",
    ],
    nutrition: {
      Calories: "720 kcal",
      Carbohydrates: "58g",
      Fiber: "18g",
      Protein: "52g",
      Fat: "32g",
      Sodium: "1400mg",
    },
    tips: [
      "Traditional Saturday dish in Brazil",
      "Remove orange peel bitterness before serving",
      "Farofa and hot sauce are must",
    ],
  },

  {
    name: "Coq au Vin",
    desc: "Classic French chicken braised in red wine with bacon and mushrooms",
    difficulty: "Advanced",
    region: "European",
    rating: "4.9",
    reviews: "434",
    preTime: "30 min",
    coockTime: "90 min",
    servings: "6 people",
    isExtended: true,
    imagSource: "./images/meal-4.webp",
    ingredients: [
      "1 whole chicken cut",
      "200g bacon lardons",
      "500ml red wine (Burgundy)",
      "300g mushrooms",
      "Pearl onions",
      "Thyme, bay leaf",
      "Flour + butter",
    ],
    instructions: [
      "Marinate chicken in wine overnight (optional).",
      "Brown chicken, remove.",
      "Cook bacon, brown chicken again.",
      "Add veggies, flour, wine.",
      "Braise 60-75 min.",
      "Finish with butter.",
    ],
    nutrition: {
      Calories: "640 kcal",
      Carbohydrates: "14g",
      Fiber: "3g",
      Protein: "55g",
      Fat: "38g",
      Sodium: "980mg",
    },
    tips: [
      "Use good drinkable red wine",
      "Flambe with cognac for extra depth",
      "Best made one day ahead",
    ],
  },

  {
    name: "Tagine Kefta Mkaouara",
    desc: "Moroccan spiced meatballs in rich tomato sauce with eggs",
    difficulty: "Intermediate",
    region: "African",
    rating: "4.8",
    reviews: "621",
    preTime: "20 min",
    coockTime: "20 min",
    servings: "4 people",
    isExtended: false,
    imagSource: "./images/meal-5.jpg",
    ingredients: [
      "600g ground beef/lamb",
      "2 onions",
      "4 tomatoes",
      "Spices: cumin, paprika, cinnamon",
      "Fresh cilantro + parsley",
      "4 eggs",
    ],
    instructions: [
      "Mix meat with spices, form meatballs.",
      "Sauté onion, add grated tomatoes + spices.",
      "Add meatballs, simmer 20 min.",
      "Crack eggs on top, cover until set.",
      "Garnish with cilantro.",
    ],
    nutrition: {
      Calories: "490 kcal",
      Carbohydrates: "16g",
      Fiber: "4g",
      Protein: "42g",
      Fat: "28g",
      Sodium: "680mg",
    },
    tips: [
      "Use a real tagine pot if possible",
      "Add a pinch of ras el hanout for magic",
      "Serve with crusty bread",
    ],
  },

  {
    name: "Bibimbap",
    desc: "Korean mixed rice bowl with vegetables, beef, and fried egg",
    difficulty: "Intermediate",
    region: "Asian",
    tating: "4.9",
    reviews: "1203",
    preTime: "30 min",
    coockTime: "20 min",
    servings: "4 people",
    isExtended: true,
    imagSource: "./images/meal-6.webp",
    ingredients: [
      "400g beef strips",
      "Assorted vegetables (spinach, carrot, zucchini, mushrooms)",
      "4 eggs",
      "Gochujang sauce",
      "Sesame oil",
      "Steamed rice",
    ],
    instructions: [
      "Sauté each vegetable separately, season.",
      "Cook marinated beef.",
      "Fry eggs sunny-side up.",
      "Arrange everything in bowl over hot rice.",
      "Top with egg + gochujang.",
      "Mix before eating!",
    ],
    nutrition: {
      Calories: "620 kcal",
      Carbohydrates: "68g",
      Fiber: "6g",
      Protein: "38g",
      Fat: "24g",
      Sodium: "1100mg",
    },
    tips: [
      "Stone bowl (dolsot) gives crispy rice bottom",
      "Gochujang amount = your spice tolerance",
      "Don’t skip sesame oil drizzle",
    ],
  },

  {
    name: "Moussaka",
    desc: "Greek layered casserole with eggplant, meat sauce, and béchamel",
    difficulty: "Advanced",
    region: "European",
    rating: "4.7",
    reviews: "789",
    preTime: "45 min",
    coockTime: "60 min",
    servings: "6 people",
    isExtended: true,
    imagSource: "./images/meal-7.jpg",
    ingredients: [
      "3 large eggplants",
      "800g ground lamb/beef",
      "2 potatoes",
      "Onion, garlic, cinnamon",
      "Béchamel sauce",
      "Parmesan",
    ],
    instructions: [
      "Slice & salt eggplants, fry or bake.",
      "Make meat sauce with cinnamon.",
      "Layer: potatoes → eggplant → meat → eggplant.",
      "Top with thick béchamel.",
      "Bake 180°C 50-60 min until golden.",
    ],
    nutrition: {
      Calories: "670 kcal",
      Carbohydrates: "42g",
      Fiber: "8g",
      Protein: "36g",
      Fat: "38g",
      Sodium: "890mg",
    },
    tips: [
      "Salt eggplants 30 min to remove bitterness",
      "Let rest 20 min after baking",
      "Tastes better next day",
    ],
  },

  {
    name: "Peruvian Ceviche",
    desc: "Fresh fish cured in lime juice with cilantro and chili",
    difficulty: "Easy",
    region: "South American",
    rating: "4.9",
    reviews: "1340",
    preTime: "20 min",
    coockTime: "0 min",
    servings: "4 people",
    isExtended: false,
    imagSource: "./images/meal-8.jpg",
    ingredients: [
      "600g fresh white fish",
      "10 limes",
      "1 red onion",
      "Aji amarillo or chili",
      "Cilantro",
      "Sweet potato & corn",
    ],
    instructions: [
      "Cut fish into cubes.",
      "Cover with fresh lime juice 10-15 min.",
      "Drain most juice, add onion, chili, cilantro.",
      "Serve immediately with sweet potato and Peruvian corn.",
    ],
    nutrition: {
      Calories: "220 kcal",
      Carbohydrates: "18g",
      Fiber: "3g",
      Protein: "34g",
      Fat: "4g",
      Sodium: "420mg",
    },
    tips: [
      "Use freshest fish possible",
      "Don’t ‘cook’ longer than 20 min",
      "Ice-cold plate keeps it fresh",
    ],
  },

  {
    name: "Jollof Rice",
    desc: "West African one-pot spicy tomato rice (Nigeria/Ghana style)",
    difficulty: "Intermediate",
    region: "African",
    rating: "4.8",
    reviews: "987",
    preTime: "20 min",
    coockTime: "50 min",
    servings: "6 people",
    isExtended: true,
    imagSource: "./images/meal-9.jpg",
    ingredients: [
      "4 cups long-grain rice",
      "800g tomato blend",
      "Scotch bonnet peppers",
      "Beef or chicken stock",
      "Curry, thyme, bay leaves",
      "Mixed veggies optional",
    ],
    instructions: [
      "Blend tomatoes + peppers + onion.",
      "Fry paste until oil separates.",
      "Add stock and spices.",
      "Add washed rice, cook low heat 35-45 min.",
      "Steam with foil if needed.",
    ],
    nutrition: {
      Calories: "480 kcal",
      Carbohydrates: "78g",
      Fiber: "4g",
      Protein: "14g",
      Fat: "16g",
      Sodium: "980mg",
    },
    tips: [
      "Party jollof = smoke flavor from firewood",
      "Don’t stir too much after adding rice",
      "Let rest 10 min after cooking",
    ],
  },

  {
    name: "Osso Buco",
    desc: "Italian braised veal shanks with gremolata",
    difficulty: "Advanced",
    region: "European",
    rating: "4.9",
    reviews: "523",
    preTime: "30 min",
    coockTime: "2.5 hours",
    servings: "4 people",
    isExtended: true,
    imagSource: "./images/meal-10.jpg",
    ingredients: [
      "4 veal shanks",
      "Flour for dusting",
      "Carrot, celery, onion",
      "White wine",
      "Tomatoes",
      "Beef stock",
      "Gremolata (lemon zest + parsley + garlic)",
    ],
    instructions: [
      "Tie shanks, dust with flour, brown.",
      "Sauté soffritto, deglaze with wine.",
      "Add tomatoes + stock, braise 2–2.5 hrs.",
      "Finish with fresh gremolata.",
    ],
    nutrition: {
      Calories: "690 kcal",
      Carbohydrates: "22g",
      Fiber: "4g",
      Protein: "62g",
      Fat: "34g",
      Sodium: "920mg",
    },
    tips: [
      "Cross-cut shanks with marrow is key",
      "Cook until meat falls off bone",
      "Risotto alla Milanese is traditional side",
    ],
  },

  {
    name: "Peking Roast Duck (Peking Duck)",
    desc: "Crispy skin Beijing duck with pancakes and hoisin",
    difficulty: "Expert",
    region: "Asian",
    rating: "5.0",
    reviews: "1567",
    preTime: "24 hours",
    coockTime: "20 min",
    servings: "4-6 people",
    isExtended: false,
    imagSource: "./images/meal-11.jpg",
    ingredients: [
      "1 whole duck",
      "Hoisin sauce",
      "Thin pancakes",
      "Cucumber & spring onion",
      "Maltose or honey glaze",
    ],
    instructions: [
      "Air-dry duck 24h in fridge.",
      "Inflate skin, scald, glaze, dry again.",
      "Roast 80-90 min at varying temps.",
      "Carve crispy skin, slice meat.",
      "Wrap in pancakes with sauce + veggies.",
    ],
    nutrition: {
      Calories: "780 kcal",
      Carbohydrates: "42g",
      Fiber: "2g",
      Protein: "48g",
      Fat: "52g",
      Sodium: "1350mg",
    },
    tips: [
      "Bicycle pump for separating skin = pro trick",
      "First eat skin with sugar",
      "Second course: meat with pancakes",
      "Third: soup from bones",
    ],
  },
];

// * get random number to get random meal
function getRandomNum() {
  return Math.floor(Math.random() * meals.length);
}

//? main function
function reTry() {
  
  var recipes = meals[getRandomNum()];

  // * loop for ingerdients items
  var ingred = "";
  for (var i = 0; i < recipes.ingredients.length; i++) {
    ingred += `
        <p
            class="d-flex align-items-center column-gap-2 color-gray-700"
            >
            <span class="count">${i + 1}</span>
            ${recipes.ingredients[i]}
        </p>
    `;
  }

  // * loop for instructions items
  var instruc = "";
  for (var j = 0; j < recipes.instructions.length; j++) {
    instruc += `
        <p
            class="d-flex align-items-center column-gap-2 mb-2 color-gray-700"
            >
            <span class="my-icon">${j + 1}</span> 
            ${recipes.instructions[j]}
        </p>
    `;
  }

  // * loop for chef's tips items
  var tip = "";
  for (var k = 0; k < recipes.tips.length; k++) {
    tip += `
        <div class="box p-4 rounded-3 bg-orange-100 mb-2">
            <p
                class="d-flex align-items-center column-gap-2 mb-1 color-gray-700"
            >
                <span class="count"
                ><i class="fa-solid fa-check small"></i></span
                >${recipes.tips[k]}
            </p>
        </div>
    `;
  }

  document.getElementById("htmlMrkup").innerHTML = `
    <div class="row g-5 m-0 bg-white rounded-5 overflow-hidden shadow">
            <div class="col-lg-5 p-0 spec mt-0">
              <div
                class="position-relative w-100 h-100 rounded-start-5 bg-info object-fit-cover overflow-hidden"
              >
                <img
                
                  src="${recipes.imagSource}"
                  class="w-100 object-cover h-100"
                  alt="food"
                />
                <div
                  class="rounded-pill bg-white position-absolute top-0 start-0 d-flex align-items-center column-gap-1 py-2 px-3 m-3"
                >
                  <i class="fa-solid fa-star text-warning"></i>
                  <span class="fw-bold">${recipes.rating} </span>
                  <span class="color-gray-500 small">(${
                    recipes.reviews
                  } reviews)</span>
                </div>

                <div
                  class="row row-cols-3 position-absolute bottom-0 start-0 end-0 bg-white rounded-4 p-3 m-3"
                >
                  <div class="d-flex p-1 flex-column align-items-center">
                    <i class="fs-5 fa-solid fa-clock color-orange-500"></i>
                    <span class="fs-6 color-gray-500">Prep Time</span>
                    <span class="fw-bold">${recipes.preTime}</span>
                  </div>
                  <div class="d-flex p-1 flex-column align-items-center">
                    <i class="fs-5 fa-solid fa-fire-burner color-red-500"></i>
                    <span class="fs-6 color-gray-500">Cook Time</span>
                    <span class="fw-bold">${recipes.coockTime}</span>
                  </div>
                  <div class="d-flex p-1 flex-column align-items-center">
                    <i class="fs-5 fa-solid fa-users color-blue-500"></i>
                    <span class="fs-6 color-gray-500">Servings</span>
                    <span class="fw-bold">${recipes.servings} </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-7 ps-5 overflow-y-auto fixed-height">
              <div class="inner">
                <div
                  class="d-flex flex-column flex-xl-row align-items-center justify-content-between align-items-center"
                >
                  <div class="w-75">
                    <div>
                      <span
                        class="rounded-pill color-green-700 bg-green-100 small px-2 py-1 me-1"
                        >${recipes.difficulty}</span
                      >
                      <span
                        class="color-blue-700 bg-blue-100 rounded-pill small px-2 py-1"
                        >${recipes.region}</span
                      >
                    </div>
                    <h2 class="fw-bolder my-2">${recipes.name}</h2>
                    <p class="lead ">
                      ${recipes.desc}
                    </p>
                  </div>
                  <div class="mt-3">
                    <button class="my-btn btn my-1">
                      <i class="fa-solid fa-bookmark"></i>
                    </button>
                    <button class="my-btn btn">
                      <i class="fa-solid fa-share-nodes"></i>
                    </button>
                  </div>
                </div>
                <div class="small ${
                  recipes.isExtended ? "d-flex" : "d-none"
                } align-items-center  p-2 rounded-3 warning my-2">
                  <p class="text-danger fs-4 me-2"><i class="fa-solid fa-triangle-exclamation"></i></p>
                  <div class="">
                    <p class="fw-bold text-danger mb-0">Extended Preparation Time</p>
                    <p class="small text-danger">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                  </div>
                </div>

                <div class="pill mb-3">
                  <!-- Tabs Navigation -->
                  <ul
                    class="nav nav-underline mb-4 border-bottom mx-auto pb-2 small justify-content-center"
                    id="recipeTabs"
                    role="tablist"
                  >
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link active"
                        id="ingredients-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#ingredients"
                        type="button"
                        role="tab"
                        aria-controls="ingredients"
                        aria-selected="true"
                      >
                        <i class="fa-solid fa-list-check me-1"></i> Ingredients
                      </button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link"
                        id="instructions-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#instructions"
                        type="button"
                        role="tab"
                        aria-controls="instructions"
                        aria-selected="false"
                      >
                        <i class="fa-solid fa-book-open me-1"></i> Instructions
                      </button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link"
                        id="nutrition-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#nutrition"
                        type="button"
                        role="tab"
                        aria-controls="nutrition"
                        aria-selected="false"
                      >
                        <i class="fa-solid fa-chart-pie me-1"></i> Nutrition
                      </button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link"
                        id="reviews-tab"
                        data-bs-toggle="pill"
                        data-bs-target="#reviews"
                        type="button"
                        role="tab"
                        aria-controls="reviews"
                        aria-selected="false"
                      >
                        <i class="fa-solid fa-lightbulb me-1"></i> Chef's Tips
                      </button>
                    </li>
                  </ul>

                  <!--? Tabs Content -->
                  <div class="tab-content" id="recipeTabsContent">
                    <!--* Ingredients Tab -->
                    <div
                      class="tab-pane spec-h small fw-medium fade show active bg-orange-50 p-2 rounded-4 overflow-y-auto"
                      id="ingredients"
                      role="tabpanel"
                      aria-labelledby="ingredients-tab"
                      tabindex="0"
                    >
                      ${ingred}
                    </div>

                    <!--* Instructions Tab -->
                    <div
                      class="tab-pane fade spec-h overflow-y-auto"
                      id="instructions"
                      role="tabpanel"
                      aria-labelledby="instructions-tab"
                      tabindex="0"
                    >
                      
                      ${instruc}
                    </div>

                    <!--* Nutrition Tab -->
                    <div
                      class="tab-pane fade spec-h overflow-y-auto"
                      id="nutrition"
                      role="tabpanel"
                      aria-labelledby="nutrition-tab"
                      tabindex="0"
                    >
                      <div class="nutrient-card rounded-4 p-4 shadow-sm">
                        <div class="row g-4 text-md-start">
                          <!-- Calories -->
                          <div class="col-md-6">
                            <div
                              class="d-flex align-items-center py-3 px-2 justify-content-between gap-3 bg-gray-100 rounded-2"
                            >
                              <div
                                class="d-flex align-items-center column-gap-2"
                              >
                                <div
                                  class="icon-bg-1 icon-bg rounded-4 d-flex align-items-center justify-content-center text-danger"
                                >
                                  <i class="fas fa-fire"></i>
                                </div>
                                <div class="color-gray-700">Calories</div>
                              </div>
                              <div>
                                <div class="fw-bold fs-5">${
                                  recipes.nutrition.Calories
                                }</div>
                              </div>
                            </div>
                          </div>
                          <!-- protin -->
                          <div class="col-md-6">
                            <div
                              class="d-flex align-items-center py-3 px-2 justify-content-between gap-3 bg-light-subtle rounded-2"
                            >
                              <div
                                class="d-flex align-items-center column-gap-2"
                              >
                                <div
                                  class="icon-bg-2 icon-bg rounded-4 d-flex align-items-center justify-content-center text-primary"
                                >
                                  <i class="fas fa-dumbbell"></i>
                                </div>
                                <div class="color-gray-700">Protein</div>
                              </div>
                              <div>
                                <div class="fw-bold fs-5">${
                                  recipes.nutrition.Protein
                                }</div>
                              </div>
                            </div>
                          </div>
                          <!-- Carbs -->
                          <div class="col-md-6">
                            <div
                              class="d-flex align-items-center py-3 px-2 justify-content-between gap-3 bg-light-subtle rounded-2"
                            >
                              <div
                                class="d-flex align-items-center column-gap-2"
                              >
                                <div
                                  class="icon-bg-3 icon-bg rounded-4 d-flex align-items-center justify-content-center text-warning"
                                >
                                  <i class="fa-solid fa-wheat-awn"></i>
                                </div>
                                <div class="color-gray-700">Carbohydrates</div>
                              </div>
                              <div>
                                <div class="fw-bold fs-5">${
                                  recipes.nutrition.Carbohydrates
                                }</div>
                              </div>
                            </div>
                          </div>
                          <!-- Fat -->
                          <div class="col-md-6">
                            <div
                              class="d-flex align-items-center py-3 px-2 justify-content-between gap-3 bg-light-subtle rounded-2"
                            >
                              <div
                                class="d-flex align-items-center column-gap-2"
                              >
                                <div
                                  class="icon-bg-4 icon-bg rounded-4 d-flex align-items-center justify-content-center"
                                >
                                  <i class="fa-solid fa-droplet"></i>
                                </div>
                                <div class="color-gray-700">Fat</div>
                              </div>
                              <div>
                                <div class="fw-bold fs-5">${
                                  recipes.nutrition.Fat
                                }</div>
                              </div>
                            </div>
                          </div>
                          <!-- Fiber -->
                          <div class="col-md-6">
                            <div
                              class="d-flex align-items-center py-3 px-2 justify-content-between gap-3 bg-light-subtle rounded-2"
                            >
                              <div
                                class="d-flex align-items-center column-gap-2"
                              >
                                <div
                                  class="icon-bg-5 icon-bg rounded-4 d-flex align-items-center justify-content-center text-success"
                                >
                                  <i class="fas fa-seedling"></i>
                                </div>
                                <div class="color-gray-700">Fiber</div>
                              </div>
                              <div>
                                <div class="fw-bold fs-5">${
                                  recipes.nutrition.Fiber
                                }</div>
                              </div>
                            </div>
                          </div>
                          <!-- Sodium -->
                          <div class="col-md-6">
                            <div
                              class="d-flex align-items-center py-3 px-2 justify-content-between gap-3 bg-light-subtle rounded-2"
                            >
                              <div
                                class="d-flex align-items-center column-gap-2"
                              >
                                <div
                                  class="icon-bg-6 icon-bg rounded-4 d-flex align-items-center justify-content-center"
                                >
                                  <i class="fas fa-flask"></i>
                                </div>
                                <div class="color-gray-700">Sodium</div>
                              </div>
                              <div>
                                <div class="fw-bold fs-5">${
                                  recipes.nutrition.Sodium
                                }</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!--* Reviews Tab -->
                    <div
                      class="tab-pane fade spec-h overflow-auto"
                      id="reviews"
                      role="tabpanel"
                      aria-labelledby="reviews-tab"
                      tabindex="0"
                    >
                      ${tip}
                    </div>
                  </div>
                </div>
              </div>
              <button onclick="reTry()" class="btn btn-danger my-button p-2 rounded-3 my-3" ><i class="fa-solid fa-rotate me-2" ></i>Try Another Recipe</button>
            </div>
          </div>
    `;

}
