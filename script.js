// Character Data
let character = {
    name: "Adventurer",
    class: "warrior",
    skinTone: "#f4c7ab",
    hairColor: "#2c1810",
    trait: "brave",
    inventory: [],
    endingsUnlocked: []
};

// Audio Settings
let audioSettings = {
    musicEnabled: true,
    sfxEnabled: true
};

// Story Endings Database
const allEndings = [
    { id: "goodEnding", name: "A Wish Fulfilled", icon: "⭐", description: "Claimed the artifact with wisdom" },
    { id: "bestEnding", name: "Ultimate Truth", icon: "👑", description: "Discovered enlightenment within" },
    { id: "humbleEnding", name: "The Humble Victor", icon: "🙏", description: "Found peace through humility" },
    { id: "neutralEnding", name: "The Eager Student", icon: "📚", description: "Learned the value of patience" },
    { id: "trailContinue", name: "The Lonely Path", icon: "🚶", description: "Pride led you astray" },
    { id: "powerPath", name: "The False Path", icon: "⚡", description: "Power without purpose" },
    { id: "darkEnding", name: "Lost in Darkness", icon: "🌑", description: "Consumed by shadows" },
    { id: "heroicEnding", name: "The Hero's Journey", icon: "🦸", description: "Became a true hero" }
];

// Dialogue Data
const dialogues = {
    owl: {
        speaker: "Ancient Owl",
        text: "Many have passed this way, young one. The artifact you seek is real, but remember - true magic comes from the heart, not from objects of power."
    },
    spirit: {
        speaker: "Water Spirit",
        text: "Well answered, traveler! Your wisdom is clear. The path ahead is dangerous, but you have proven yourself worthy of passage."
    },
    guardian: {
        speaker: "Forest Guardian",
        text: "Welcome, {name} the {class}. I have watched your journey. Your {trait} nature has guided you well. Choose wisely in what lies ahead."
    },
    darkVoice: {
        speaker: "Dark Voice",
        text: "Only the pure of heart may enter. State your true intention, {name}, and know that lies will seal this door forever."
    },
    finalMessage: {
        speaker: "The Artifact",
        text: "You have journeyed far, {name}. Your choices have shaped your destiny. Remember, the greatest magic was inside you all along."
    }
};

