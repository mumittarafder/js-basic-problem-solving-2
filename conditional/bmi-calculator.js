let weight = 60;
let height = 1.67;

let bmi = weight / (height ** 2); //(height^2 or height * height)



if(bmi < 18.5){
    console.log("you are underweight");

}

else if(bmi >= 18.5 && bmi <= 24.9){
    console.log("you are normal");
}

else if(bmi >= 25 && bmi <= 29.9) {
    console.log("you are overweight");
}

else {
    console.log("Otherwise, you are obese");
}
