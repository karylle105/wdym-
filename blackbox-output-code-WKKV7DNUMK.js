let currentScreen = 1;
const screens = {
    1: {
        text: "wow, you opened it?",
        buttons: ["back", "next"],
        actions: [() => {}, () => nextScreen(2)]
    },
    2: {
        text: "are you really gonna continue?<br>okay… go on then.",
        buttons: ["back", "next"],
        actions: [() => prevScreen(1), () => nextScreen(3)]
    },
    3: {
        text: "",
        special: "music",
        buttons: ["next"],
        actions: [() => { document.getElementById('music-player').classList.add('active'); nextScreen(4); }]
    },
    4: {
        text: "btw, my note —<br>“feelings” by lauv<br>is actually for you.",
        smallText: "hehe.",
        buttons: ["continue"],
        actions: [() => nextScreen(5)]
    },
    5: {
        text: "i think… it’s mutual.",
        buttons: ["continue"],
        actions: [() => nextScreen(6)]
    },
    6: {
        text: "MF",
        smallText: "mutual feelings.",
        buttons: ["continue"],
        actions: [() => nextScreen(8)]
    },
    8: {
        text: "want to know what “sssgio” means?",
        buttons: ["back", "continue"],
        actions: [() => prevScreen(6), () => nextScreen(9)]
    },
    9: {
        text: "you really wanna know?",
        buttons: ["continue"],
        actions: [() => nextScreen(10)]
    },
    10: {
        text: "wag na kaya?<br>medyo nakakahiya e.",
        buttons: ["back", "next"],
        actions: [() => prevScreen(9), () => nextScreen(11)]
    },
    11: {
        text: "let’s play a game then ;)",
        buttons: ["AGREE'S", "DISAGREE'S"],
        actions: [() => nextScreen(12), () => nextScreen(99)]
    },
    12: {
        text: "pick one.",
        special: "puzzle",
        buttons: ["back", "next"],
        actions: [() => prevScreen(11), () => {}]
    },
    13: {
        text: "sssgio",
        special: "reveal",
        buttons: ["next"],
        actions: [() => nextScreen(14)]
    },
    14: {
        text: "idk kung nakuha mo tamang sagot, since nakaauto correct kase lagi kang tama, diba?",
        buttons: ["back", "next"],
        actions: [() => prevScreen(13), () => nextScreen(16)]
    },
    16: {
        text: "i’ll give you space after this.<br>nahiya na tlga ako.",
        smallText: "just wanted you to know.",
        buttons: ["back", "end"],
        actions: [() => prevScreen(14), () => { currentScreen = 1; loadScreen(1); }] // Restart from beginning
    },
    99: {
        text: "Game Over.<br>Maybe next time? 😊",
        buttons: ["back"],
        actions: [() => nextScreen(11)]
    }
};

function loadScreen(screenNum) {
    const screen = screens[screenNum];
    const content = document.getElementById('content');
    content.innerHTML = '';

    if (screen.special === 'music') {
        document.getElementById('music-player').classList.remove('hidden');
        const iframe = document.getElementById('youtube-iframe');
        iframe.src = 'https://www.youtube.com/embed/BlXZloHA8U4?autoplay=1&si=U49hkFDRbLRZtY_w';
        content.innerHTML = `
            <div class="small-text">tap this the music first.</div>
            <div class="buttons"><button class="btn" onclick="screens[3].actions[0]()">next</button></div>
        `;
    } else if (screen.special === 'puzzle') {
        content.innerHTML = `
            <div class="text">${screen.text}</div>
            <div class="puzzle-btns">
                <button class="puzzle-btn" onclick="selectPuzzle('numbers')">numbers</button>
                <button class="puzzle-btn" onclick="selectPuzzle('roman')">roman numerals</button>
                <button class="puzzle-btn" onclick="selectPuzzle('blanks')">fill in the blanks</button>
            </div>
            <div class="buttons">
                <button class="btn" onclick="screens[12].actions[0]()">${screen.buttons[0]}</button>
            </div>
        `;
    } else if (screen.special === 'reveal') {
        content.innerHTML = `
            <div class="text">${screen.text}</div>
            <div class="small-text fade-in">she smell so good, i’m obsessed.</div>
            <div class="small-text fade-in" style="animation-delay: 2s;">oa sa obsessed no?</div>
            <div class="buttons"><button class="btn" onclick="screens[13].actions[0]()">${screen.buttons[0]}</button></div>
        `;
    } else {
        content.innerHTML = `
            <div class="text">${screen.text}</div>
            ${screen.smallText ? `<div class="small-text">${screen.smallText}</div>` : ''}
            <div class="buttons">
                ${screen.buttons.map((btn, i) => `<button class="btn" onclick="screens[${screenNum}].actions[${i}]()">${btn}</button>`).join('')}
            </div>
        `;
    }
}

function nextScreen(num) {
    currentScreen = num;
    loadScreen(num);
}

function prevScreen(num) {
    currentScreen = num;
    loadScreen(num);
}

function selectPuzzle(choice) {
    if (choice === 'roman') {
        document.getElementById('content').innerHTML = `
            <div class="text">Decode this Roman numeral string:<br>XIX-VIII-V, XIX-XIII-V-XII-XII, XIX-XV, VII-XV-XV-IV<br>IX-XIII, XV-II-XIX-V-XIX-XIX-V-IV</div>
            <div class="puzzle-input">
                <input type="text" id="puzzle-answer" placeholder="Enter decoded text">
                <button class="btn" onclick="checkPuzzle('roman')">Submit</button>
            </div>
            <div class="buttons"><button class="btn" onclick="loadScreen(12)">back</button></div>
        `;
    } else if (choice === 'numbers') {
        document.getElementById('content').innerHTML = `
            <div class="text">Decode this number string:<br>19-8-5, 19-13-5-12-12, 19-15 7-15-15-4, 9-13, 15-2-19-19-5-19-19-5-4</div>
            <div class="puzzle-input">
                <input type="text" id="puzzle-answer" placeholder="Enter decoded text">
                <button class="btn" onclick="checkPuzzle('numbers')">Submit</button>
            </div>
            <div class="buttons"><button class="btn" onclick="loadScreen(12)">back</button></div>
        `;
    } else {
        document.getElementById('content').innerHTML = `
            <div class="text">eme, madali lng to e</div>
            <div class="buttons"><button class="btn" onclick="loadScreen(12)">back</button></div>
        `;
    }
}

function checkPuzzle(type) {
    alert('Your answer is correct!'); // Always correct
    nextScreen(13);
}

window.onload = () => loadScreen(1);