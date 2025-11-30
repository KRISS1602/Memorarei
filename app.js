// Translations
const translations = {
    en: {
        tagline: 'Your thoughts, preserved',
        moodLabel: 'Overall mood today:',
        moodAmazing: '😄 Amazing',
        moodGood: '🙂 Good',
        moodOkay: '😐 Okay',
        moodBad: '😔 Bad',
        moodTerrible: '😢 Terrible',
        feelingsLabel: 'Specific feelings (select all that apply):',
        feelingAnxious: 'Anxious',
        feelingStressed: 'Stressed',
        feelingHappy: 'Happy',
        feelingSad: 'Sad',
        feelingExcited: 'Excited',
        feelingTired: 'Tired',
        feelingAngry: 'Angry',
        feelingGrateful: 'Grateful',
        feelingLonely: 'Lonely',
        feelingConfident: 'Confident',
        feelingOverwhelmed: 'Overwhelmed',
        feelingPeaceful: 'Peaceful',
        feelingMotivated: 'Motivated',
        feelingFrustrated: 'Frustrated',
        feelingHopeful: 'Hopeful',
        feelingDisappointed: 'Disappointed',
        feelingProud: 'Proud',
        feelingNervous: 'Nervous',
        feelingRelaxed: 'Relaxed',
        feelingConfused: 'Confused',
        feelingInspired: 'Inspired',
        feelingBored: 'Bored',
        feelingEnergetic: 'Energetic',
        feelingGuilty: 'Guilty',
        feelingLoved: 'Loved',
        feelingJealous: 'Jealous',
        feelingContent: 'Content',
        feelingWorried: 'Worried',
        feelingOptimistic: 'Optimistic',
        feelingInsecure: 'Insecure',
        feelingCreative: 'Creative',
        feelingOther: 'Other',
        dateLabel: 'Date:',
        timeLabel: 'Time:',
        locationLabel: 'Location:',
        locationPlaceholder: 'Where are you? (optional)',
        impactLabel: 'What had the biggest impact on you today?',
        impactWork: 'Work',
        impactFamily: 'Family',
        impactFriends: 'Friends',
        impactHealth: 'Health',
        impactExercise: 'Exercise',
        impactNature: 'Nature',
        impactLearning: 'Learning',
        impactCreativity: 'Creativity',
        impactMusic: 'Music',
        impactFood: 'Food',
        impactSleep: 'Sleep',
        impactWeather: 'Weather',
        impactAchievement: 'Achievement',
        impactConversation: 'Conversation',
        impactMedia: 'Media/News',
        impactOther: 'Other',
        entryLabel: 'Your thoughts and experiences:',
        characters: 'characters',
        statistics: 'Statistics',
        totalEntries: 'Total Entries',
        currentStreak: 'Day Streak',
        longestStreak: 'Longest Streak',
        exportBtn: '📥 Export to PDF',
        exportTitle: 'Export to PDF',
        exportAll: 'All entries',
        exportWeek: 'Last 7 days',
        exportMonth: 'Last 30 days',
        exportYear: 'Last year',
        exportCustom: 'Custom date range',
        confirmExport: 'Generate PDF',
        entryPlaceholder: 'Write about your day, thoughts, experiences...',
        saveBtn: 'Save Entry',
        clearBtn: 'Clear',
        pastEntries: 'Past Entries',
        editBtn: 'Edit',
        deleteBtn: 'Delete',
        updateBtn: 'Update Entry',
        cancelBtn: 'Cancel',
        noEntries: 'No entries yet. Start writing your first journal entry!',
        alertDate: 'Please select a date',
        alertMood: 'Please select how you felt today',
        alertText: 'Please write something about your day',
        confirmDelete: 'Are you sure you want to delete this entry?'
    },
    pl: {
        tagline: 'Twoje myśli, zachowane',
        moodLabel: 'Ogólny nastrój dzisiaj:',
        moodAmazing: '😄 Wspaniale',
        moodGood: '🙂 Dobrze',
        moodOkay: '😐 W porządku',
        moodBad: '😔 Źle',
        moodTerrible: '😢 Okropnie',
        feelingsLabel: 'Konkretne uczucia (zaznacz wszystkie):',
        feelingAnxious: 'Zaniepokojony',
        feelingStressed: 'Zestresowany',
        feelingHappy: 'Szczęśliwy',
        feelingSad: 'Smutny',
        feelingExcited: 'Podekscytowany',
        feelingTired: 'Zmęczony',
        feelingAngry: 'Zły',
        feelingGrateful: 'Wdzięczny',
        feelingLonely: 'Samotny',
        feelingConfident: 'Pewny siebie',
        feelingOverwhelmed: 'Przytłoczony',
        feelingPeaceful: 'Spokojny',
        feelingMotivated: 'Zmotywowany',
        feelingFrustrated: 'Sfrustrowany',
        feelingHopeful: 'Pełen nadziei',
        feelingDisappointed: 'Rozczarowany',
        feelingProud: 'Dumny',
        feelingNervous: 'Zdenerwowany',
        feelingRelaxed: 'Zrelaksowany',
        feelingConfused: 'Zdezorientowany',
        feelingInspired: 'Zainspirowany',
        feelingBored: 'Znudzony',
        feelingEnergetic: 'Energiczny',
        feelingGuilty: 'Winny',
        feelingLoved: 'Kochany',
        feelingJealous: 'Zazdrosny',
        feelingContent: 'Zadowolony',
        feelingWorried: 'Zmartwiony',
        feelingOptimistic: 'Optymistyczny',
        feelingInsecure: 'Niepewny',
        feelingCreative: 'Kreatywny',
        feelingOther: 'Inne',
        dateLabel: 'Data:',
        timeLabel: 'Godzina:',
        locationLabel: 'Lokalizacja:',
        locationPlaceholder: 'Gdzie jesteś? (opcjonalne)',
        impactLabel: 'Co miało na Ciebie największy wpływ dzisiaj?',
        impactWork: 'Praca',
        impactFamily: 'Rodzina',
        impactFriends: 'Przyjaciele',
        impactHealth: 'Zdrowie',
        impactExercise: 'Ćwiczenia',
        impactNature: 'Natura',
        impactLearning: 'Nauka',
        impactCreativity: 'Kreatywność',
        impactMusic: 'Muzyka',
        impactFood: 'Jedzenie',
        impactSleep: 'Sen',
        impactWeather: 'Pogoda',
        impactAchievement: 'Osiągnięcie',
        impactConversation: 'Rozmowa',
        impactMedia: 'Media/Wiadomości',
        impactOther: 'Inne',
        entryLabel: 'Twoje myśli i doświadczenia:',
        characters: 'znaków',
        statistics: 'Statystyki',
        totalEntries: 'Wszystkich wpisów',
        currentStreak: 'Dni pod rząd',
        longestStreak: 'Najdłuższa seria',
        exportBtn: '📥 Eksportuj do PDF',
        exportTitle: 'Eksportuj do PDF',
        exportAll: 'Wszystkie wpisy',
        exportWeek: 'Ostatnie 7 dni',
        exportMonth: 'Ostatnie 30 dni',
        exportYear: 'Ostatni rok',
        exportCustom: 'Własny zakres dat',
        confirmExport: 'Generuj PDF',
        entryPlaceholder: 'Napisz o swoim dniu, myślach, doświadczeniach...',
        saveBtn: 'Zapisz wpis',
        clearBtn: 'Wyczyść',
        pastEntries: 'Poprzednie wpisy',
        editBtn: 'Edytuj',
        deleteBtn: 'Usuń',
        updateBtn: 'Zaktualizuj wpis',
        cancelBtn: 'Anuluj',
        noEntries: 'Brak wpisów. Zacznij pisać swój pierwszy wpis!',
        alertDate: 'Proszę wybrać datę',
        alertMood: 'Proszę wybrać jak się dzisiaj czułeś',
        alertText: 'Proszę napisać coś o swoim dniu',
        confirmDelete: 'Czy na pewno chcesz usunąć ten wpis?'
    }
};

