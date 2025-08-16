//Basic function Expression
const greet = function(){
    console.log
}



//Find out the differences between function declarations and function expressions
//What are the limitations of using function expressions over function declarations
//Advantages of using function expressions over function declarations

//This is a declaration function
function jump(name){
    console.log(`${name} is jumping`)
}

 console.log(jump("allan"))


//This is an expression function
const walk = function(name, age){
    console.log(`at ${age} years old, ${name} was walking`)

}
console.log(walk("Prena", 20))

const sayWalk = function(){
    console.log("Pleasewalk!")
};
   sayWalk();