// Story Data Structure with new endings, dialogues, and scene data
const storyData = {
    start: {
        title: "The Mysterious Forest",
        text: "You stand at the edge of an ancient forest, where twisted trees reach toward a darkening sky. Legend speaks of a magical artifact hidden deep within, capable of granting one wish. Three paths lie before you: a well-worn trail to the left, a narrow stream path in the middle, and a dark, overgrown path to the right.",
        choices: [
            { text: "Take the well-worn trail", next: "trail" },
            { text: "Follow the stream", next: "stream" },
            { text: "Brave the dark path", next: "darkPath" }
        ],
        isEnding: false,
        music: "forest",
        scene: "forest",
        animation: "fade"
    },
    trail: {
        title: "The Well-Worn Trail",
        text: "The trail winds through beautiful meadows filled with glowing flowers. As you walk, you encounter a wise old owl perched on a branch. The owl's eyes gleam with ancient knowledge as it watches you approach.",
        choices: [
            { text: "Ask the owl for guidance", next: "owlHelp", dialogue: "owl" },
            { text: "Continue without help", next: "trailContinue" },
            { text: "Turn back and try another path", next: "start" }
        ],
        isEnding: false,
        music: "peaceful",
        scene: "forest",
        animation: "fade"
    },
    stream: {
        title: "The Crystal Stream",
        text: "You follow the babbling stream deeper into the forest. The water sparkles with an ethereal light, and you notice strange symbols carved into the rocks along the shore. Suddenly, a water spirit emerges from the stream, its form shimmering like liquid crystal.",
        choices: [
            { text: "Accept the riddle challenge", next: "riddle", dialogue: "spirit" },
            { text: "Politely decline and go around", next: "streamBypass" },
            { text: "Return to the forest entrance", next: "start" }
        ],
        isEnding: false,
        music: "mystical",
        scene: "stream",
        animation: "dramatic"
    },
    darkPath: {
        title: "Into the Darkness",
        text: "The overgrown path is thick with thorns and shadows. As you push forward, you hear whispers in the darkness. Your courage is tested with every step. Suddenly, you stumble upon an ancient stone door covered in glowing runes.",
        choices: [
            { text: "Speak honestly about your wish", next: "honestWish", dialogue: "darkVoice" },
            { text: "Claim you seek power", next: "powerPath" },
            { text: "Remain silent and observe", next: "silentObserver" }
        ],
        isEnding: false,
        music: "tension",
        scene: "dark",
        animation: "shake"
    },
    owlHelp: {
        title: "Wisdom of the Owl",
        text: "The owl's eyes glow with ancient knowledge. It reveals a hidden path through a grove of silver trees. At the end, you find a pedestal with a simple wooden box. The air around it hums with magic.",
        choices: [
            { text: "Open the box carefully", next: "goodEnding", item: "Ancient Wisdom" },
            { text: "Examine the box first", next: "goodEnding", item: "Ancient Wisdom" }
        ],
        isEnding: false,
        music: "triumph",
        scene: "forest",
        animation: "pulse"
    },
    trailContinue: {
        title: "The Lonely Path",
        text: "You press on without the owl's guidance. The path becomes increasingly difficult, and you find yourself going in circles. Hours pass, and exhaustion sets in. You realize that pride has led you astray. Sometimes, accepting help is the bravest choice of all.",
        choices: [
            { text: "Start your journey again", next: "start" }
        ],
        isEnding: true,
        endingId: "trailContinue",
        music: "sad",
        scene: "dark",
        animation: "fade"
    },
    riddle: {
        title: "The Water Spirit's Challenge",
        text: "The spirit smiles warmly. Your wisdom has earned you passage. The artifact lies just beyond, in the Cavern of Reflections. As you prepare to enter, the spirit grants you a blessing.",
        choices: [
            { text: "Enter the cavern", next: "cavern", item: "Spirit's Blessing" },
            { text: "Thank the spirit and proceed carefully", next: "cavern", item: "Spirit's Blessing" }
        ],
        isEnding: false,
        music: "mystical",
        scene: "stream",
        animation: "pulse"
    },
    streamBypass: {
        title: "The Long Way Around",
        text: "You attempt to go around the stream, but the forest grows dense and impassable. Hours of wandering lead you back to where you started. The water spirit's laughter echoes through the trees.",
        choices: [
            { text: "Return to the beginning", next: "start" },
            { text: "Face the riddle challenge", next: "riddle" }
        ],
        isEnding: false,
        music: "forest",
        scene: "stream",
        animation: "shake"
    },
    honestWish: {
        title: "The Honest Heart",
        text: "You speak truthfully about your desire to help others. The runes glow brighter, and the door slowly opens. Inside, a chamber filled with golden light awaits. On a pedestal rests a simple amulet, pulsing with warmth.",
        choices: [
            { text: "Take the amulet", next: "goodEnding", item: "Pure Amulet", dialogue: "finalMessage" }
        ],
        isEnding: false,
        music: "victory",
        scene: "cavern",
        animation: "dramatic"
    },
    powerPath: {
        title: "The False Path",
        text: "As you speak of power, the runes turn dark red. The door remains sealed. A booming voice declares your unworthiness. The ground trembles, and you're forced back to the forest entrance. Power without purpose is meaningless.",
        choices: [
            { text: "Reflect and start again", next: "start" }
        ],
        isEnding: true,
        endingId: "powerPath",
        music: "dramatic",
        scene: "dark",
        animation: "shake"
    },
    silentObserver: {
        title: "The Silent Watcher",
        text: "Your silence speaks volumes. The runes shift colors peacefully. The door opens partially, revealing a glimpse of the chamber beyond. You've earned a chance, but the final test awaits.",
        choices: [
            { text: "Enter humbly", next: "humbleEnding", item: "Silent Wisdom" },
            { text: "Rush forward eagerly", next: "neutralEnding" }
        ],
        isEnding: false,
        music: "mystical",
        scene: "cavern",
        animation: "pulse"
    },
    cavern: {
        title: "The Cavern of Reflections",
        text: "Inside the cavern, mirrors line every wall, each showing a different version of yourself. In the center stands a pedestal with a glowing orb. As you approach, the mirrors show you moments from your journey - every choice, every kindness, every moment of courage.",
        choices: [
            { text: "Take the orb with gratitude", next: "goodEnding", item: "Reflection Orb" },
            { text: "Leave the orb and take the wisdom", next: "bestEnding", dialogue: "finalMessage" }
        ],
        isEnding: false,
        music: "revelation",
        scene: "cavern",
        animation: "dramatic"
    },
    goodEnding: {
        title: "A Wish Fulfilled",
        text: "As you claim the artifact, warmth spreads through your body. The magic is real, but gentle. You understand now that the journey itself has changed you more than any wish could. You emerge from the forest wiser, kinder, and ready to use your newfound power to help others. The forest seems to smile as you leave, its magic forever a part of you. Congratulations, brave adventurer!",
        choices: [
            { text: "Begin a new adventure", next: "start" }
        ],
        isEnding: true,
        endingId: "goodEnding",
        music: "victory",
        scene: "ending",
        animation: "flash"
    },
    bestEnding: {
        title: "The Ultimate Truth",
        text: "You step back from the orb, understanding that true magic comes from within. The cavern erupts in brilliant light, and the mirrors show the greatest version of yourself - not because of magic, but because of wisdom. The forest itself bows to you. You've discovered the greatest secret: the real treasure was always inside you. You leave the forest transformed, carrying no artifact but bearing something far more valuable - enlightenment. This is the truest ending!",
        choices: [
            { text: "Share your wisdom with a new journey", next: "start" }
        ],
        isEnding: true,
        endingId: "bestEnding",
        music: "epic",
        scene: "ending",
        animation: "dramatic"
    },
    humbleEnding: {
        title: "The Humble Victor",
        text: "You enter with humility, head bowed in respect. The chamber rewards your modesty with a gentle blessing. While you don't find a powerful artifact, you gain something better: inner peace and clarity. You understand that humility itself is a gift. You leave the forest content, knowing that sometimes the journey matters more than the destination.",
        choices: [
            { text: "Start a new adventure", next: "start" }
        ],
        isEnding: true,
        endingId: "humbleEnding",
        music: "peaceful",
        scene: "ending",
        animation: "pulse"
    },
    neutralEnding: {
        title: "The Eager Student",
        text: "Your eagerness is both your strength and weakness. You find a small trinket in the chamber - not the legendary artifact, but a token of participation. It's a reminder that sometimes we must temper enthusiasm with patience. You leave the forest with a valuable lesson: balance is key to success.",
        choices: [
            { text: "Try again with newfound wisdom", next: "start" }
        ],
        isEnding: true,
        endingId: "neutralEnding",
        music: "hopeful",
        scene: "ending",
        animation: "fade"
    },
    darkEnding: {
        title: "Lost in Darkness",
        text: "The shadows consume you as you venture too deep without light or guidance. The forest claims another lost soul. Perhaps in another timeline, you made wiser choices...",
        choices: [
            { text: "Try again", next: "start" }
        ],
        isEnding: true,
        endingId: "darkEnding",
        music: "dramatic",
        scene: "dark",
        animation: "shake"
    },
    heroicEnding: {
        title: "The Hero's Journey",
        text: "Through bravery, wisdom, and compassion, you've become a true hero. The forest recognizes your noble spirit and grants you the title of Guardian. You will protect these woods and guide future travelers. Your legend will live on forever!",
        choices: [
            { text: "Begin anew", next: "start" }
        ],
        isEnding: true,
        endingId: "heroicEnding",
        music: "epic",
        scene: "ending",
        animation: "dramatic"
    }
};

