// Movie Night Generator

const prompt = require("prompt-sync")();

const movies = [];
const snacks = [];
const drinks = [];

let input = "";

// Collect movies
let collectingMovies = true;

while (collectingMovies) {

    input = prompt("Enter a movie (or type done): ");

    if (input.toLowerCase() === "done") {

        if (movies.length === 0) {
            console.log("Please enter at least one movie.");
        }
        else {
            collectingMovies = false;
        }

    }
    else {
        movies.push(input);
    }
}

// Collect snacks
let collectingSnacks = true;

while (collectingSnacks) {

    input = prompt("Enter a snack (or type done): ");

    if (input.toLowerCase() === "done") {

        if (snacks.length === 0) {
            console.log("Please enter at least one snack.");
        }
        else {
            collectingSnacks = false;
        }

    }
    else {
        snacks.push(input);
    }
}

// Collect drinks
let collectingDrinks = true;

while (collectingDrinks) {

    input = prompt("Enter a drink (or type done): ");

    if (input.toLowerCase() === "done") {

        if (drinks.length === 0) {
            console.log("Please enter at least one drink.");
        }
        else {
            collectingDrinks = false;
        }

    }
    else {
        drinks.push(input);
    }
}

console.log("\nMovie Night Generator Ready!");

let running = true;

while (running) {

    console.log("\n--- MENU ---");
    console.log("1. Generate Movie Night");
    console.log("2. View Lists");
    console.log("3. Add More Items");
    console.log("4. Exit");

    input = prompt("Choose an option: ");

    switch (input) {

        case "1":

            const movie =
                movies[Math.floor(Math.random() * movies.length)];

            const snack =
                snacks[Math.floor(Math.random() * snacks.length)];

            const drink =
                drinks[Math.floor(Math.random() * drinks.length)];

            console.log("\nTonight's Movie Night:");
            console.log("Movie: " + movie);
            console.log("Snack: " + snack);
            console.log("Drink: " + drink);

            break;

        case "2":

            console.log("\nMovies:");
            console.log(movies);

            console.log("\nSnacks:");
            console.log(snacks);

            console.log("\nDrinks:");
            console.log(drinks);

            break;

        case "3":

            console.log("\n1. Add Movie");
            console.log("2. Add Snack");
            console.log("3. Add Drink");

            let choice = prompt("Choose: ");

            switch (choice) {

                case "1":
                    movies.push(prompt("Enter movie: "));
                    break;

                case "2":
                    snacks.push(prompt("Enter snack: "));
                    break;

                case "3":
                    drinks.push(prompt("Enter drink: "));
                    break;

                default:
                    console.log("Invalid option.");
            }

            break;

        case "4":

            console.log("Goodbye!");
            running = false;

            break;

        default:

            console.log("Invalid menu option.");
    }
}