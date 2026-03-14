document.addEventListener("DOMContentLoaded", function () {

  


  let arr = document.querySelectorAll(".item");
  let current = 0;

  arr[current].classList.add("active");

  document.getElementById("nextbtn").onclick = function () {
    arr[current].classList.remove("active");

    current++;

    if (current >= arr.length) {
      current = 0;
    }

    arr[current].classList.add("active");
  };

  document.getElementById("prevbtn").onclick = function () {
    arr[current].classList.remove("active");

    current--;

    if (current < 0) {
      current = arr.length - 1;
    }

    arr[current].classList.add("active");
  };

});



//menu 

var menu = [
{
name: "LASAL CHEESE",
price: "$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food1.png"
},
{
name: "JUMBO CRAB SHRIMP",
price: "$24.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food2.png"
},
{
name: "KOKTAIL JUICE",
price: "$12.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food3.png"
},
{
name: "CAPO STEAK",
price: "$60.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food4.png"
},
{
name: "ORGANIC FRUIT SALAD",
price: "$8.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food5.png"
},
{
name: "CHEESE PIZZA",
price: "$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food6.png"
},
{
name: "KOFTA MEAT",
price: "$40.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food7.png"
},
{
name: "SPANISH PIES",
price: "$14.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food8.jpeg"
},
{
name: "CHEESE TOST",
price: "$6.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food9.jpeg"
},
{
name: "FRUIT SALAD",
price: "$14.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food10.jpeg"
},
{
name: "CHICKEN SHAWARMA",
price: "$20.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food11.jpeg"
},
{
name: "MEGA CHEESE PIZZA",
price: "$30.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food12.jpeg"
}
]
//gallar 


var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");


var imagesArr = [];
for (var i = 0; i < images.length; i++) {
imagesArr.push(images[i]);
}

var currentIndex = 0;


function showImage(index) {
boxItem.style.backgroundImage = "url(" + imagesArr[index].src +
")";
}


for (var j = 0; j < imagesArr.length; j++) {
(function (j) {
imagesArr[j].addEventListener("click", function () {
BoxContainer.style.display = "flex";
currentIndex = j;
showImage(currentIndex);
});
})(j);
}


BtnClose.addEventListener("click", function () {
BoxContainer.style.display = "none";
});


nextBtn.addEventListener("click", function () {
currentIndex++;
if (currentIndex === imagesArr.length) {
currentIndex = 0;
}
showImage(currentIndex);
});


prevBtn.addEventListener("click", function () {
currentIndex--;
if (currentIndex < 0) {
currentIndex = imagesArr.length - 1;
}
showImage(currentIndex);
});


BoxContainer.addEventListener("click", function (event) {
if (event.target === BoxContainer) {
BoxContainer.style.display = "none";
}
});


// form validation


document.addEventListener("DOMContentLoaded", function () {

document.getElementById("form").addEventListener("submit",function(e){
  e.preventDefault();
  
  var namee = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();
  
  
  var Error1 = document.getElementById("Error1");
  var Error2 = document.getElementById("Error2");
  var Error3 = document.getElementById("Error3");
  
  
  Error1.textContent="";
  Error2.textContent="";
  Error3.textContent="";
  
  var valid = true;

  if (namee === "") {
  Error1.textContent = "Please enter your name.";
  valid = false;
  } else if (namee.length < 3 || namee.length > 15) {
  Error1.textContent = "Name must be 3–15 characters.";
  valid = false;
  }


  if (email === "") {
Error2.textContent = "Please enter your email.";
valid = false;
}


if (subject !== "" && subject.length < 3) {
Error3.textContent = "Subject must be at least 3 characters.";
valid = false;
}



if (valid) {
alert("Form submitted successfully!");
}

if( namee === "" || email === "" || subject === "" || message === ""){
valid = false;
alert("complete form");
}
else if(email === "@" && email === ".com")
{
valid = false;
alert("complete form");
}
else{
valid = true; }
});
  


});


