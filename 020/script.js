const participants = [
    "Alison",
    "Astro",
    "Benjamin",
    "Erica",
    "Googie",
    "Jenny",
    "John",
    "Kate",
    "Katie",
    "Lily",
    "Peter",
    "Roblyn",
    "Ron"
];

const photos = {
    Alison: "img/alison.png",
    Astro: "img/astro.png",
    Benjamin: "img/benjamin.png",
    Erica: "img/erica.png",
    Googie: "img/googie.png",
    Jenny: "img/jenny.png",
    John: "img/john.png",
    Kate: "img/kate.png",
    Katie: "img/katie.png",
    Lily: "img/lily.png",
    Peter: "img/peter.png",
    Roblyn: "img/roblyn.png",
    Ron: "img/ron.png"
};

const exchanges = {

    2019: [
        ["Alison", "Lily"],
        ["Benjamin", "Alison"],
        ["Googie", "Peter"],
        ["Jenny", "Kate"],
        ["John", "Googie"],
        ["Kate", "Ron"],
        ["Katie", "Jenny"],
        ["Lily", "Katie"],
        ["Peter", "Benjamin"],
        ["Roblyn", "John"],
        ["Ron", "Roblyn"]
    ],

    2020: [
        ["Alison", "Roblyn"],
        ["Astro", "Alison"],
        ["Benjamin", "John"],
        ["Googie", "Astro"],
        ["Jenny", "Benjamin"],
        ["John", "Katie"],
        ["Kate", "Peter"],
        ["Katie", "Lily"],
        ["Lily", "Jenny"],
        ["Peter", "Googie"],
        ["Roblyn", "Ron"],
        ["Ron", "Kate"]
    ],

    2021: [
        ["Alison", "Jenny"],
        ["Astro", "Katie"],
        ["Benjamin", "Ron"],
        ["Googie", "John"],
        ["Jenny", "Lily"],
        ["John", "Astro"],
        ["Kate", "Roblyn"],
        ["Katie", "Benjamin"],
        ["Lily", "Googie"],
        ["Peter", "Kate"],
        ["Roblyn", "Alison"],
        ["Ron", "Peter"]
    ],

    2022: [
        ["Alison", "Katie"],
        ["Astro", "Roblyn"],
        ["Benjamin", "Googie"],
        ["Googie", "Jenny"],
        ["Jenny", "John"],
        ["John", "Benjamin"],
        ["Kate", "Peter"],
        ["Katie", "Ron"],
        ["Lily", "Alison"],
        ["Peter", "Astro"],
        ["Roblyn", "Kate"],
        ["Ron", "Lily"]
    ],

    2023: [
        ["Alison", "Ron"],
        ["Astro", "Jenny"],
        ["Benjamin", "Astro"],
        ["Googie", "Lily"],
        ["Jenny", "Katie"],
        ["John", "Roblyn"],
        ["Kate", "John"],
        ["Katie", "Kate"],
        ["Lily", "Googie"],
        ["Peter", "Alison"],
        ["Roblyn", "Peter"],
        ["Ron", "Benjamin"]
    ],

    2024: [
        ["Alison", "Googie"],
        ["Astro", "Benjamin"],
        ["Benjamin", "Kate"],
        ["Googie", "Roblyn"],
        ["Jenny", "Alison"],
        ["John", "Jenny"],
        ["Kate", "Lily"],
        ["Katie", "Peter"],
        ["Lily", "John"],
        ["Peter", "Ron"],
        ["Roblyn", "Astro"],
        ["Ron", "Katie"]
    ],
    2025: [
        ["Alison", "Kate"],
        ["Astro", "Lily"],
        ["Benjamin", "Jenny"],
        ["Erica", "Astro"],
        ["Googie", "Benjamin"],
        ["Jenny", "Roblyn"],
        ["John", "Peter"],
        ["Kate", "Alison"],
        ["Katie", "John"],
        ["Lily", "Katie"],
        ["Peter", "Googie"],
        ["Roblyn", "Ron"],
        ["Ron", "Erica"]
     ],
    2026: [
        ["Alison", "Benjamin"],
        ["Astro", "Erica"],
        ["Benjamin", "Roblyn"],
        ["Erica", "Kate"],
        ["Googie", "John"],
        ["Jenny", "Peter"],
        ["John", "Ron"],
        ["Kate", "Googie"],
        ["Katie", "Lily"],
        ["Lily", "Jenny"],
        ["Peter", "Katie"],
        ["Roblyn", "Alison"],
        ["Ron", "Astro"]
    ]

};

function validateExchanges() {
    for (const [year, pairs] of Object.entries(exchanges)) {
        for (const [giver, receiver] of pairs) {
            if (!participants.includes(giver)) {
                console.error(
                    `${year}: Unknown giver "${giver}"`
                );
            }

            if (!participants.includes(receiver)) {
                console.error(
                    `${year}: Unknown receiver "${receiver}"`
                );
            }
        }
    }
}