// Game State
let currentStory = 'start';
let storyHistory = ['start'];
let decisionCount = 0;

// DOM Elements
const storyTitle = document.getElementById('story-title');
const storyText = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');
const restartBtn = document.getElementById('restart-btn');
const backBtn = document.getElementById('back-btn');
const decisionCountSpan = document.getElementById('decision-count');
const progressFill = document.getElementById('progress-fill');
const characterModal = document.getElementById('character-modal');
const startAdventureBtn = document.getElementById('start-adventure');
const customizeBtn = document.getElementById('customize-btn');
const saveGameBtn = document.getElementById('save-game');
const loadGameBtn = document.getElementById('load-game');
const notification = document.getElementById('notification');
const itemsCountSpan = document.getElementById('items-count');
const viewEndingsBtn = document.getElementById('view-endings');
const endingsDisplay = document.getElementById('endings-display');
const endingsList = document.getElementById('endings-list');
const endingsCountSpan = document.getElementById('endings-count');
const musicToggle = document.getElementById('music-toggle');
const sfxToggle = document.getElementById('sfx-toggle');
const bgMusic = document.getElementById('background-music');
const dialogueBox = document.getElementById('dialogue-box');
const dialogueSpeaker = document.querySelector('.dialogue-speaker');
const dialogueText = document.querySelector('.dialogue-text');
const dialogueContinue = document.querySelector('.dialogue-continue');
const sceneIllustration = document.getElementById('scene-illustration');
const typingCursor = document.getElementById('typing-cursor');

