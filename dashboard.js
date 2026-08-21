// ========================================
// DASHBOARD COLLECTION
// ========================================


const collectionGrid =
    document.getElementById(
        "collectionGrid"
    );


const collectionCount =
    document.getElementById(
        "collectionCount"
    );


const emptyCollection =
    document.getElementById(
        "emptyCollection"
    );


// ========================================
// GET COLLECTION
// ========================================

function getCollection() {

    return JSON.parse(
        localStorage.getItem(
            "animeCollection"
        )
    ) || [];

}


// ========================================
// DISPLAY COLLECTION
// ========================================

function displayCollection() {

    const collection =
        getCollection();


    collectionGrid.innerHTML =
        "";


    // ====================================
    // COUNT
    // ====================================

    collectionCount.textContent =
        `${collection.length} character${
            collection.length === 1
                ? ""
                : "s"
        } collected`;


    // ====================================
    // EMPTY
    // ====================================

    if (
        collection.length === 0
    ) {

        emptyCollection.style.display =
            "block";

        return;

    }


    emptyCollection.style.display =
        "none";


    // ====================================
    // CREATE CARDS
    // ====================================

    collection.forEach(
        character => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "character-card";


            const imagePath =
                character.image;


            card.innerHTML = `

                <div class="character-image-container">

                    <img
                        src="daily-quest/${imagePath}"
                        alt="${character.name}"
                        class="character-card-image"
                    >

                </div>


                <div class="character-card-name">

                    ${character.shortName}

                </div>

            `;


            collectionGrid.appendChild(
                card
            );

        }
    );

}


// ========================================
// LOAD
// ========================================

displayCollection();


// ========================================
// UPDATE WHEN RETURNING
// ========================================

window.addEventListener(
    "pageshow",
    displayCollection
);


window.addEventListener(
    "storage",
    displayCollection
);