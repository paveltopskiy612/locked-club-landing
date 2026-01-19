const words = [' street art.', ' hiphop.', ' techno.', ' anime art.', ' photography.', ' digital art.', ' fashion.', ' jazz.', ' crafts.'];
let currentIndex = 0;
const wordEl = document.getElementById('word');
const textEl = document.getElementById('text');  // the whole .line container

function type(word) {
    let i = 0;
    wordEl.textContent = '';
    const interval = setInterval(() => {
        if (i < word.length) {
            wordEl.textContent += word.charAt(i);
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => backspace(word), 2300);
        }
    }, 75);
}

function backspace(word) {
    let i = word.length;
    const interval = setInterval(() => {
    if (i > 0) {
        wordEl.textContent = word.substring(0, i - 1);
        i--;
    } else {
        clearInterval(interval);
        currentIndex = (currentIndex + 1) % words.length;
        setTimeout(() => type(words[currentIndex]), 200);
    }
    }, 50); // backspace faster
}

// Start
type(words[0]);

// Simple language detect (expand later with your translations)
if (navigator.language.startsWith('fr')) {
    // Placeholder: French version when you provide
    // document.getElementById('text').innerHTML = 'Explorez [word]. Créé dans votre ville.';
}