// Character customization elements
const characterNameInput = document.getElementById('character-name');
const characterClassSelect = document.getElementById('character-class');
const characterTraitSelect = document.getElementById('character-trait');
const colorButtons = document.querySelectorAll('.color-btn[data-color]');
const hairButtons = document.querySelectorAll('.color-btn[data-hair]');
const avatar = document.getElementById('character-avatar');
const miniAvatar = document.getElementById('mini-avatar');

// Character Customization Functions
function setupCharacterCustomization() {
    // Skin tone selection
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            colorButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            character.skinTone = btn.dataset.color;
            updateAvatarPreview();
            playSound('click');
        });
    });

    // Hair color selection
    hairButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            hairButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            character.hairColor = btn.dataset.hair;
            updateAvatarPreview();
            playSound('click');
        });
    });

    // Select first options by default
    if (colorButtons.length > 0) colorButtons[0].classList.add('selected');
    if (hairButtons.length > 0) hairButtons[0].classList.add('selected');

    // Update character on input change
    characterNameInput.addEventListener('input', (e) => {
        character.name = e.target.value || "Adventurer";
    });

    characterClassSelect.addEventListener('change', (e) => {
        character.class = e.target.value;
        playSound('select');
    });

    characterTraitSelect.addEventListener('change', (e) => {
        character.trait = e.target.value;
        playSound('select');
    });
}

