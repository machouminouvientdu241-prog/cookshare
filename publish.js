// ------------------------
// Mini-compte
// ------------------------
let currentUserId = localStorage.getItem("currentUser") || "";

if(currentUserId){
    document.getElementById("currentUser").value = currentUserId;
    displayMyRecipes(currentUserId);
}

// ------------------------
// Toutes les recettes
// ------------------------
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

// Sauvegarder dans localStorage
function saveRecipes(){
    localStorage.setItem("recipes", JSON.stringify(recipes));
}

// ------------------------
// Connexion / Mini-compte
// ------------------------
document.getElementById("loginBtn")?.addEventListener("click", function(){
    const pseudo = document.getElementById("currentUser").value.trim();
    if(!pseudo){
        alert("Entrez un pseudo pour continuer !");
        return;
    }
    currentUserId = pseudo;
    localStorage.setItem("currentUser", currentUserId);
    alert("Connecté en tant que " + currentUserId);
    displayMyRecipes(currentUserId);
    displayAllRecipes();
});

// ------------------------
// Publier une recette
// ------------------------
document.getElementById("publishBtn")?.addEventListener("click", function(){
    if(!currentUserId){
        alert("Veuillez vous connecter avant de publier !");
        return;
    }

    const name = document.getElementById("name").value.trim();
    const origin = document.getElementById("origin").value.trim();
    const ingredients = document.getElementById("ingredients").value.trim();
    const story = document.getElementById("story").value.trim();
    const image = document.getElementById("image").value.trim();

    if(!name || !origin || !ingredients){
        alert("Merci de remplir le nom, l'origine et les ingrédients.");
        return;
    }

    const recipe = {
        name,
        origin,
        author: currentUserId,
        ingredients: ingredients.split("\n"),
        story,
        image,
        likes: 0,
        isFavorite: false,
        userId: currentUserId
    };

    recipes.push(recipe);
    saveRecipes();

    displayMyRecipes(currentUserId);
    displayAllRecipes();

    ["name","origin","ingredients","story","image"].forEach(id=>document.getElementById(id).value="");
});

// ------------------------
// Afficher toutes les recettes (index.html)
// ------------------------
function displayAllRecipes(){
    const list = document.getElementById("allRecipes");
    if(!list) return;
    list.innerHTML = "";

    recipes.forEach((r,i)=>{
        const li = document.createElement("li");
        let deleteBtn = "";
        if(r.userId === currentUserId){
            deleteBtn = `<button onclick="deleteRecipe(${i})" style="background:red;color:white;">🗑 Supprimer</button>`;
        }

        li.innerHTML = `
            <h3>${r.name}</h3>
            <p><strong>Origine :</strong> ${r.origin}</p>
            <p><strong>Auteur :</strong> ${r.author}</p>
            <p>${r.story}</p>
            ${r.image ? `<img src="${r.image}" alt="${r.name}" style="max-width:200px;">` : ""}
            <ul>${r.ingredients.map(ing=>`<li>${ing}</li>`).join("")}</ul>
            <button onclick="likeRecipe(${i})">👍 ${r.likes}</button>
            <button onclick="toggleFavorite(${i})">${r.isFavorite ? "💖" : "🤍"}</button>
            ${deleteBtn}
        `;
        list.appendChild(li);
    });
}

// ------------------------
// Afficher les recettes de l'utilisateur (publish.html)
// ------------------------
function displayMyRecipes(userId){
    const list = document.getElementById("myRecipeList");
    if(!list) return;
    list.innerHTML = "";

    recipes.filter(r=>r.userId===userId).forEach((r,i)=>{
        const li = document.createElement("li");
        li.innerHTML = `
            <h3>${r.name}</h3>
            <p><strong>Origine :</strong> ${r.origin}</p>
            <p>${r.story}</p>
            ${r.image ? `<img src="${r.image}" alt="${r.name}" style="max-width:200px;">` : ""}
            <ul>${r.ingredients.map(ing=>`<li>${ing}</li>`).join("")}</ul>
            <button onclick="likeRecipe(${recipes.indexOf(r)})">👍 ${r.likes}</button>
            <button onclick="toggleFavorite(${recipes.indexOf(r)})">${r.isFavorite ? "💖" : "🤍"}</button>
            <button onclick="deleteRecipe(${recipes.indexOf(r)})" style="background:red;color:white;">🗑 Supprimer</button>
        `;
        list.appendChild(li);
    });
}

// ------------------------
// Like / Favoris / Supprimer
// ------------------------
function likeRecipe(index){
    recipes[index].likes++;
    saveRecipes();
    displayAllRecipes();
    displayMyRecipes(recipes[index].userId);
}

function toggleFavorite(index){
    recipes[index].isFavorite = !recipes[index].isFavorite;
    saveRecipes();
    displayAllRecipes();
    displayMyRecipes(recipes[index].userId);
}

function deleteRecipe(index){
    if(!confirm("Voulez-vous vraiment supprimer cette recette ?")) return;
    const userId = recipes[index].userId;
    recipes.splice(index,1);
    saveRecipes();
    displayAllRecipes();
    displayMyRecipes(userId);
}

// ------------------------
// Initialiser affichage
// ------------------------
displayAllRecipes();
if(currentUserId) displayMyRecipes(currentUserId);