let currentLang = localStorage.getItem('language') || 'pl';

// Initialize
let selectedMood = null;
let editingEntryId = null;
const entryDate = document.getElementById('entryDate');
const entryTime = document.getElementById('entryTime');
const entryLocation = document.getElementById('entryLocation');
const entryText = document.getElementById('entryText');
const saveBtn = document.getElementById('saveBtn');
const clearBtn = document.getElementById('clearBtn');
const entriesList = document.getElementById('entriesList');
const moodButtons = document.querySelectorAll('.mood-btn');
const feelingCheckboxes = document.querySelectorAll('.feeling-checkbox input[type="checkbox"]');
const impactCheckboxes = document.querySelectorAll('.impact-checkbox input[type="checkbox"]');
const langButtons = document.querySelectorAll('.lang-btn');

// Set today's date and current time as default
entryDate.valueAsDate = new Date();
const now = new Date();
entryTime.value = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

// Language switcher
langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        currentLang = lang;
        localStorage.setItem('language', lang);
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateLanguage();
    });
});

function updateLanguage() {
    const t = translations[currentLang];
    
    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });
    
    // Refresh entries to update delete buttons
    displayEntries();
}

// Initialize language on load
updateLanguage();
langButtons.forEach(btn => {
    if (btn.dataset.lang === currentLang) {
        btn.classList.add('active');
    } else {
        btn.classList.remove('active');
    }
});