// Audio Functions
function playSound(soundType) {
    if (!audioSettings.sfxEnabled) return;
    
    // Create audio context for sound effects
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Different sounds for different actions
    switch(soundType) {
        case 'click':
            oscillator.frequency.value = 800;
            gainNode.gain.value = 0.1;
            oscillator.type = 'sine';
            break;
        case 'select':
            oscillator.frequency.value = 1000;
            gainNode.gain.value = 0.15;
            oscillator.type = 'square';
            break;
        case 'success':
            oscillator.frequency.value = 1200;
            gainNode.gain.value = 0.2;
            oscillator.type = 'sine';
            break;
        case 'error':
            oscillator.frequency.value = 200;
            gainNode.gain.value = 0.2;
            oscillator.type = 'sawtooth';
            break;
        case 'achievement':
            oscillator.frequency.value = 1500;
            gainNode.gain.value = 0.25;
            oscillator.type = 'sine';
            break;
    }
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

function toggleMusic() {
    audioSettings.musicEnabled = !audioSettings.musicEnabled;
    musicToggle.classList.toggle('muted');
    
    if (audioSettings.musicEnabled) {
        bgMusic.play().catch(e => console.log('Music play failed:', e));
        musicToggle.textContent = '🎵';
    } else {
        bgMusic.pause();
        musicToggle.textContent = '🔇';
    }
    playSound('click');
}

function toggleSFX() {
    audioSettings.sfxEnabled = !audioSettings.sfxEnabled;
    sfxToggle.classList.toggle('muted');
    sfxToggle.textContent = audioSettings.sfxEnabled ? '🔊' : '🔇';
    playSound('click');
}

// Typing Effect Function
let typingInterval;
function typeText(element, text, speed = 30) {
    return new Promise((resolve) => {
        element.textContent = '';
        typingCursor.classList.add('active');
        let index = 0;
        
        clearInterval(typingInterval);
        typingInterval = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                
                // Play typing sound effect occasionally
                if (index % 3 === 0 && audioSettings.sfxEnabled) {
                    playSound('click');
                }
            } else {
                clearInterval(typingInterval);
                typingCursor.classList.remove('active');
                resolve();
            }
        }, speed);
    });
}

// Scene Animation Function
function setSceneIllustration(sceneType, animationType) {
    // Remove all scene classes
    sceneIllustration.className = 'scene-illustration';
    
    // Add new scene class
    if (sceneType) {
        sceneIllustration.classList.add(`scene-${sceneType}`);
    }
    
    // Add animation class
    if (animationType) {
        sceneIllustration.classList.add(`${animationType}-animation`);
        
        // Remove animation class after it completes
        setTimeout(() => {
            sceneIllustration.classList.remove(`${animationType}-animation`);
        }, 1500);
    }
}

// Dialogue System with typing effect
function showDialogue(dialogueKey) {
    const dialogue = dialogues[dialogueKey];
    if (!dialogue) return;
    
    // Replace placeholders with character info
    const text = dialogue.text
        .replace(/{name}/g, character.name)
        .replace(/{class}/g, character.class)
        .replace(/{trait}/g, character.trait);
    
    dialogueSpeaker.textContent = dialogue.speaker;
    dialogueBox.classList.remove('hidden');
    
    // Type out dialogue text
    typeText(dialogueText, text, 25);
    playSound('select');
}

function hideDialogue() {
    dialogueBox.classList.add('hidden');
    playSound('click');
}

// Endings System
function unlockEnding(endingId) {
    if (!character.endingsUnlocked.includes(endingId)) {
        character.endingsUnlocked.push(endingId);
        showAchievement(endingId);
        updateEndingsDisplay();
        playSound('achievement');
    }
}

function showAchievement(endingId) {
    const ending = allEndings.find(e => e.id === endingId);
    if (!ending) return;
    
    const badge = document.createElement('div');
    badge.className = 'achievement-badge';
    badge.innerHTML = `
        <h2>${ending.icon} New Ending Unlocked!</h2>
        <p>${ending.name}</p>
    `;
    document.body.appendChild(badge);
    
    setTimeout(() => {
        badge.remove();
    }, 3000);
}

function updateEndingsDisplay() {
    endingsList.innerHTML = '';
    endingsCountSpan.textContent = character.endingsUnlocked.length;
    
    allEndings.forEach(ending => {
        const card = document.createElement('div');
        const isUnlocked = character.endingsUnlocked.includes(ending.id);
        card.className = isUnlocked ? 'ending-card' : 'ending-card locked';
        
        card.innerHTML = `
            <div class="ending-icon">${isUnlocked ? ending.icon : '🔒'}</div>
            <div class="ending-name">${isUnlocked ? ending.name : '???'}</div>
            <div class="ending-description">${isUnlocked ? ending.description : 'Not yet discovered'}</div>
        `;
        
        endingsList.appendChild(card);
    });
}

