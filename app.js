// Function to create single verse
function getVerse(count) {
    if (count > 1) {
        const next = count - 1;

        return (
            `${count} bottles of beer on the wall, ${count} bottles of beer.<br>` +
            `Take one bottle down and pass it around, ${next} bottles of beer on the wall.`
        );
    } else if (count === 1) {
		// 1 bottle
        return (
            `1 bottle of beer on the wall, 1 bottle of beer.<br>` +
            `Take it down and pass it around, no more bottles of beer on the wall.`
        );
    } else {
        // 0 bottle
        return (
            `No more bottles of beer on the wall, no more bottles of beer.<br>` +
            `Go to the store and buy some more, 99 bottles of beer on the wall.`
        );
    }
}

// Function for whole song
function buildSong(startCount) {
    let html = "";

    for (let i = startCount; i >= 0; i--) {
        html += "<article class='verse'>";
        html += "<p>" + getVerse(i) + "</p>";
        html += "</article>";
    }

    return html;
}

document.addEventListener("DOMContentLoaded", function () {
    const lyricsContainer = document.getElementById("lyrics");
    lyricsContainer.innerHTML = buildSong(99);
});
