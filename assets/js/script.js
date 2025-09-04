const container = document.getElementById("services");


const services = [
    {
        serviceName: "Web Development",
        description: "We build responsive and dynamic websites",
        basePrice: 500,
        currency: "USD",
        discount: "10%",
        imageLink: ("assets/img/web.jpg")
    },
      {
        serviceName: "UI Design",
        description: "Giving your bussiness the best look",
        basePrice: 300,
        currency: "USD",
        discount: "15%",
        imageLink: ("assets/img/ui1.jpg")
    },
      {
        serviceName: "SEO",
        description: "We are available for all your needs",
        basePrice: 230,
        currency: "USD",
        discount: "8%",
        imageLink: ("assets/img/seo.jpg")
    }
];

services.forEach( service  =>  {
    container.innerHTML += `
       
           <div class="col-12 col-md-6 col-lg-4 mb-4">
            <div class="card shadow h-100">
                <img class="card-img-top object-fit-cover" src="${service.imageLink}" alt="${service.serviceName}" style="height: 10rem;">
                <div class="card-body">
                    <h3 class="card-title fw-semibold">${service.serviceName}</h3>
                    <p class="card-text fw-semibold">${service.basePrice}(${service.currency})</p>
                    <p class="card-text fw-semibold">${service.discount}</p>
                    <p class="card-text fw-semibold">${service.description}</p>
                </div>
                 <button id="result" class="btn btn-primary">Check</button>
            </div>
           
        </div>
    `;
});


//  discounted price
function calculateDiscount(basePrice, discount) {
    return basePrice - (basePrice * (parseFloat(discount) / 100));
}


services.forEach(service => {
    const finalPrice = calculateDiscount(service.basePrice, service.discount)});
    
console.log(calculateDiscount(500, "10%"));

// Button function
const result = document.getElementById("result");

result.addEventListener("click", () => {
   alert("this.services")
});


// COLORS

let colors = ["black", "red", "orange", "purple"];


colors.push("yellow");

console.log(colors[1]);
console.log(colors);

const student = [{
    name: "John Doe",
    age: 25,
    grade: 35
}];

function updateGrade (grade){
    return grade + 35;
}


console.log(updateGrade(15));

// sum of numbers

const numbers = [1, 5, 6];

numbers.reduce((acc, curr) => acc + curr, 0);
console.log(numbers);



const number = document.getAnimations("number");

const marks = [35, 29, 15, 10]

let sum  = 0;

for (let i = 0; i < marks.length; i++){
    sum += marks[i];
}
number.innerHTML = (sum)


//  price and discount

let price = 500;
let discount = 10;
let discountedPrice = price - (price * (discount / 100));

console.log(discountedPrice);