function toggleEndingsDisplay() {
    endingsDisplay.classList.toggle('hidden');
    playSound('click');
}

function updateAvatarPreview() {
    if (avatar) {
        avatar.style.background = character.skinTone;
    }
    if (miniAvatar) {
        miniAvatar.style.background = character.skinTone;
    }
}

function updateCharacterDisplay() {
    document.getElementById('display-name').textContent = character.name;
    document.getElementById('display-class').textContent = 
        `${character.class.charAt(0).toUpperCase() + character.class.slice(1)}`;
    document.getElementById('display-trait').textContent = 
        `${character.trait.charAt(0).toUpperCase() + character.trait.slice(1)}`;
    
    // Update class-specific styling
    const panel = document.querySelector('.character-panel');
    panel.className = 'character-panel class-' + character.class;
    
    updateAvatarPreview();
}

function showNotification(message) {
    notification.textContent = message;
    notification.classList.add('show');
    playSound('success');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Save and Load Functions
function saveGame() {
    const gameData = {
        character: character,
        currentStory: currentStory,
        storyHistory: storyHistory,
        decisionCount: decisionCount,
        audioSettings: audioSettings
    };
    localStorage.setItem('enchantedForestSave', JSON.stringify(gameData));
    showNotification('Game saved successfully!');
}

function loadGame() {
    const savedData = localStorage.getItem('enchantedForestSave');
    if (savedData) {
        const gameData = JSON.parse(savedData);
        character = gameData.character;
        currentStory = gameData.currentStory;
        storyHistory = gameData.storyHistory;
        decisionCount = gameData.decisionCount;
        
        if (gameData.audioSettings) {
            audioSettings = gameData.audioSettings;
            musicToggle.classList.toggle('muted', !audioSettings.musicEnabled);
            sfxToggle.classList.toggle('muted', !audioSettings.sfxEnabled);
            musicToggle.textContent = audioSettings.musicEnabled ? '🎵' : '🔇';
            sfxToggle.textContent = audioSettings.sfxEnabled ? '🔊' : '🔇';
        }
        
        updateCharacterDisplay();
        updateEndingsDisplay();
        decisionCountSpan.textContent = decisionCount;
        itemsCountSpan.textContent = character.inventory.length;
        loadStory(currentStory);
        showNotification('Game loaded successfully!');
    } else {
        showNotification('No saved game found!');
        playSound('error');
    }
}

// Initialize the game
function initGame() {
    setupCharacterCustomization();
    characterModal.style.display = 'flex';
    updateEndingsDisplay();
}

// Start adventure after character creation
function startAdventure() {
    character.name = characterNameInput.value || "Adventurer";
    character.class = characterClassSelect.value;
    character.trait = characterTraitSelect.value;
    
    characterModal.style.display = 'none';
    updateCharacterDisplay();
    loadStory('start');
    showNotification(`Welcome, ${character.name} the ${character.class}!`);
    
    // Start background music
    if (audioSettings.musicEnabled) {
        bgMusic.play().catch(e => console.log('Music autoplay prevented:', e));
    }
    playSound('success');
}

// Load a story segment with dynamic text, typing effect, and scene animations
function loadStory(storyId) {
    const story = storyData[storyId];
    
    // Update current story
    currentStory = storyId;
    
    // Set scene illustration
    if (story.scene) {
        setSceneIllustration(story.scene, story.animation);
    }
    
    // Animate story content container
    const storyContent = document.getElementById('story-content');
    storyContent.style.animation = 'none';
    setTimeout(() => {
        storyContent.style.animation = 'slideIn 0.6s ease-out';
    }, 10);
    
    // Update title with animation
    storyTitle.textContent = story.title;
    
    // Replace placeholders with character info
    let dynamicText = story.text
        .replace(/{name}/g, character.name)
        .replace(/{class}/g, character.class)
        .replace(/{trait}/g, character.trait);
    
    // Use typing effect for story text
    typeText(storyText, dynamicText, 20);
    
    // Add ending class if this is an ending
    if (story.isEnding) {
        storyContent.classList.add('ending');
        if (story.endingId) {
            unlockEnding(story.endingId);
        }
    } else {
        storyContent.classList.remove('ending');
    }
    
    // Clear and populate choices with delay for typing effect
    choicesContainer.innerHTML = '';
    
    setTimeout(() => {
        let availableChoices = story.choices;
        
        availableChoices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.onclick = () => makeChoice(choice.next, choice.item, choice.dialogue);
            choicesContainer.appendChild(button);
        });
    }, Math.min(dynamicText.length * 20, 2000)); // Show choices after typing or max 2 seconds
    
    // Update progress bar
    updateProgress();
    
    // Enable/disable back button
    backBtn.disabled = storyHistory.length <= 1;
    
    // Update items count
    itemsCountSpan.textContent = character.inventory.length;
    
    // Play sound
    playSound('select');
}

