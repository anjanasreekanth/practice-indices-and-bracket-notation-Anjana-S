
//Task 1: Create a multi-dimensional array with nine books and/or movies of your choice

let playList = [
    ["Hamlet", "Dracula", "Rebecca", "Emma", "Beloved", "Gilead", "Becoming", "Educated", "Wild"],
    ["Titanic", "Frozen", "Moana", "Finding Nemo", "Hail Mary", "Avatar", "Mission Impossible", "Michael", "Animal Farm"]
];

//Task 2: Access and log all the elements in the array using bracket notation with numbers

console.log(playList[0][0], playList[0][1], playList[0][2], playList[0][3], playList[0][4], playList[0][5],
    playList[0][6], playList[0][7], playList[0][8], playList[1][0], playList[1][1], playList[1][2],
    playList[1][3], playList[1][4], playList[1][5], playList[1][6], playList[1][7], playList[1][8]
);

//Task 3: Access and log all the elements in the array using bracket notation with variables as indices. Use the variables row and item.

for (let i = 0; i < playList.length; i++) {
    console.log(`\n--- Processing Row Index [${i}] ---`);
    for (let j = 0; j < playList[i].length; j++) {
        let currentItem = playList[i][j];
        console.log(`Accessed at [${i}][${j}]: ${currentItem}`);
    }
}


//Task 4: Write a loop that prints all the items on the second shelf.

for (let i = 1; i < playList.length; i++) {
    for (let j = 0; j < playList[i].length; j++) {
        console.log(playList[i][j]);
    }
}

