

let hasVoted = false;

function submitVote() {

    let selected = document.querySelector(
        'input[name="candidate"]:checked'
    );

    if (hasVoted) {
        alert("You have already voted!");
        return;
    }

    if (!selected) {
        alert("Please select a candidate!");
        return;
    }

    hasVoted = true;

    document.getElementById("message").innerText =
        "Your vote was submitted successfully!";

    alert("Thank you for voting!");
}