function getY(name) {
    return -180 + (participants.indexOf(name) * 50);
}

function drawConnections() {

    const layer = document.getElementById("connectionLayer");

    Object.entries(exchanges).forEach(([year, pairs]) => {

        pairs.forEach((pair, index) => {

            const [giver, receiver] = pair;

            const line = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "line"
            );

            line.setAttribute(
                "class",
                `connections y${year}`
            );

            line.setAttribute(
                "id",
                `${year}${String.fromCharCode(97 + index)}`
            );

            line.setAttribute("stroke-width", "2");
            line.setAttribute("pathLength", "100");

            line.setAttribute("x1", "160");
            line.setAttribute("x2", "639");

            line.setAttribute(
                "y1",
                getY(giver)
            );

            line.setAttribute(
                "y2",
                getY(receiver)
            );

            layer.appendChild(line);

        });

    });

}

function clearRecipientPhotos() {
    $(".recipient")
        .css("background-image", "none")
        .html("?");
}

function updateRecipientPhotos(year) {
    clearRecipientPhotos();

    const yearData = exchanges[year];

    if (!yearData) {
        console.warn(`No exchange data found for ${year}`);
        return;
    }

    yearData.forEach(([giver, receiver]) => {
        const circle = document.querySelector(
            `.recipient[data-person="${receiver}"]`
        );

        if (!circle) {
            console.warn(`No recipient circle found for receiver: ${receiver}`);
            return;
        }

        if (!photos[giver]) {
            console.warn(`No photo found for giver: ${giver}`);
            return;
        }

        circle.style.backgroundImage = `url("${photos[giver]}")`;
        circle.textContent = "";
    });
}

function updateParticipationOpacity(year) {
    const yearData = exchanges[year];

    if (!yearData) {
        console.warn(`No exchange data found for ${year}`);
        return;
    }

    /*
     * Create a set containing everyone who appears as either
     * a giver or a receiver during the selected year.
     */
    const activeParticipants = new Set();

    yearData.forEach(([giver, receiver]) => {
        activeParticipants.add(giver);
        activeParticipants.add(receiver);
    });

    participants.forEach((person, index) => {
        const participantNumber = index + 1;
        const isActive = activeParticipants.has(person);

        /*
         * The boxes still use numbered IDs:
         * boxG1, boxG2, etc.
         * boxR1, boxR2, etc.
         */
        const giverBox = document.getElementById(
            `boxG${participantNumber}`
        );

        const receiverBox = document.getElementById(
            `boxR${participantNumber}`
        );

        /*
         * The circles now use data-person attributes.
         */
        const photoCircle = document.querySelector(
            `.recipient[data-person="${person}"]`
        );

        giverBox?.classList.toggle(
            "inactive-participant",
            !isActive
        );

        receiverBox?.classList.toggle(
            "inactive-participant",
            !isActive
        );

        photoCircle?.classList.toggle(
            "inactive-participant",
            !isActive
        );
    });
}

function resetParticipationOpacity() {
    document
        .querySelectorAll(
            ".boxLeft, .boxRight, .recipient"
        )
        .forEach(element => {
            element.classList.remove(
                "inactive-participant"
            );
        });
}

/*
 * YEAR CHECKBOX HANDLER
 *
 * Displays every exchange for a selected year.
 */
$(".myYears").change(function () {
    const year = String(this.id);
    const yearLines = $(`.y${year}`);

    if (this.checked) {
        yearLines.addClass("draw");

        updateParticipationOpacity(year);

        /*
         * Wait until the first line finishes drawing before adding
         * the giver photos beside the receivers.
         */
        yearLines
            .first()
            .off(
                "animationend.recipientPhotos " +
                "webkitAnimationEnd.recipientPhotos"
            )
            .one(
                "animationend.recipientPhotos " +
                "webkitAnimationEnd.recipientPhotos",
                function () {
                    updateRecipientPhotos(year);
                }
            );
    } else {
        yearLines.removeClass("draw");
        clearRecipientPhotos();
        resetParticipationOpacity();
    }
});


/*
 * NAME-BASED ELEMENT LOOKUPS
 */

function getGiverBox(person) {
    return document.querySelector(
        `.boxLeft[data-person="${person}"]`
    );
}

function getReceiverBox(person) {
    return document.querySelector(
        `.boxRight[data-person="${person}"]`
    );
}

function getRecipientCircle(person) {
    return document.querySelector(
        `.recipient[data-person="${person}"]`
    );
}


/*
 * RETURN EVERY EXCHANGE FOR ONE GIVER
 */

function getGiverHistory(giver) {
    const history = [];

    for (const [year, pairs] of Object.entries(exchanges)) {
        for (const [pairGiver, receiver] of pairs) {
            if (pairGiver === giver) {
                history.push({
                    year: year,
                    giver: giver,
                    receiver: receiver
                });
            }
        }
    }

    return history;
}


/*
 * DISPLAY ONLY THE SELECTED GIVER'S LINES
 */

