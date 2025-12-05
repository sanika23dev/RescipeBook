
var inputserach = document.querySelector(".inputessearch")
var btn = document.querySelector(".btn")
var reciecointainer = document.querySelector(".recipe-container")
var recipedeatilcontent = document.querySelector(".recipe-deatil-content")
var recipeclosebtn = document.querySelector(".recipe-close-btn")
var recipedetail = document.querySelector(".receipe-detail")

document.addEventListener("click", function(e) { 
    e.preventDefault()
})

var fetchfunction = async (query) => { 
  reciecointainer.innerHTML = "<h2>Fetching Recipes... 🙄 </h2>"
  reciecointainer.style.fontSize = "30px"
  
  try {
    var data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    var response = await data.json()

    reciecointainer.innerHTML = ""
    if (response.meals) {
      response.meals.forEach(meal => {
        const recipediv = document.createElement("div")
        recipediv.classList.add("recipe")
        recipediv.innerHTML = `
          <img class="imgaecoint" src="${meal.strMealThumb}" alt="recipe">
          <h3>${meal.strMeal}</h3>
          <p><span>${meal.strArea}</span> Dish</p>
          <p>Belongs to <span>${meal.strCategory}</span> Category</p>
        `
        var button = document.createElement("button")
        button.innerHTML = "View Recipe"
        recipediv.appendChild(button)
        
        button.addEventListener("click", function(){
          openrcipepopup(meal)
        })
       
        reciecointainer.appendChild(recipediv)
      });
    } else {
      reciecointainer.innerHTML = "<h2>No recipes found. Try another search 😶</h2>"
    }
  } catch (error) {
    console.error('Error:', error)
    reciecointainer.innerHTML = "<h2>An error occurred. Please try again later </h2>"
  }
}

var fetchingrediants = (meal) => {
  let ingredientlist = ""
  for(let i = 1; i <= 20; i++){ 
    var ingrediant = meal[`strIngredient${i}`]
    if(ingrediant){ 
      var measure = meal[`strMeasure${i}`]
      ingredientlist += `<li>${ingrediant} - ${measure}</li>`
    } else { 
      break;
    }
  }
  return ingredientlist
}

var openrcipepopup = (meal) => {
   recipedeatilcontent.innerHTML = `
   <h2>${meal.strMeal}</h2>
   <h3>Ingredients:</h3>
   <ul>${fetchingrediants(meal)}</ul>
   <h3>Instructions:</h3>
   <p>${meal.strInstructions}</p>
   `
   recipedetail.style.display = "block"
   
}

recipeclosebtn.addEventListener("click", function() {
  recipedetail.style.display = "none"
})

btn.addEventListener("click", function(e) {
    var searchinput = inputserach.value.trim()
    if (searchinput) {
      fetchfunction(searchinput)
    } else {
    reciecointainer.innerHTML = "Please enter a search term 😔"
    reciecointainer.style.fontSize = "35px"
    reciecointainer.style.fontWeight = "900px"
    }
})

inputserach.addEventListener("keyup", function(e) {
    if (e.key === "Enter") {
        var searchinput = inputserach.value.trim()
        if (searchinput) {
            fetchfunction(searchinput)
        } else {
                reciecointainer.innerHTML = "Please enter a search term 🙄"
        }
    }
})

// Search by category
//jar mi popup open kel rat background fixed rahega
