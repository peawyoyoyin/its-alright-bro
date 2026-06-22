document.getElementById('submit').addEventListener('click', ()=>{
    const input = document.getElementById('input');
    const output = document.getElementById('output');
    if (input.value.trim() === '') {
        output.textContent = 'Come again, bro?';
        return;
    }
    const messages = [
        'OK Bro',
        'Damn that\'s crazy',
        'Stay strong gng',
        'No cap, that\'s tough',
        'Fr fr, I feel you',
        'That\'s lowkey wild',
        'Sending good vibes bestie',
        'You got this king/queen',
        'That\'s valid bro',
        'Nah you\'re gonna be fine',
        'It be like that sometimes',
        'Real ones understand',
        'You\'re doing amazing sweetie'
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    input.value = '';
    output.textContent = randomMessage;
});

//# sourceMappingURL=my-parcel-app.579125c3.js.map
