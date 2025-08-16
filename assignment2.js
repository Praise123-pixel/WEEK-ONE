//no.1 Create a function to create a user object 
//no.2 Create three users using the function
//no.3 Logout the properties of each user object
//no.4 Call the methods of each user object

// No.1: Create a function to create a user object
function createUser(name, email, age) {
    return {
        name: name,
        email: email,
        age: age,
        login: function() {
            console.log(this.name + " has logged in.");
        },
        logout: function() {
            console.log(this.name + " has logged out.");
        }
    };
}

// No.2: Create three users using the function
let user1 = createUser("Asiimire", "asiimire@refactory.com", 19);
let user2 = createUser("Praise", "praise@refactory.com", 19);
let user3 = createUser("Allan", "allan@refactory.com", 23);

// No.3: Log the properties of each user object
console.log("User 1:", user1);
console.log("User 2:", user2);
console.log("User 3:", user3);

// No.4: Call the methods of each user object
user1.login();
user1.logout();

user2.login();
user2.logout();

user3.login();
user3.logout();