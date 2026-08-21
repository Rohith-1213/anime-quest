// ========================================
// ANIME QUEST
// ========================================


// ========================================
// CHARACTER DATA
// ========================================

const characters = [

    {
        day: 1,
        name: "Naruto Uzumaki",
        shortName: "Naruto",
        image: "images/naruto.png"
    },

    {
        day: 2,
        name: "Kakashi Hatake",
        shortName: "Kakashi",
        image: "images/kakashi.jpg"
    },

    {
        day: 3,
        name: "Madara Uchiha",
        shortName: "Madara",
        image: "images/Madara.png"
    },

    {
        day: 4,
        name: "Monkey D. Luffy",
        shortName: "Luffy",
        image: "images/Luffy.png"
    },

    {
        day: 5,
        name: "Roronoa Zoro",
        shortName: "Zoro",
        image: "images/Zoro.png"
    },

    {
        day: 6,
        name: "Vinsmoke Sanji",
        shortName: "Sanji",
        image: "images/Sanji.png"
    },

    {
        day: 7,
        name: "Whitebeard",
        shortName: "Whitebeard",
        image: "images/Whitebeard.png"
    },

    {
        day: 8,
        name: "Jiraiya",
        shortName: "Jiraiya",
        image: "images/Jiraiya.png"
    }

];


// ========================================
// SETTINGS
// ========================================

const TOTAL_DAYS = characters.length;

const MINIMUM_TASKS = 2;

const TOTAL_PIXELS = 18 * 18;


// ========================================
// ELEMENTS
// ========================================

const topDayNumber =
    document.getElementById("topDayNumber");

const characterDay =
    document.getElementById("characterDay");

const characterName =
    document.getElementById("characterName");

const characterImage =
    document.getElementById("characterImage");

const pixelOverlay =
    document.getElementById("pixelOverlay");

const taskProgress =
    document.getElementById("taskProgress");

const progressBar =
    document.getElementById("progressBar");

const taskList =
    document.getElementById("taskList");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const collectCharacterBtn =
    document.getElementById("collectCharacterBtn");

const previousDayBtn =
    document.getElementById("previousDayBtn");

const nextDayBtn =
    document.getElementById("nextDayBtn");

const toast =
    document.getElementById("toast");


// ========================================
// CURRENT DAY
// ========================================

let currentDay =
    parseInt(
        localStorage.getItem("currentQuestDay")
    ) || 1;


// ========================================
// GET DAY DATA
// ========================================

function getDayData(day) {

    const saved =
        localStorage.getItem(
            `animeQuestDay_${day}`
        );

    if (saved) {

        return JSON.parse(saved);

    }

    return {

        tasks: [],

        collected: false,

        // Stores the random pixel order
        // for this particular day.
        pixelOrder: [],

        // Stores how many pixels have
        // already been revealed.
        revealedPixels: 0

    };

}


// ========================================
// SAVE DAY DATA
// ========================================

function saveDayData(day, data) {

    localStorage.setItem(
        `animeQuestDay_${day}`,
        JSON.stringify(data)
    );

}


// ========================================
// GET CHARACTER
// ========================================

function getCharacter() {

    return characters.find(
        character =>
            character.day === currentDay
    );

}


// ========================================
// GET CURRENT DATA
// ========================================

function getCurrentData() {

    return getDayData(currentDay);

}


// ========================================
// SAVE CURRENT DATA
// ========================================

function saveCurrentData(data) {

    saveDayData(
        currentDay,
        data
    );

}


// ========================================
// CREATE RANDOM PIXEL ORDER
// ========================================

function createRandomPixelOrder() {

    const positions =
        Array.from(
            {
                length: TOTAL_PIXELS
            },
            (_, index) => index
        );


    // Fisher-Yates shuffle

    for (
        let i = positions.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );


        [
            positions[i],
            positions[j]
        ] =
        [
            positions[j],
            positions[i]
        ];

    }


    return positions;

}


// ========================================
// MAKE SURE PIXEL ORDER EXISTS
// ========================================

function ensurePixelOrder(data) {

    if (
        !Array.isArray(data.pixelOrder) ||
        data.pixelOrder.length !== TOTAL_PIXELS
    ) {

        data.pixelOrder =
            createRandomPixelOrder();


        saveCurrentData(data);

    }

}


// ========================================
// TOAST
// ========================================

function showToast(message) {

    toast.textContent =
        message;

    toast.classList.add("show");


    setTimeout(
        () => {

            toast.classList.remove("show");

        },
        2500
    );

}


// ========================================
// UPDATE DAY
// ========================================

