const progress = document.getElementById("progress"); //select progress bar
const circles = document.querySelectorAll(".circle");// select all circles
const prev = document.getElementById("prev");// select previous button
const next = document.getElementById("next");// select next button

let currentStep = 1; //start from step 1

next.addEventListener("click", () => { // when next button is clicked

  currentStep++; // current step increased by 1

  if(currentStep > circles.length){ // stop at last circle 
    currentStep = circles.length;
  }

  update();
});

prev.addEventListener("click", () => { // when previous button is clicked

  currentStep--; //the step is decreased by 1   

  if(currentStep < 1){ // stop at first circle
    currentStep = 1;
  }

  update();
});

function update(){ //Main function to update 

  circles.forEach((circle, index) => { //loop through all circles

    if(index < currentStep){ 

  circle.classList.add("active");

  // previous completed steps show tick
  if(index < currentStep - 1){
    circle.innerHTML = "✓";
  }

  // current active step shows number
  else{
    circle.innerHTML = index + 1;
  }

}
else{

  circle.classList.remove("active");

  // upcoming steps show numbers
  circle.innerHTML = index + 1;
}

  });

  const activeCircles =
    document.querySelectorAll(".active");

  progress.style.width =  //controls blue line width
    ((activeCircles.length - 1) /
    (circles.length - 1)) * 100 + "%";

  if(currentStep === 1){ // disable previous button at first step
    prev.disabled = true;
  }
  else{
    prev.disabled = false; //enables previous button after first step
  }

  if(currentStep === circles.length){ // disable next button at last step
    next.disabled = true;
  }
  else{ //enables next button before last step
    next.disabled = false;
  }

}