// Mood to feelings mapping
const moodToFeelings = {
    amazing: ['happy', 'excited', 'grateful', 'confident', 'proud', 'energetic', 'loved', 'optimistic', 'inspired', 'creative', 'motivated', 'content'],
    good: ['happy', 'grateful', 'peaceful', 'relaxed', 'content', 'hopeful', 'confident', 'optimistic', 'loved', 'motivated'],
    okay: ['tired', 'bored', 'peaceful', 'content', 'relaxed', 'confused', 'other'],
    bad: ['sad', 'tired', 'stressed', 'disappointed', 'frustrated', 'lonely', 'worried', 'insecure', 'guilty', 'bored', 'confused'],
    terrible: ['sad', 'angry', 'anxious', 'stressed', 'overwhelmed', 'lonely', 'disappointed', 'frustrated', 'worried', 'guilty', 'insecure', 'nervous']
};

// Mood selection
moodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        moodButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedMood = btn.dataset.mood;
        filterFeelingsByMood(selectedMood);
    });
});

function filterFeelingsByMood(mood) {
    const relevantFeelings = moodToFeelings[mood] || [];
    const allFeelingCheckboxes = document.querySelectorAll('.feeling-checkbox');
    const feelingsSection = document.querySelector('.feelings-section');
    
    // Add class to enable display
    feelingsSection.classList.add('has-selection');
    
    allFeelingCheckboxes.forEach(checkbox => {
        const feelingValue = checkbox.querySelector('input[type="checkbox"]').value;
        
        if (relevantFeelings.includes(feelingValue) || feelingValue === 'other') {
            checkbox.style.display = 'flex';
        } else {
            checkbox.style.display = 'none';
            // Uncheck hidden feelings
            checkbox.querySelector('input[type="checkbox"]').checked = false;
        }
    });
}