// Handle choice selection
function makeChoice(nextStoryId, item, dialogueKey) {
    // Show dialogue first if present
    if (dialogueKey) {
        showDialogue(dialogueKey);
        
        // Wait for dialogue to be dismissed
        dialogueContinue.onclick = () => {
            hideDialogue();
            proceedWithChoice(nextStoryId, item);
        };
    } else {
        proceedWithChoice(nextStoryId, item);
    }
}

function proceedWithChoice(nextStoryId, item) {
    // Add item to inventory if present
    if (item) {
        character.inventory.push(item);
        showNotification(`You obtained: ${item}!`);
    }
    
    // Add to history only if it's a new choice
    if (nextStoryId !== 'start' || storyHistory.length === 1) {
        storyHistory.push(nextStoryId);
    }
    
    // Increment decision count
    if (nextStoryId !== 'start') {
        decisionCount++;
        decisionCountSpan.textContent = decisionCount;
    }
    
    // Load next story
    loadStory(nextStoryId);
}

// Go back to previous story
function goBack() {
    if (storyHistory.length > 1) {
        storyHistory.pop();
        const previousStory = storyHistory[storyHistory.length - 1];
        loadStory(previousStory);
        
        if (decisionCount > 0) {
            decisionCount--;
            decisionCountSpan.textContent = decisionCount;
        }
    }
}

// Restart the game
function restartGame() {
    currentStory = 'start';
    storyHistory = ['start'];
    decisionCount = 0;
    character.inventory = [];
    decisionCountSpan.textContent = decisionCount;
    itemsCountSpan.textContent = character.inventory.length;
    hideDialogue();
    loadStory('start');
    showNotification('Adventure restarted!');
}

// Update progress bar
function updateProgress() {
    const maxDecisions = 15;
    const progress = Math.min((decisionCount / maxDecisions) * 100, 100);
    progressFill.style.width = progress + '%';
}

// Event Listeners
restartBtn.addEventListener('click', restartGame);
backBtn.addEventListener('click', goBack);
startAdventureBtn.addEventListener('click', startAdventure);
customizeBtn.addEventListener('click', () => {
    characterModal.style.display = 'flex';
    characterNameInput.value = character.name;
    characterClassSelect.value = character.class;
    characterTraitSelect.value = character.trait;
    playSound('click');
});
saveGameBtn.addEventListener('click', saveGame);
loadGameBtn.addEventListener('click', loadGame);
viewEndingsBtn.addEventListener('click', toggleEndingsDisplay);
musicToggle.addEventListener('click', toggleMusic);
sfxToggle.addEventListener('click', toggleSFX);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') {
        restartGame();
    } else if (e.key === 'b' || e.key === 'B') {
        if (!backBtn.disabled) {
            goBack();
        }
    } else if (e.key >= '1' && e.key <= '9') {
        const choiceIndex = parseInt(e.key) - 1;
        const choices = document.querySelectorAll('.choice-btn');
        if (choices[choiceIndex]) {
            choices[choiceIndex].click();
        }
    }
});

// Initialize game on load
window.addEventListener('load', initGame);