function updateDay() {

    const character =
        getCharacter();


    if (!character) {

        return;

    }


    topDayNumber.textContent =
        currentDay;


    characterDay.textContent =
        `Day ${currentDay}`;


    characterName.textContent =
        character.name;


    previousDayBtn.disabled =
        currentDay === 1;


    nextDayBtn.disabled =
        currentDay === TOTAL_DAYS;


    loadCharacter();

    renderTasks();

}


// ========================================
// LOAD CHARACTER
// ========================================

function loadCharacter() {

    const character =
        getCharacter();


    if (!character) {

        return;

    }


    characterImage.src =
        character.image;


    characterImage.alt =
        character.name;


    characterImage.style.display =
        "block";


    createPixelOverlay();

}


// ========================================
// CREATE PIXEL OVERLAY
// ========================================

function createPixelOverlay() {

    pixelOverlay.innerHTML =
        "";


    const data =
        getCurrentData();


    ensurePixelOrder(data);


    const totalTasks =
        data.tasks.length;


    const completedTasks =
        data.tasks.filter(
            task =>
                task.completed
        ).length;


    // ====================================
    // NO MINIMUM TASKS
    // ====================================

    if (
        totalTasks < MINIMUM_TASKS
    ) {

        data.revealedPixels = 0;

        saveCurrentData(data);

    }


    // ====================================
    // CALCULATE TARGET REVEAL
    // ====================================

    let revealCount = 0;


    if (
        totalTasks >= MINIMUM_TASKS
    ) {

        revealCount =
            Math.floor(
                TOTAL_PIXELS *
                (
                    completedTasks /
                    totalTasks
                )
            );

    }


    // ====================================
    // CREATE PIXELS
    // ====================================

    for (
        let i = 0;
        i < TOTAL_PIXELS;
        i++
    ) {

        const pixel =
            document.createElement("div");


        pixel.className =
            "pixel";


        // IMPORTANT:
        // Use the RANDOM pixel order.

        const randomPosition =
            data.pixelOrder[i];


        if (
            i < revealCount
        ) {

            // Find the actual pixel that
            // belongs to this random position.

            // This pixel will be revealed
            // according to the shuffled order.

        }


        pixelOverlay.appendChild(
            pixel
        );

    }


    // ====================================
    // APPLY RANDOM REVEAL
    // ====================================

    const pixels =
        pixelOverlay.querySelectorAll(
            ".pixel"
        );


    for (
        let i = 0;
        i < revealCount;
        i++
    ) {

        const randomIndex =
            data.pixelOrder[i];


        if (
            pixels[randomIndex]
        ) {

            pixels[randomIndex]
                .classList.add(
                    "revealed"
                );

        }

    }

}


// ========================================
// RENDER TASKS
// ========================================

function renderTasks() {

    const data =
        getCurrentData();


    const tasks =
        data.tasks;


    taskList.innerHTML =
        "";


    // ====================================
    // ZERO TASKS
    // ====================================

    if (
        tasks.length === 0
    ) {

        taskList.innerHTML = `

            <div class="empty-message">

                <strong>No tasks yet.</strong>

                Add at least 2 tasks to
                begin your quest.

            </div>

        `;

    }


    // ====================================
    // ONE TASK
    // ====================================

    else if (
        tasks.length === 1
    ) {

        taskList.innerHTML = `

            <div class="empty-message">

                <strong>Add one more task</strong>

                to unlock your quest.

            </div>

        `;

    }


    // ====================================
    // TASKS
    // ====================================

    tasks.forEach(
        (
            task,
            index
        ) => {

            const taskElement =
                document.createElement(
                    "div"
                );


            taskElement.className =
                "task";


            taskElement.innerHTML = `

                <input
                    type="checkbox"
                    ${task.completed
                        ? "checked"
                        : ""}
                >

                <span>
                    ${task.text}
                </span>

                <button
                    class="remove-task-btn"
                    title="Remove task"
                >
                    🗑
                </button>

            `;


            const checkbox =
                taskElement.querySelector(
                    "input"
                );


            const removeButton =
                taskElement.querySelector(
                    ".remove-task-btn"
                );


            // =================================
            // CHECK TASK
            // =================================

            checkbox.addEventListener(
                "change",
                () => {

                    data.tasks[index]
                        .completed =
                        checkbox.checked;


                    saveCurrentData(
                        data
                    );


                    renderTasks();

                    updateProgress();

                    createPixelOverlay();

                }
            );


            // =================================
            // REMOVE TASK
            // =================================

            removeButton.addEventListener(
                "click",
                () => {

                    data.tasks.splice(
                        index,
                        1
                    );


                    saveCurrentData(
                        data
                    );


                    renderTasks();

                    updateProgress();

                    createPixelOverlay();


                    showToast(
                        "Task removed"
                    );

                }
            );


            taskList.appendChild(
                taskElement
            );

        }
    );


    updateProgress();

}


// ========================================
// UPDATE PROGRESS
// ========================================

