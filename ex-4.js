// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here
for (const char of restaurants) {
  let promoteRestaurant = `Restaurant Name: ${char}`;
  newRestaurants.push(promoteRestaurant);
}
console.log(newRestaurants);