// Save entry
saveBtn.addEventListener('click', () => {
    const t = translations[currentLang];
    const date = entryDate.value;
    const text = entryText.value.trim();
    
    if (!date) {
        alert(t.alertDate);
        return;
    }
    
    if (!selectedMood) {
        alert(t.alertMood);
        return;
    }
    
    if (!text) {
        alert(t.alertText);
        return;
    }
    
    const time = entryTime.value;
    const location = entryLocation.value.trim();
    
    const selectedFeelings = Array.from(feelingCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    const selectedImpacts = Array.from(impactCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (editingEntryId) {
        // Update existing entry
        const entry = {
            id: editingEntryId,
            date: date,
            time: time,
            location: location,
            mood: selectedMood,
            feelings: selectedFeelings,
            impacts: selectedImpacts,
            text: text
        };
        updateEntry(entry);
        editingEntryId = null;
        saveBtn.textContent = t.saveBtn;
        clearBtn.textContent = t.clearBtn;
    } else {
        // Create new entry
        const entry = {
            id: Date.now(),
            date: date,
            time: time,
            location: location,
            mood: selectedMood,
            feelings: selectedFeelings,
            impacts: selectedImpacts,
            text: text
        };
        saveEntry(entry);
    }
    
    clearForm();
    displayEntries();
    calculateStats();
});

// Clear form
clearBtn.addEventListener('click', clearForm);

function clearForm() {
    const t = translations[currentLang];
    editingEntryId = null;
    entryText.value = '';
    entryLocation.value = '';
    moodButtons.forEach(b => b.classList.remove('selected'));
    feelingCheckboxes.forEach(cb => cb.checked = false);
    impactCheckboxes.forEach(cb => cb.checked = false);
    selectedMood = null;
    entryDate.valueAsDate = new Date();
    const now = new Date();
    entryTime.value = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    
    // Hide all feelings again
    const allFeelingCheckboxes = document.querySelectorAll('.feeling-checkbox');
    const feelingsSection = document.querySelector('.feelings-section');
    feelingsSection.classList.remove('has-selection');
    
    allFeelingCheckboxes.forEach(checkbox => {
        checkbox.style.display = 'none';
    });
    
    // Reset character count
    document.getElementById('charCount').textContent = '0';
    
    // Reset button texts
    saveBtn.textContent = t.saveBtn;
    clearBtn.textContent = t.clearBtn;
    
    // Auto-select amazing mood
    const amazingBtn = document.querySelector('.mood-btn[data-mood="amazing"]');
    if (amazingBtn) {
        amazingBtn.click();
    }
}

function saveEntry(entry) {
    let entries = getEntries();
    entries.unshift(entry);
    localStorage.setItem('journalEntries', JSON.stringify(entries));
}

function updateEntry(updatedEntry) {
    let entries = getEntries();
    const index = entries.findIndex(e => e.id === updatedEntry.id);
    if (index !== -1) {
        entries[index] = updatedEntry;
        localStorage.setItem('journalEntries', JSON.stringify(entries));
    }
}

function editEntry(id) {
    const t = translations[currentLang];
    const entries = getEntries();
    const entry = entries.find(e => e.id === id);
    
    if (!entry) return;
    
    // Set editing mode
    editingEntryId = id;
    
    // Populate form
    entryDate.value = entry.date;
    entryTime.value = entry.time || '';
    entryLocation.value = entry.location || '';
    entryText.value = entry.text;
    
    // Set mood
    selectedMood = entry.mood;
    moodButtons.forEach(btn => {
        if (btn.dataset.mood === entry.mood) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
    
    // Filter feelings by mood
    filterFeelingsByMood(entry.mood);
    
    // Set feelings
    feelingCheckboxes.forEach(cb => {
        cb.checked = entry.feelings && entry.feelings.includes(cb.value);
    });
    
    // Set impacts
    impactCheckboxes.forEach(cb => {
        cb.checked = entry.impacts && entry.impacts.includes(cb.value);
    });
    
    // Update character count
    document.getElementById('charCount').textContent = entry.text.length;
    
    // Change button text
    saveBtn.textContent = t.updateBtn;
    clearBtn.textContent = t.cancelBtn;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getEntries() {
    const entries = localStorage.getItem('journalEntries');
    return entries ? JSON.parse(entries) : [];
}

function deleteEntry(id) {
    const t = translations[currentLang];
    if (confirm(t.confirmDelete)) {
        let entries = getEntries();
        entries = entries.filter(entry => entry.id !== id);
        localStorage.setItem('journalEntries', JSON.stringify(entries));
        displayEntries();
        calculateStats();
    }
}

function getMoodEmoji(mood) {
    const emojis = {
        amazing: '😄',
        good: '🙂',
        okay: '😐',
        bad: '😔',
        terrible: '😢'
    };
    return emojis[mood] || '😐';
}

function getFeelingEmoji(feeling) {
    const emojis = {
        anxious: '😰',
        stressed: '😣',
        happy: '😊',
        sad: '😢',
        excited: '🤩',
        tired: '😴',
        angry: '😠',
        grateful: '🙏',
        lonely: '😞',
        confident: '😎',
        overwhelmed: '😵',
        peaceful: '😌',
        motivated: '💪',
        frustrated: '😤',
        hopeful: '🌟',
        disappointed: '😞',
        proud: '🏆',
        nervous: '😬',
        relaxed: '😌',
        confused: '😕',
        inspired: '✨',
        bored: '😑',
        energetic: '⚡',
        guilty: '😔',
        loved: '❤️',
        jealous: '😒',
        content: '😊',
        worried: '😟',
        optimistic: '🌈',
        insecure: '😓',
        creative: '🎨',
        other: '💭'
    };
    return emojis[feeling] || '';
}

function formatFeelings(feelings) {
    if (!feelings || feelings.length === 0) return '';
    
    return `
        <div class="entry-feelings">
            ${feelings.map(f => `<span class="feeling-tag">${getFeelingEmoji(f)} ${f}</span>`).join('')}
        </div>
    `;
}

function getImpactEmoji(impact) {
    const emojis = {
        work: '💼',
        family: '👨‍👩‍👧‍👦',
        friends: '👥',
        health: '🏥',
        exercise: '🏃',
        nature: '🌳',
        learning: '📚',
        creativity: '🎨',
        music: '🎵',
        food: '🍽️',
        sleep: '😴',
        weather: '🌤️',
        achievement: '🏆',
        conversation: '💬',
        media: '📱',
        other: '💭'
    };
    return emojis[impact] || '';
}

function formatImpacts(impacts) {
    if (!impacts || impacts.length === 0) return '';
    
    const t = translations[currentLang];
    const impactLabel = currentLang === 'pl' ? 'Wpływ' : 'Impact';
    
    return `
        <div class="entry-impacts">
            <strong>${impactLabel}:</strong>
            ${impacts.map(i => `<span class="impact-tag">${getImpactEmoji(i)} ${translateImpact(i)}</span>`).join('')}
        </div>
    `;
}

function translateImpact(impact) {
    const t = translations[currentLang];
    const impactKey = 'impact' + impact.charAt(0).toUpperCase() + impact.slice(1);
    return t[impactKey] || impact;
}

function displayEntries() {
    const t = translations[currentLang];
    const entries = getEntries();
    
    if (entries.length === 0) {
        entriesList.innerHTML = `<div class="no-entries">${t.noEntries}</div>`;
        return;
    }
    
    entriesList.innerHTML = entries.map(entry => `
        <div class="entry-card">
            <div class="entry-header">
                <div class="entry-date-time">
                    <span class="entry-date">${formatDate(entry.date)}</span>
                    ${entry.time ? `<span class="entry-time">⏰ ${entry.time}</span>` : ''}
                    ${entry.location ? `<span class="entry-location">📍 ${entry.location}</span>` : ''}
                </div>
                <span class="entry-mood">${getMoodEmoji(entry.mood)}</span>
            </div>
            ${formatFeelings(entry.feelings)}
            ${formatImpacts(entry.impacts)}
            <div class="entry-text">${entry.text}</div>
            <div class="entry-actions">
                <button class="edit-btn" onclick="editEntry(${entry.id})">${t.editBtn}</button>
                <button class="delete-btn" onclick="deleteEntry(${entry.id})">${t.deleteBtn}</button>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const locale = currentLang === 'pl' ? 'pl-PL' : 'en-US';
    return date.toLocaleDateString(locale, { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Character counter
entryText.addEventListener('input', () => {
    const count = entryText.value.length;
    document.getElementById('charCount').textContent = count;
});

// Calculate statistics
function calculateStats() {
    const entries = getEntries();
    const totalEntries = entries.length;
    
    // Calculate current streak
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    if (entries.length > 0) {
        const sortedDates = entries
            .map(e => e.date)
            .sort((a, b) => new Date(b) - new Date(a));
        
        const uniqueDates = [...new Set(sortedDates)];
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Check current streak
        for (let i = 0; i < uniqueDates.length; i++) {
            const entryDate = new Date(uniqueDates[i] + 'T00:00:00');
            const expectedDate = new Date(today);
            expectedDate.setDate(today.getDate() - i);
            
            if (entryDate.getTime() === expectedDate.getTime()) {
                currentStreak++;
            } else {
                break;
            }
        }
        
        // Calculate longest streak
        for (let i = 0; i < uniqueDates.length; i++) {
            if (i === 0) {
                tempStreak = 1;
            } else {
                const currentDate = new Date(uniqueDates[i] + 'T00:00:00');
                const prevDate = new Date(uniqueDates[i - 1] + 'T00:00:00');
                const diffDays = Math.floor((prevDate - currentDate) / (1000 * 60 * 60 * 24));
                
                if (diffDays === 1) {
                    tempStreak++;
                } else {
                    longestStreak = Math.max(longestStreak, tempStreak);
                    tempStreak = 1;
                }
            }
        }
        longestStreak = Math.max(longestStreak, tempStreak);
    }
    
    document.getElementById('totalEntries').textContent = totalEntries;
    document.getElementById('currentStreak').textContent = currentStreak;
    document.getElementById('longestStreak').textContent = longestStreak;
}

// Export functionality
const exportBtn = document.getElementById('exportBtn');
const exportModal = document.getElementById('exportModal');
const closeModal = document.querySelector('.close');
const confirmExport = document.getElementById('confirmExport');
const exportRangeRadios = document.querySelectorAll('input[name="exportRange"]');
const customDateRange = document.getElementById('customDateRange');

exportBtn.addEventListener('click', () => {
    exportModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    exportModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === exportModal) {
        exportModal.style.display = 'none';
    }
});

exportRangeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'custom') {
            customDateRange.style.display = 'flex';
        } else {
            customDateRange.style.display = 'none';
        }
    });
});

confirmExport.addEventListener('click', () => {
    const selectedRange = document.querySelector('input[name="exportRange"]:checked').value;
    const entries = getEntries();
    let filteredEntries = [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    switch(selectedRange) {
        case 'all':
            filteredEntries = entries;
            break;
        case 'week':
            const weekAgo = new Date(today);
            weekAgo.setDate(today.getDate() - 7);
            filteredEntries = entries.filter(e => new Date(e.date) >= weekAgo);
            break;
        case 'month':
            const monthAgo = new Date(today);
            monthAgo.setDate(today.getDate() - 30);
            filteredEntries = entries.filter(e => new Date(e.date) >= monthAgo);
            break;
        case 'year':
            const yearAgo = new Date(today);
            yearAgo.setFullYear(today.getFullYear() - 1);
            filteredEntries = entries.filter(e => new Date(e.date) >= yearAgo);
            break;
        case 'custom':
            const startDate = new Date(document.getElementById('exportStartDate').value);
            const endDate = new Date(document.getElementById('exportEndDate').value);
            if (startDate && endDate) {
                filteredEntries = entries.filter(e => {
                    const entryDate = new Date(e.date);
                    return entryDate >= startDate && entryDate <= endDate;
                });
            }
            break;
    }
    
    if (filteredEntries.length === 0) {
        alert(currentLang === 'pl' ? 'Brak wpisów w wybranym zakresie dat' : 'No entries in selected date range');
        return;
    }
    
    generatePDF(filteredEntries);
    exportModal.style.display = 'none';
});

function generatePDF(entries) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const t = translations[currentLang];
    let yPosition = 20;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;
    const lineHeight = 7;
    
    // Title
    doc.setFontSize(22);
    doc.setTextColor(139, 115, 85);
    doc.text('Memorarei', margin, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(t.tagline, margin, yPosition);
    yPosition += 15;
    
    // Sort entries by date (newest first)
    const sortedEntries = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedEntries.forEach((entry, index) => {
        // Check if we need a new page
        if (yPosition > pageHeight - 40) {
            doc.addPage();
            yPosition = 20;
        }
        
        // Date
        doc.setFontSize(14);
        doc.setTextColor(139, 115, 85);
        doc.text(formatDate(entry.date), margin, yPosition);
        yPosition += 8;
        
        // Time and Location
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        if (entry.time) {
            doc.text(`${entry.time}`, margin, yPosition);
            yPosition += 6;
        }
        if (entry.location) {
            doc.text(`${entry.location}`, margin, yPosition);
            yPosition += 6;
        }
        
        // Mood
        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);
        const moodText = getMoodText(entry.mood);
        doc.text(`${currentLang === 'pl' ? 'Nastrój' : 'Mood'}: ${moodText}`, margin, yPosition);
        yPosition += 7;
        
        // Feelings
        if (entry.feelings && entry.feelings.length > 0) {
            const feelingsText = entry.feelings.map(f => translateFeeling(f)).join(', ');
            doc.setFontSize(9);
            doc.setTextColor(100, 100, 100);
            const splitFeelings = doc.splitTextToSize(feelingsText, 170);
            doc.text(splitFeelings, margin, yPosition);
            yPosition += splitFeelings.length * 5 + 3;
        }
        
        // Impacts
        if (entry.impacts && entry.impacts.length > 0) {
            const impactsText = (currentLang === 'pl' ? 'Wpływ: ' : 'Impact: ') + entry.impacts.map(i => translateImpact(i)).join(', ');
            doc.setFontSize(9);
            doc.setTextColor(100, 100, 100);
            const splitImpacts = doc.splitTextToSize(impactsText, 170);
            doc.text(splitImpacts, margin, yPosition);
            yPosition += splitImpacts.length * 5 + 3;
        }
        
        // Entry text
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        const splitText = doc.splitTextToSize(entry.text, 170);
        
        splitText.forEach(line => {
            if (yPosition > pageHeight - 30) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(line, margin, yPosition);
            yPosition += lineHeight;
        });
        
        // Separator
        yPosition += 5;
        doc.setDrawColor(220, 220, 220);
        doc.line(margin, yPosition, 190, yPosition);
        yPosition += 10;
    });
    
    // Save PDF
    const filename = `Memorarei_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(filename);
}

function getMoodText(mood) {
    const t = translations[currentLang];
    const moodMap = {
        amazing: t.moodAmazing,
        good: t.moodGood,
        okay: t.moodOkay,
        bad: t.moodBad,
        terrible: t.moodTerrible
    };
    return moodMap[mood] || mood;
}

function translateFeeling(feeling) {
    const t = translations[currentLang];
    const feelingKey = 'feeling' + feeling.charAt(0).toUpperCase() + feeling.slice(1);
    return t[feelingKey] || feeling;
}

// Load entries on page load
displayEntries();
calculateStats();

// Auto-select "amazing" mood on load
const amazingBtn = document.querySelector('.mood-btn[data-mood="amazing"]');
if (amazingBtn) {
    amazingBtn.click();
}