function updateProgress() {

    const data =
        getCurrentData();


    const total =
        data.tasks.length;


    const completed =
        data.tasks.filter(
            task =>
                task.completed
        ).length;


    taskProgress.textContent =
        `${completed} / ${total} Tasks`;


    let percentage = 0;


    if (
        total > 0
    ) {

        percentage =
            (completed / total) *
            100;

    }


    progressBar.style.width =
        `${percentage}%`;


    updateCollectButton();

}


// ========================================
// COLLECT BUTTON
// ========================================

function updateCollectButton() {

    const data =
        getCurrentData();


    const total =
        data.tasks.length;


    const completed =
        data.tasks.filter(
            task =>
                task.completed
        ).length;


    const enoughTasks =
        total >= MINIMUM_TASKS;


    const allCompleted =
        enoughTasks &&
        completed === total;


    // ====================================
    // ALREADY COLLECTED
    // ====================================

    if (
        data.collected
    ) {

        collectCharacterBtn.disabled =
            true;


        collectCharacterBtn.classList.remove(
            "ready"
        );


        collectCharacterBtn.textContent =
            "✓ Character Collected";


        return;

    }


    // ====================================
    // NOT ENOUGH TASKS
    // ====================================

    if (
        !enoughTasks
    ) {

        collectCharacterBtn.disabled =
            true;


        collectCharacterBtn.classList.remove(
            "ready"
        );


        if (
            total === 0
        ) {

            collectCharacterBtn.textContent =
                "🔒 Add At Least 2 Tasks";

        }
        else {

            collectCharacterBtn.textContent =
                "🔒 Add One More Task";

        }


        return;

    }


    // ====================================
    // NOT ALL COMPLETED
    // ====================================

    if (
        !allCompleted
    ) {

        collectCharacterBtn.disabled =
            true;


        collectCharacterBtn.classList.remove(
            "ready"
        );


        collectCharacterBtn.textContent =
            "🔒 Complete All Tasks First";


        return;

    }


    // ====================================
    // READY
    // ====================================

    collectCharacterBtn.disabled =
        false;


    collectCharacterBtn.classList.add(
        "ready"
    );


    collectCharacterBtn.textContent =
        "🏆 Collect Character";

}


// ========================================
// ADD TASK
// ========================================

addTaskBtn.addEventListener(
    "click",
    () => {

        const taskText =
            prompt(
                "Enter your task:"
            );


        if (
            !taskText
        ) {

            return;

        }


        const cleanText =
            taskText.trim();


        if (
            !cleanText
        ) {

            return;

        }


        const data =
            getCurrentData();


        data.tasks.push({

            text:
                cleanText,

            completed:
                false

        });


        saveCurrentData(
            data
        );


        renderTasks();

        updateProgress();

        createPixelOverlay();

    }
);


// ========================================
// COLLECT CHARACTER
// ========================================

collectCharacterBtn.addEventListener(
    "click",
    () => {

        const data =
            getCurrentData();


        const total =
            data.tasks.length;


        const completed =
            data.tasks.filter(
                task =>
                    task.completed
            ).length;


        // SAFETY CHECK

        if (
            total < MINIMUM_TASKS ||
            completed !== total ||
            data.collected
        ) {

            return;

        }


        const character =
            getCharacter();


        // =================================
        // MARK COLLECTED
        // =================================

        data.collected =
            true;


        saveCurrentData(
            data
        );


        // =================================
        // DASHBOARD COLLECTION
        // =================================

        let collection =
            JSON.parse(
                localStorage.getItem(
                    "animeCollection"
                )
            ) || [];


        const alreadyExists =
            collection.some(
                item =>
                    item.day === currentDay
            );


        if (
            !alreadyExists
        ) {

            collection.push({

                day:
                    currentDay,

                name:
                    character.name,

                shortName:
                    character.shortName,

                image:
                    character.image

            });


            localStorage.setItem(
                "animeCollection",
                JSON.stringify(
                    collection
                )
            );

        }


        updateCollectButton();


        showToast(
            `🏆 ${character.name} collected!`
        );

    }
);


// ========================================
// NEXT DAY
// ========================================

nextDayBtn.addEventListener(
    "click",
    () => {

        if (
            currentDay >= TOTAL_DAYS
        ) {

            return;

        }


        currentDay++;


        localStorage.setItem(
            "currentQuestDay",
            currentDay
        );


        updateDay();

    }
);


// ========================================
// PREVIOUS DAY
// ========================================

previousDayBtn.addEventListener(
    "click",
    () => {

        if (
            currentDay <= 1
        ) {

            return;

        }


        currentDay--;


        localStorage.setItem(
            "currentQuestDay",
            currentDay
        );


        updateDay();

    }
);


// ========================================
// START
// ========================================

updateDay();