
function checkAnswers() {

    // Correct answers

    var answers = {
        q1: "b",
        q2: "a",
        q3: "c",
        q4: "b",
        q5: "a"
    };

    var score = 0;

    var total = 5;


    // Check each answer

    for (var question in answers) {

        var selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected == null) {

            alert("Please answer all questions!");
            return;

        }

        if (selected.value == answers[question]) {

            score++;

        }

    }


    // Display result

    document.getElementById("result").innerHTML =
        "Your Score: " + score + " out of " + total;

}

// Feature 2: Welcome message

function showWelcome() {

    document.getElementById("welcomeMessage").innerHTML =
        "Welcome to my Artificial Intelligence Awareness Website!";

}


// Feature 3: Show and hide information

function showInfo() {

    var info = document.getElementById("extraInfo");

    if (info.style.display == "none") {

        info.style.display = "block";

    } else {

        info.style.display = "none";

    }

}


// Feature 4: Search AI applications

function searchApplications() {

    var search = document.getElementById("searchBox").value;

    var result = document.getElementById("searchResult");

    var topics = [
        "Education",
        "Healthcare",
        "Banking",
        "Transportation",
        "Entertainment"
    ];

    var found = false;

    for (var i = 0; i < topics.length; i++) {

        if (topics[i].toLowerCase().includes(search.toLowerCase())
            && search != "") {

            result.innerHTML = "Found: " + topics[i];

            found = true;

            break;

        }

    }

    if (!found) {

        result.innerHTML = "No matching application found.";

    }

}
