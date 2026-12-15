
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Class Election System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Class Representative Election</h1>
        <p>Choose your class representative</p>
    </header>

    <main>
        <section class="welcome">
            <h2>Welcome Students</h2>
            <p>Your vote matters! Select your preferred candidate.</p>
        </section>

        <section class="candidates">
            <h2>Available Candidates</h2>

            <div class="candidate">
                <img src="https://placehold.co/100x100" alt="Candidate 1">
                <h3>Abebe Kebede</h3>
                <p>Candidate Number: 01</p>
                <button onclick="vote('Abebe Kebede')">Vote</button>
            </div>

            <div class="candidate">
                <img src="https://placehold.co/100x100" alt="Candidate 2">
                <h3>Almaz Bekele</h3>
                <p>Candidate Number: 02</p>
                <button onclick="vote('Almaz Bekele')">Vote</button>
            </div>

            <div class="candidate">
                <img src="https://placehold.co/100x100" alt="Candidate 3">
                <h3>Dawit Tadesse</h3>
                <p>Candidate Number: 03</p>
                <button onclick="vote('Dawit Tadesse')">Vote</button>
            </div>
        </section>

        <section class="result">
            <h2>Election Result</h2>
            <p id="message">No vote submitted yet.</p>
        </section>
    </main>

    <footer>
        <p>Class Election System &copy; 2026</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
