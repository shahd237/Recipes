var modal=document.getElementById("model");
var single=document.getElementById("single");
var link=document.querySelectorAll(".nav-link");
var exampleModalLabel=document.getElementById("exampleModalLabel");
var getMore=document.getElementById("getMore");
var input1=document.getElementById("input1");
var searchWords=document.getElementById("searchWords");
var error=document.getElementById("error");
var rowData=document.getElementById("data");



// let Allrecipes=[]
// async function getData(kalma){
//     let res=await fetch(`https://forkify-api.herokuapp.com/api/search?q=${kalma}`)
//     let data= await res.json()
//     console.log(data.recipe)
//     Allrecipes=data.recipes;
//     displayrecipes()
// }

// getData('pizza')

// // navbar
// link.forEach((singlelink=>{
//     singlelink.addEventListener('click',(e)=>{
//         console.log(e.target.innerHTML)
//         getData(e.target.innerHtML)
//     })
// }))




// function displayrecipes(){
//     let car=''
//     for(let i=0;i<Allrecipes.length;i++){
//         car+=`
//         <div class="col-lg-4 col-md-6 col-sm-12 p-5 text-center">
//         <img src="${Allrecipes[i].image_url}" alt="" class="w-100 h-100"  data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="getsinglerecipe(${Allrecipes[i].recipe_id})">
//         <h2>${Allrecipes[i].title}</h2>
//         <h4>${Allrecipes[i].publisher}</h4>
//         </div>   `
//     }
//     rowData.innerHTML=car
// }


// let singlerecipe=[]
// async function getsinglerecipe(id){
//     let res=await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`)
//     let data=await res.json()
//     console.log(data.recipe)
//     singlerecipe=data.recipe;
//    displaysinglerecipe()
// }



// function displaysinglerecipe(){
//     document.getElementById("exampleModalLabel").innerHTML=singlerecipe.title;
//    let ingredients='';
//    for(let i=0;i<singlerecipe.ingredients.length;i++){
//        ingredients+=`
//             <li>${singlerecipe.ingredients[i]}</li>
//        `
//     } 

//     let car=`
//         <img src="${singlerecipe.image_url}" alt="" class="w-50 h-75"> 
//         <h2>${singlerecipe.title}</h2>
//         <ul>${ingredients}</ul>
         
//     `
//      modal.innerHTML=car

// }









// // Search Function

// const fooditems = [
//     "carrot", "broccoli", "asparagus", "cauliflower", "corn", "cucumber", "green pepper", "lettuce", "mushrooms", "onion",
//     "potato", "pumpkin", "red pepper", "tomato", "beetroot", "brussel sprouts", "peas", "zucchini", "radish", "sweet potato",
//     "artichoke", "leek", "cabbage", "celery", "chili", "garlic", "basil", "coriander", "parsley", "dill", "rosemary",
//     "oregano", "cinnamon", "saffron", "green bean", "bean", "chickpea", "lentil", "apple", "apricot", "avocado", "banana",
//     "blackberry", "blackcurrant", "blueberry", "boysenberry", "cherry", "coconut", "fig", "grape", "grapefruit", "kiwifruit",
//     "lemon", "lime", "lychee", "mandarin", "mango", "melon", "nectarine", "orange", "papaya", "passion fruit", "peach",
//     "pear", "pineapple", "plum", "pomegranate", "quince", "raspberry", "strawberry", "watermelon", "salad", "pizza",
//     "pasta", "popcorn", "lobster", "steak", "bbq", "pudding", "hamburger", "pie", "cake", "sausage", "tacos", "kebab",
//     "poutine", "seafood", "chips", "fries", "masala", "paella", "som tam", "chicken", "toast", "marzipan", "tofu", 
//     "ketchup", "hummus", "chili", "maple syrup", "parma ham", "fajitas", "champ", "lasagna", "poke", "chocolate",
//     "croissant", "arepas", "bunny chow", "pierogi", "donuts", "rendang", "sushi", "ice cream", "duck", "curry", "beef", 
//     "goat", "lamb", "turkey", "pork", "fish", "crab", "bacon", "ham", "pepperoni", "salami", "ribs"
// ]

// function search(word){
//     let car='';
//     for(let i=0;i<fooditems.length;i++){
//          if(fooditems[i].includes(word)){
//             car+=`  
//                 <li onclick=getData(${fooditems[i]})>${fooditems[i].replace(word,`<span class="span">${word}</span>`)}</li>
//             `
//          }
//     }

//     searchWords.innerHTML=car

