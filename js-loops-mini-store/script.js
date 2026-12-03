const inventory = ["MacBook Neo", "ASUS G14", "Googlebook", "Dell XPS", "Acer Nitro", "Lenovo ThinkPad"]; // Array of laptop selection in store, no need to change inventory number when products are added or subtracted
console.log("Laptop Selection:");  // print the string "Laptop Selection:" to console
for (let i = 0; i < inventory.length; i++) { // loop through the array, using inventory.length to dynamically determine the number of iterations
    console.log(inventory[i]); // Print items to console
} // Close the for-loop 