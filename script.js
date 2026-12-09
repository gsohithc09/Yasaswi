
// 1. OPEN THE WELCOME PAGE AND SHOW GALLERY
function showGallery() {
    document.getElementById("welcome").hidden = true;

    document.getElementById("gallery").hidden = false;
    document.getElementById("teaser").hidden = false;

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// 2. SHOW OUR STORY
function showStory() {
    const story = document.getElementById("story");

    story.hidden = false;

    story.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// 3. SHOW THE FINAL LETTER SECTION
function showLetter() {
    const letter = document.getElementById("letter");

    letter.hidden = false;

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// 4. OPEN THE ENVELOPE AND REVEAL THE LETTER
function openLetter() {
    const envelope = document.getElementById("envelope");
    const paper = document.getElementById("letterPaper");
    const button = document.getElementById("openLetterButton");

    // Prevent opening multiple times
    if (button.disabled) {
        return;
    }

    // Animate envelope
    envelope.classList.add("opened");

    button.textContent = "Your letter is opening ❤️";
    button.disabled = true;

    // Reveal vintage letter
    setTimeout(function () {
        paper.hidden = false;

        button.textContent = "A letter written just for you ❤️";

        paper.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 800);
}
