
let hasVoted = false;

function vote(candidate) {
    if (hasVoted) {
        alert("You have already voted!");
        return;
    }

    hasVoted = true;
    document.getElementById("message").innerText =
        "You selected: " + candidate;
}

