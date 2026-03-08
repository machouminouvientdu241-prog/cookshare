// -------------------
// MINI COMPTE
// -------------------
let currentUser = localStorage.getItem("currentUser") || "";

if(document.getElementById("currentUser")){
    document.getElementById("currentUser").value = currentUser;
}

document.getElementById("loginBtn")?.addEventListener("click", function(){

    const pseudo = document.getElementById("currentUser").value.trim();

    if(!pseudo){
        alert("Entre un pseudo !");
        return;
    }

    currentUser = pseudo;
    localStorage.setItem("currentUser", pseudo);

    alert("Connecté en tant que " + pseudo);

    displayMyRecipes();
    displayAllRecipes();
});


// -------------------
// RECETTES
// -------------------
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];


function saveRecipes(){
    localStorage.setItem("recipes", JSON.stringify(recipes));
}


// -------------------
// PUBLIER RECETTE
// -------------------
document.getElementById("publishBtn")?.addEventListener("click", function(){

    if(!currentUser){
        alert("Connecte toi avant de publier !");
        return;
    }

    const name = document.getElementById("name").value.trim();
    const origin = document.getElementById("origin").value.trim();
    const ingredients = document.getElementById("ingredients").value.trim();
    const story = document.getElementById("story").value.trim();
    const image = document.getElementById("image").value.trim();


    if(!name || !origin || !ingredients){
        alert("Remplis les champs obligatoires !");
        return;
    }


    const recipe = {

        name: name,
        origin: origin,
        ingredients: ingredients.split("\n"),
        story: story,
        image: image,
        author: currentUser,
        likes: 0,
        favorite: false
    };


    recipes.push(recipe);

    saveRecipes();

    displayMyRecipes();
    displayAllRecipes();

    clearForm();
});


// -------------------
// VIDER FORMULAIRE
// -------------------
function clearForm(){

    document.getElementById("name").value = "";
    document.getElementById("origin").value = "";
    document.getElementById("ingredients").value = "";
    document.getElementById("story").value = "";
    document.getElementById("image").value = "";

}


// -------------------
// AFFICHER TOUTES LES RECETTES
// -------------------
function displayAllRecipes(){

    const list = document.getElementById("allRecipes");

    if(!list) return;

    list.innerHTML = "";

    recipes.forEach((r,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
        <h3>${r.name}</h3>
        <p><strong>Origine :</strong> ${r.origin}</p>
        <p><strong>Auteur :</strong> ${r.author}</p>

        ${r.image ? `<img src="${r.image}" width="200">` : ""}

        <p>${r.story}</p>

        <ul>
        ${r.ingredients.map(i=>`<li>${i}</li>`).join("")}
        </ul>

        <button onclick="likeRecipe(${index})">👍 ${r.likes}</button>

        <button onclick="favoriteRecipe(${index})">
        ${r.favorite ? "❤️" : "🤍"}
        </button>

        ${r.author === currentUser ? `<button onclick="deleteRecipe(${index})">Supprimer</button>` : ""}
        `;

        list.appendChild(li);
    });

}


// -------------------
// MES RECETTES
// -------------------
function displayMyRecipes(){

    const list = document.getElementById("myRecipeList");

    if(!list) return;

    list.innerHTML = "";

    recipes.forEach((r,index)=>{

        if(r.author === currentUser){

            const li = document.createElement("li");

            li.innerHTML = `
            <h3>${r.name}</h3>
            <p><strong>Origine :</strong> ${r.origin}</p>

            ${r.image ? `<img src="${r.image}" width="200">` : ""}

            <button onclick="deleteRecipe(${index})">
            Supprimer
            </button>
            `;

            list.appendChild(li);
        }

    });

}


// -------------------
// LIKE
// -------------------
function likeRecipe(index){

    recipes[index].likes++;

    saveRecipes();

    displayAllRecipes();
    displayMyRecipes();
}


// -------------------
// FAVORIS
// -------------------
function favoriteRecipe(index){

    recipes[index].favorite = !recipes[index].favorite;

    saveRecipes();

    displayAllRecipes();
}


// -------------------
// SUPPRIMER
// -------------------
function deleteRecipe(index){

    if(confirm("Supprimer cette recette ?")){

        recipes.splice(index,1);

        saveRecipes();

        displayAllRecipes();
        displayMyRecipes();
    }

}


// -------------------
// INITIALISATION
// -------------------
displayAllRecipes();
displayMyRecipes();