const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const recipeCard = document.getElementById('recipe-card');
const errorMsg = document.getElementById('error-msg');
const loader = document.getElementById('loader');
const ingredientsList = document.getElementById('ingredients-list');
const ytContainer = document.getElementById('youtube-links-container');

// دالة لمعالجة النصوص العربية ليعمل البحث بذكاء (توحيد الهاء والتاء المربوطة)
function normalizeArabic(text) {
    return text.replace(/[أإآ]/g, 'ا')
               .replace(/ة/g, 'ه')
               .replace(/ى/g, 'ي')
               .trim();
}

// قاعدة البيانات (صور مضمونة من Unsplash وروابط يوتيوب حقيقية)
const egyptianMealsDB = [
    {
        id: "1",
        name: "Koshary",
        nameAr: "كشري",
        category: "Vegetarian",
        area: "Egyptian",
        img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop", 
        instructions: "1. Cook lentils and rice together until tender.\n2. Boil the macaroni in salted water.\n3. Prepare the signature spicy tomato sauce with rich garlic and a splash of vinegar.\n4. Deep fry the onions until golden and crispy.\n5. Layer everything in a bowl and top generously with the sauce and crispy onions.",
        ingredients: [
            { item: "Lentils", measure: "1 cup" },
            { item: "Rice", measure: "1 cup" },
            { item: "Macaroni", measure: "2 cups" },
            { item: "Tomato Juice", measure: "3 cups" },
            { item: "Onions", measure: "2 large" },
            { item: "Garlic", measure: "5 cloves" }
        ],
        youtubeLinks: [
            { title: "هبة أبو الخير", url: "https://www.youtube.com/watch?v=t7zhq8AUzGI" },
            { title: "نادية السيد", url: "https://www.youtube.com/watch?v=ZOEkNvAv8QU" }
        ]
    },
    {
        id: "2",
        name: "Molokhia",
        nameAr: "ملوخيه",
        category: "Main Course",
        area: "Egyptian",
        img: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop",
        instructions: "1. Bring rich chicken or meat broth to a rolling boil.\n2. Add the finely minced Molokhia leaves and stir gently.\n3. In a separate pan, fry crushed garlic and coriander in ghee until golden (The Taqliya).\n4. Pour the sizzling Taqliya over the soup (do not cover the pot!).\n5. Serve immediately with rice or fresh bread.",
        ingredients: [
            { item: "Minced Molokhia", measure: "500g" },
            { item: "Chicken Broth", measure: "3 cups" },
            { item: "Garlic", measure: "1 whole head" },
            { item: "Coriander", measure: "2 tbsp" },
            { item: "Ghee", measure: "2 tbsp" }
        ],
        youtubeLinks: [
            { title: "فاطمة أبو حاتي", url: "https://www.youtube.com/watch?v=Q3DeryVhfXU" },
            { title: "ملوخية ناشفة", url: "https://www.youtube.com/watch?v=v9rO2XCjsbQ" }
        ]
    },
    {
        id: "3",
        name: "Hawawshi",
        nameAr: "حواوشي",
        category: "Street Food",
        area: "Egyptian",
        img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop",
        instructions: "1. Mix the minced meat with finely chopped onions, peppers, and the special Hawawshi spices.\n2. Stuff the raw meat mixture evenly inside traditional Egyptian baladi bread.\n3. Brush the outside of the bread generously with oil or melted ghee.\n4. Bake in a hot oven until the bread becomes extremely crispy and the meat is fully cooked.",
        ingredients: [
            { item: "Minced Meat (with fat)", measure: "500g" },
            { item: "Baladi Bread", measure: "5 loaves" },
            { item: "Onions", measure: "3 large" },
            { item: "Green Peppers", measure: "2 pieces" },
            { item: "Hawawshi Spices", measure: "2 tbsp" }
        ],
        youtubeLinks: [
            { title: "نادية السيد", url: "https://www.youtube.com/watch?v=QHWoj9CkfpU" },
            { title: "فاطمة أبو حاتي", url: "https://www.youtube.com/watch?v=r7MIZ7WLK48" }
        ]
    }
];

function fetchRecipe(query) {
    recipeCard.classList.add('hidden');
    errorMsg.classList.add('hidden');
    loader.classList.remove('hidden');

    // معالجة الكلمة التي يبحث بها المستخدم
    const normalizedQuery = normalizeArabic(query).toLowerCase();

    setTimeout(() => {
        // البحث بالاسم الإنجليزي أو العربي بعد المعالجة
        const meal = egyptianMealsDB.find(m => {
            const normalizedNameAr = normalizeArabic(m.nameAr);
            const lowerNameEn = m.name.toLowerCase();
            return lowerNameEn.includes(normalizedQuery) || normalizedNameAr.includes(normalizedQuery);
        });

        if (meal) {
            renderRecipe(meal);
        } else {
            showError();
        }
    }, 400); 
}

function renderRecipe(meal) {
    loader.classList.add('hidden');
    recipeCard.classList.remove('hidden');

    document.getElementById('meal-img').src = meal.img;
    document.getElementById('meal-name').textContent = meal.name;
    document.getElementById('meal-category').innerHTML = `<i class="fa-solid fa-tag"></i> ${meal.category}`;
    document.getElementById('meal-area').innerHTML = `<i class="fa-solid fa-earth-americas"></i> ${meal.area}`;
    document.getElementById('meal-instructions').textContent = meal.instructions;

    ingredientsList.innerHTML = '';
    meal.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerHTML = `${ing.item} <span>${ing.measure}</span>`;
        ingredientsList.appendChild(li);
    });

    ytContainer.innerHTML = '';
    if (meal.youtubeLinks && meal.youtubeLinks.length > 0) {
        meal.youtubeLinks.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url;
            a.target = "_blank";
            a.className = "yt-btn";
            a.innerHTML = `<i class="fa-brands fa-youtube"></i> ${link.title}`;
            ytContainer.appendChild(a);
        });
    } else {
        ytContainer.innerHTML = '<p>No videos available.</p>';
    }
}

function showError() {
    loader.classList.add('hidden');
    errorMsg.classList.remove('hidden');
}

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
        fetchRecipe(query);
    }
});

// فتح التطبيق افتراضياً على الكشري
fetchRecipe('كشري');