function showGiverLines(giver) {
    const allLines = document.querySelectorAll(".connections");

    for (const line of allLines) {
        line.classList.remove("draw");
    }

    for (const [year, pairs] of Object.entries(exchanges)) {
        for (
            let pairIndex = 0;
            pairIndex < pairs.length;
            pairIndex++
        ) {
            const pair = pairs[pairIndex];
            const pairGiver = pair[0];

            if (pairGiver === giver) {
                const letter = String.fromCharCode(
                    97 + pairIndex
                );

                const lineId = `${year}${letter}`;
                const line = document.getElementById(lineId);

                if (line) {
                    line.classList.add("draw");
                } else {
                    console.warn(
                        `No line found with ID: ${lineId}`
                    );
                }
            }
        }
    }
}


/*
 * HIDE ALL EXCHANGE LINES
 */

function resetGiverLines() {
    document
        .querySelectorAll(".connections")
        .forEach(line => {
            line.classList.remove("draw");
        });
}


/*
 * DISPLAY ONE GIVER'S COMPLETE HISTORY
 */

function showGiverHistory(giver) {
    const history = getGiverHistory(giver);

    resetGiverHistoryDisplay();
    resetParticipationOpacity();
    clearRecipientPhotos();
    showGiverLines(giver);

    document
        .getElementById("chart")
        ?.classList.add("giver-history-mode");

    /*
     * Initially dim every giver and receiver box.
     */
    document
        .querySelectorAll(".boxLeft, .boxRight")
        .forEach(box => {
            box.classList.add("history-muted");
        });

    /*
     * Keep the selected giver fully visible.
     */
    const giverBox = getGiverBox(giver);

    if (giverBox) {
        giverBox.classList.remove("history-muted");
        giverBox.classList.add(
            "history-selected-giver"
        );
    }

    /*
     * Keep the selected giver's historical receivers
     * fully visible.
     */
    history.forEach(({ receiver }) => {
        const receiverBox =
            getReceiverBox(receiver);

        if (receiverBox) {
            receiverBox.classList.remove(
                "history-muted"
            );

            receiverBox.classList.add(
                "history-recipient"
            );
        }
    });

    showGiverYearLabels(history);
}


/*
 * PUT EACH YEAR BESIDE THE CORRECT RECEIVER
 */

function showGiverYearLabels(history) {
    document
        .querySelectorAll(".recipient")
        .forEach(circle => {
            circle.style.backgroundImage = "none";
            circle.textContent = "?";
            circle.classList.remove(
                "giver-history-year"
            );
        });

    /*
     * Group years by receiver. This allows multiple
     * years to appear together if a giver had the
     * same receiver more than once.
     */
    const yearsByReceiver = new Map();

    history.forEach(({ year, receiver }) => {
        if (!yearsByReceiver.has(receiver)) {
            yearsByReceiver.set(receiver, []);
        }

        yearsByReceiver
            .get(receiver)
            .push(year);
    });

    yearsByReceiver.forEach(
        (years, receiver) => {
            const circle =
                getRecipientCircle(receiver);

            if (!circle) {
                console.warn(
                    `No circle found for receiver: ${receiver}`
                );

                return;
            }

            circle.style.backgroundImage = "none";
            circle.textContent = years.join(", ");

            circle.classList.add(
                "giver-history-year"
            );
        }
    );
}


/*
 * RESET GIVER-HISTORY BOX AND CIRCLE STYLING
 */

function resetGiverHistoryDisplay() {
    document
        .getElementById("chart")
        ?.classList.remove("giver-history-mode");

    document
        .querySelectorAll(".boxLeft, .boxRight")
        .forEach(box => {
            box.classList.remove(
                "history-muted",
                "history-selected-giver",
                "history-recipient"
            );
        });

    document
        .querySelectorAll(".recipient")
        .forEach(circle => {
            circle.classList.remove(
                "giver-history-year"
            );

            circle.style.backgroundImage = "none";
            circle.textContent = "?";
        });
}


/*
 * INDIVIDUAL GIVER CHECKBOX HANDLER
 */

$(".names").change(function () {
    const giverBox = this.closest(".boxLeft");

    const giver =
        this.dataset.person ||
        giverBox?.dataset.person;

    if (!giver) {
        console.warn(
            "Could not determine the giver " +
            "for this checkbox."
        );

        return;
    }

    if (this.checked) {
        /*
         * Only allow one giver-history view at a time.
         */
        $(".names")
            .not(this)
            .prop("checked", false);

        /*
         * Clear year selections because year and giver
         * views use the same lines, circles and opacity.
         */
        $(".myYears").prop("checked", false);

        showGiverHistory(giver);
    } else {
        resetGiverLines();
        resetGiverHistoryDisplay();
        resetParticipationOpacity();
        clearRecipientPhotos();
    }
});

/*
 * PAGE INITIALIZATION
 */

$(document).ready(function () {
    validateExchanges();
    drawConnections();
});