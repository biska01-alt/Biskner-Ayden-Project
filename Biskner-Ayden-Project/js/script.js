const setsInput = document.getElementById("sets");
const repsInput = document.getElementById("reps");
const focusSelect = document.getElementById("focus");
const calculateButton = document.getElementById("calculate");
const results = document.getElementById("results");

function isValidCount(value, input) {
    const number = Number(value);
    return value.trim() !== "" &&
        Number.isFinite(number) &&
        Number.isInteger(number) &&
        number >= Number(input.min) &&
        number <= Number(input.max);
}

function createSetRow(setNumber, reps, cumulativeReps) {
    const listItem = document.createElement("li");
    listItem.textContent = `Set ${setNumber}: ${reps} reps (${cumulativeReps} total so far)`;
    return listItem;
}

function showMessage(message, isError) {
    const paragraph = document.createElement("p");
    paragraph.classList.add("results-message");
    paragraph.classList.add(isError ? "error-message" : "success-message");
    paragraph.textContent = message;
    results.append(paragraph);
}

function markInvalid(input, isInvalid) {
    input.classList.toggle("is-invalid", isInvalid);
    input.setAttribute("aria-invalid", String(isInvalid));
}

function calculateWorkout() {
    const rawSets = setsInput.value;
    const rawReps = repsInput.value;
    const sets = Number(rawSets);
    const reps = Number(rawReps);
    const focus = focusSelect.value;

    results.replaceChildren();
    const resultsHeading = document.createElement("h2");
    resultsHeading.id = "results-heading";
    resultsHeading.textContent = "Your Packers game-day plan";
    results.append(resultsHeading);

    const setsAreValid = isValidCount(rawSets, setsInput);
    const repsAreValid = isValidCount(rawReps, repsInput);
    markInvalid(setsInput, !setsAreValid);
    markInvalid(repsInput, !repsAreValid);

    if (!setsAreValid || !repsAreValid) {
        showMessage("Enter whole numbers within the ranges shown to build your game-day plan.", true);
        return;
    } else {
        const setList = document.createElement("ul");
        let totalReps = 0;

        for (let setNumber = 1; setNumber <= sets; setNumber += 1) {
            totalReps += reps;
            setList.append(createSetRow(setNumber, reps, totalReps));
        }

        results.append(setList);
        showMessage(`Pregame total: ${sets} sets × ${reps} reps = ${totalReps} reps. Go Pack Go!`, false);

        if (focus === "strength") {
            showMessage("Strong start: rest between sets and keep each movement controlled before kickoff.", false);
        } else {
            showMessage("Steady fan warm-up: keep a comfortable pace and focus on consistent form.", false);
        }
    }
}

calculateButton.addEventListener("click", calculateWorkout);
