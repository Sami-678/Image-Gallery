//  Steps for functionality

// 1. First make a variable 
// 2. then call the element using id
// 3. then gave the id which element you want to appear or Show

var Full_image_box = document.getElementById("FullImageBox");
var full_image = document.getElementById("full_image");

// make function
// 1. make function of Open_full_image using function
// 2. then declare its display flex as we write display none in Full_image
function Open_full_image(pic){
  Full_image_box.style.display = "flex";
  full_image.src = pic;
}

// Function to close full image
function Close_Full_image(){
  Full_image_box.style.display = "none";
}