//     if(car.length==0){
//        error.classList.remove('d-none')
//     }else{
//       searchWords.classList.remove('d-none')
//        error.classList.add('d-none')
//     }
    
//     if(input1.value==""){
//         error.classList.add('d-none')
//     }
  
// }


// input1.addEventListener('keyup',()=>{
//     let value=input1.value.toLowerCase();
//     search(value)
// })






// Define Api For All Recipes
let AllRecipes=[]
async function getRecipes(kalma){
    let res= await fetch(`https://forkify-api.herokuapp.com/api/search?q=${kalma}`);
    let data=await res.json();
    AllRecipes=data.recipes;
    console.log(data.recipes)
    displayRecipes()

}
getRecipes('pizza')
// Create Data Of Api
function displayRecipes(){
    let car='';
    for(let i=0;i<AllRecipes.length;i++){
        car+=`
        <div class="col-lg-4 col-md-6 col-sm-12 p-5">
      <div class="text-center">
       <img src="${AllRecipes[i].image_url}" alt="" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="getSingleRecipe(${AllRecipes[i].recipe_id})">
       <h2>${AllRecipes[i].title}</h2>
       <h4>${AllRecipes[i].publisher}</h4>
      </div>
      </div>
       `
    }
    rowData.innerHTML=car;
}

// Get Single Recipe
let singleRecipe=[];
async function getSingleRecipe(id){
    let res=await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`)
    let data=await res.json();
    singleRecipe=data.recipe;
    displaySingleRecipe();
}


function displaySingleRecipe(){
 let ingredients='';
 for(let i=0;i<singleRecipe.ingredients.length;i++){
  ingredients+=`
  <ul>
  <li>${singleRecipe.ingredients[i]}</li>
  </ul>
  `
 }

    let box='';
    box+=`
      <img src="${singleRecipe.image_url}" alt="" class="w-50 h-75">
        <h2>${singleRecipe.title}</h2>
    `
    modal.innerHTML=box+ingredients;
    let modal_title=document.getElementById('exampleModalLabel')
    modal_title.innerHTML=singleRecipe.title;

}

//  * Search Food *  //

const foodItems = [
    "carrot", "broccoli", "asparagus", "cauliflower", "corn", "cucumber", "green pepper", "lettuce", "mushrooms", "onion",
    "potato", "pumpkin", "red pepper", "tomato", "beetroot", "brussel sprouts", "peas", "zucchini", "radish", "sweet potato",
    "artichoke", "leek", "cabbage", "celery", "chili", "garlic", "basil", "coriander", "parsley", "dill", "rosemary",
    "oregano", "cinnamon", "saffron", "green bean", "bean", "chickpea", "lentil", "apple", "apricot", "avocado", "banana",
    "blackberry", "blackcurrant", "blueberry", "boysenberry", "cherry", "coconut", "fig", "grape", "grapefruit", "kiwifruit",
    "lemon", "lime", "lychee", "mandarin", "mango", "melon", "nectarine", "orange", "papaya", "passion fruit", "peach",
    "pear", "pineapple", "plum", "pomegranate", "quince", "raspberry", "strawberry", "watermelon", "salad", "pizza",
    "pasta", "popcorn", "lobster", "steak", "bbq", "pudding", "hamburger", "pie", "cake", "sausage", "tacos", "kebab",
    "poutine", "seafood", "chips", "fries", "masala", "paella", "som tam", "chicken", "toast", "marzipan", "tofu", 
    "ketchup", "hummus", "chili", "maple syrup", "parma ham", "fajitas", "champ", "lasagna", "poke", "chocolate",
    "croissant", "arepas", "bunny chow", "pierogi", "donuts", "rendang", "sushi", "ice cream", "duck", "curry", "beef", 
    "goat", "lamb", "turkey", "pork", "fish", "crab", "bacon", "ham", "pepperoni", "salami", "ribs"
]

function search(word){
    let cart=''
    for(let i=0;i<foodItems.length;i++){
        if(foodItems[i].includes(word)){
            cart+=`
               <li onclick="getRecipes('${foodItems[i]}')">${foodItems[i].replace(word,`<span class="span">${word}</span>`)}</li>
            `
        }
    }
    searchWords.innerHTML=cart
    if(cart.length==0){
        error.classList.remove('d-none')
    }else{
        searchWords.classList.remove('d-none')
        error.classList.add('d-none')
    }
   
}

input1.addEventListener('keyup',()=>{
    let value=input1.value.toLowerCase();
    search(value)
})