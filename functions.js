// function functionName(){
//     //write any code here
//     //return
//     // console.log
// }
// functionName()

// function functionName(parametr){
//     //write any code here
//     //return
//     // console.log
// }
// functionName(arguments)


// function addTwoNumbers(){
//     let x=5;
//     let y=7;
//     let sum=x+y;
//     return sum;
// }
// console.log(addTwoNumbers())

// function addTwoNumbers(x,y){

//     let sum =x + y;
//     return sum;
// }
// console.log(addTwoNumbers(20,8));
// console.log(addTwoNumbers(7,8));
// console.log(addTwoNumbers(13,24));
// console.log(addTwoNumbers(5,58));

// function calculateTotalCost(quantity,unitPrice) {
//     const transportFee = 5000
// let subTotalCost = quantity * unitPrice
// let total = subTotalCost + transportFee
// return total    
// }
// console.log(calculateTotalCost(2,350000));

// // let totalBeforeVat = calculateTotalCost(2,350000);
// function calculatePriceAfterTax(total){
//     const vat = 0.18
//     let vatFee = total * vat
//     let priceAfterTax = total - vatFee
//     return {priceAfterTax, vatFee};
// }
// console.log(calculatePriceAfterTax(totalBeforeVat))

// //Functions with strings

// // function printFullName(){
// //     let firstName = "Praise";
// //     let lastName = "Asiimire";
// //     let fullName = firstName + space + lastname
// //     return fullName
// // }
// // console.log(printFullName())

// // let actions = [function greet(){
// //      console.log('hello')
// // },
// // function calculate(){
// //     console.log(1 + 1);
// // }]
// // function thankYou(){
// //     console.log('thank you for using our system')
// // }

// let unitPrice
// let quantity
// let address
// let productName
// let transportFee
// let vatFee
// let paymentMethod
// let calculateSubTotal
// let calculateUnitPrice


// let order = {
//     unitPrice: 500000,
//     quantity: 3,
//     calculateSubTotal: function(){
//         return this.unitPrice * this.quantity
//     }
// }
// order.unitPrice
// order.quantity
// order.calculateSubTotal()

// let car ={
//     name: "rangerover",
//     weight: 1000,
//     start: function(){
//         return 'vroom'
//     }
// }

// car.name
// car.weight
// car.start()

// console.log(car.name + car.weight)


function calctotalcost(qty, unitPrice) {
    let totalcost = qty * unitPrice
    return totalcost

}
console.log(calctotalcost(3, 5000))

function gettotalcost() {
    let qty = 3
    let unitPrice = 5000
    let totalcost = qty * unitPrice
    return totalcost

}

console.log(gettotalcost())


let addtotalcost = {
    qty: 3,
    unitPrice: 5000,
    totalcost: function () {
        return this.qty * this.unitPrice

    }
}

console.log(addtotalcost.totalcost())
//no.2 model a user object
//with proprties;emailusername,gender
//with methods;login,logout
//create 2 user objects Bob,Alice
//display the properties of the user objects
//call the different methods of the user objects
let user = {
    email: "prena@gmail.com",
    username: "prena",
    greeting: function () {
        return "Hello " + this.username + ". Happy Birthday"
    }

}
console.log(user.email)
console.log(user.greeting())

let birthYear = 2005;
let currentYear = 2025;
function ageCalc(birth, current) {
    let age = current - birth
    return age
}
console.log(ageCalc(2005,2025))


function createPhone(color, size, type){
    return{
        color: color,
        size: size,
        type: type,
    
        takePicture: function(){
            return this.type + "  1 + 2 + snap"
        },
        playMusic: function(){
            return this.type + " play + pause"
        },
        ring: function(){
            return this.type + " sound"
        }
    }
}
let phoneOne = createPhone("black", "large", "s24");
console.log(`Allan's phone: ${phoneOne}`)
let phoneTwo = createPhone("white", "large", "16promax");

console.log("phoneOne:", phoneOne);
console.log(phoneOne.takePicture());
console.log(phoneOne.playMusic());
console.log(phoneOne.ring());

//no.1 Create a function to create a user object 
//no.2 Create three users using the function
//no.3 Logout the properties of each user object
//no.4 Call the methods of each user object


