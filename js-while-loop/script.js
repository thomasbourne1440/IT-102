
let currentInventory = 0;                           // Initialize the current inventory to entered number
let targetInventory = 10;                           // Set the target inventory to 10   

console.log("Restocking Eggs...");                  // Log a message indicating that the restocking process has started

while (currentInventory < targetInventory) {        // While the current inventory is less than the target inventory, execute the following block of code
    currentInventory++;
    console.log(currentInventory);
}

console.log("Inventory restocking complete!");      // Log a message indicating that the restocking process is complete
