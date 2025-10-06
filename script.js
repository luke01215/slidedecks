// Educational Slide Deck Application
class SlideDeckApp {
    constructor() {
        this.currentSlideIndex = 0;
        this.slides = [];
        this.originalSlides = []; // Keep original order for reset
        this.isNovaMode = false;
        this.isDarkMode = false;
        this.isAnswerRevealed = false;
        this.isRandomized = false;
        
        // Scoring system
        this.score = {
            correct: 0,
            incorrect: 0,
            total: 0,
            streak: 0,
            bestStreak: 0
        };
        
        // Performance tracking by category
        this.categoryPerformance = new Map();
        this.answeredCards = new Set();
        this.incorrectCards = new Set();
        
        // Initialize the app
        this.init();
    }
    
    async init() {
        await this.loadUnifiedDeck();
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.loadThemePreferences();
        this.loadScoreFromStorage();
        this.startFlashcards();
    }
    
    async loadUnifiedDeck() {
        // Generate all flashcards from the markdown content
        const flashcards = await this.generateFlashcardsFromMarkdown();
        
        // Store original order and set current slides
        this.originalSlides = [...flashcards];
        this.slides = [...flashcards];
        
        console.log(`Generated ${this.slides.length} unique flashcards from markdown`);
    }
    
    async generateFlashcardsFromMarkdown() {
        const flashcards = [];
        let cardId = 1;
        
        // Basic science definitions
        flashcards.push(
            { id: cardId++, title: "What is biology?", body: "The study of life and living creatures.", category: "General Science", type: "flashcard" },
            { id: cardId++, title: "What is chemistry?", body: "The study of atoms and molecules. An atom is an element on the periodic table, and a molecule is a group of atoms bonded together.", category: "General Science", type: "flashcard" },
            { id: cardId++, title: "What is physics?", body: "The study of motion, forces, and energy. Energy includes light, heat, sound, magnetism, and gravity.", category: "General Science", type: "flashcard" },
            { id: cardId++, title: "What is Earth science?", body: "The study of weather, earthquakes, volcanoes, and geology (rocks).", category: "General Science", type: "flashcard" },
            { id: cardId++, title: "What is ecology?", body: "The study of interactions between plants, animals, and their environment.", category: "General Science", type: "flashcard" },
            { id: cardId++, title: "What is a habitat?", body: "Where a plant or animal lives.", category: "Ecology", type: "flashcard" },
            { id: cardId++, title: "What is a niche?", body: "How an organism functions in its environment.", category: "Ecology", type: "flashcard" }
        );
        
        // Characteristics of living organisms
        flashcards.push(
            { id: cardId++, title: "What are the key characteristics of all living organisms?", body: "1. Made of cells (some are one-cell creatures)<br>2. Need water for circulation and temperature regulation<br>3. Reproduce (plants make seeds, animals have babies)<br>4. Exchange gases (usually oxygen and carbon dioxide)<br>5. Have a beginning and an end (life cycle)<br>6. Make their own biochemicals<br>7. Use energy to do work<br>8. Defend themselves from environmental changes", category: "Biology", type: "flashcard" }
        );
        
        // Historical discoveries
        flashcards.push(
            { id: cardId++, title: "Who was Antonie van Leeuwenhoek and what did he discover?", body: "A scientist from the 1600s who:<br>1. First saw tiny bacteria<br>2. Used the word 'cells' when viewing onion cells<br>3. Built the first microscope to view water droplets", category: "Historical Discoveries", type: "flashcard" },
            { id: cardId++, title: "Who was Pasteur and what were his major contributions?", body: "A scientist from the 1800s who proved:<br>1. Every living creature is made of cells<br>2. Cells are individually alive<br>3. Bacteria are simple one-cell creatures<br>4. Bacteria cause diseases<br>5. Bacteria are killed by extreme temperatures<br>6. Developed pasteurization", category: "Historical Discoveries", type: "flashcard" },
            { id: cardId++, title: "What is pasteurized milk?", body: "Milk that has been boiled to kill bacteria and make it safe for children. This process was developed because cows' milk was contaminated and made children sick.", category: "Historical Discoveries", type: "flashcard" }
        );
        
        // Bacteria and detection
        flashcards.push(
            { id: cardId++, title: "How can humans detect bacteria?", body: "By odor (like smelly socks or garbage). Bacteria can also be seen under a microscope.", category: "Health & Disease", type: "flashcard" },
            { id: cardId++, title: "How are surgical instruments sterilized?", body: "They must be placed in boiling water for 15 minutes to kill all bacteria.", category: "Health & Disease", type: "flashcard" }
        );
        
        // Ecology concepts
        flashcards.push(
            { id: cardId++, title: "What is a predator?", body: "A carnivore that attacks prey. Examples: lions, snakes, dogs, owls, large fish, frogs.", category: "Ecology", type: "flashcard" },
            { id: cardId++, title: "What is prey?", body: "The animal being attacked, usually a herbivore. Examples: deer, rabbits, insects, small fish.", category: "Ecology", type: "flashcard" },
            { id: cardId++, title: "What is a producer?", body: "Plants that make their own food.", category: "Ecology", type: "flashcard" },
            { id: cardId++, title: "What is a consumer?", body: "Animals that eat food. Carnivores eat other animals, herbivores eat plants.", category: "Ecology", type: "flashcard" }
        );
        
        // Food chain and population
        flashcards.push(
            { id: cardId++, title: "Describe a typical food chain.", body: "Grass → Grasshopper → Frog → Bird<br><br>Grass: Producer<br>Grasshopper: Herbivore<br>Frog and Bird: Carnivores<br><br>Energy flows from producers to consumers.", category: "Food Chain", type: "flashcard" },
            { id: cardId++, title: "What is a population pyramid?", body: "A representation of population sizes in an ecosystem. Example: Your house and yard may have 4 people, 12 birds, 2,000 beetles, and 2 million blades of grass. Plants (producers) have the largest population and support all other life.", category: "Population Pyramid", type: "flashcard" }
        );
        
        // Disease and bacteria
        flashcards.push(
            { id: cardId++, title: "How do bacteria enter your body?", body: "Through sneezes or coughs (saliva, mucus, pus), by being breathed in, eaten in food, or entering through cracks in the skin.", category: "Health & Disease", type: "flashcard" },
            { id: cardId++, title: "What is an infection?", body: "A large amount of bacteria in the body causing illness.", category: "Health & Disease", type: "flashcard" },
            { id: cardId++, title: "How can bacteria be prevented from spreading?", body: "1. Cover mouth and nose when sneezing/coughing<br>2. Turn away from people who are sneezing/coughing<br>3. Wash hands with soap and water<br>4. Cook food thoroughly<br>5. Throw away anything that smells bad<br>6. Keep cupboards and refrigerators clean", category: "Health & Disease", type: "flashcard" }
        );
        
        // Historical pandemics
        flashcards.push(
            { id: cardId++, title: "What was the Bubonic Plague?", body: "A pandemic from 1347-1352 caused by bacteria from water fleas. It caused high fever with red marks and killed people within three days. One third of all Europe died. 'Buboes' means bruise.", category: "Historical Pandemics", type: "flashcard" },
            { id: cardId++, title: "What changes happened after the Bubonic Plague?", body: "1. Doctors wore masks and gloves<br>2. People stopped eating food with hands<br>3. Dead were buried in caskets underground<br>4. Sewage was separated from drinking water", category: "Historical Pandemics", type: "flashcard" },
            { id: cardId++, title: "What was the Spanish Flu?", body: "A pandemic in 1919 caused by a flu virus (smaller than bacteria). It spread globally after WWI. People died from flu fever and dehydration.", category: "Historical Pandemics", type: "flashcard" },
            { id: cardId++, title: "What changes happened after the Spanish Flu?", body: "1. Schools hired nurses<br>2. Hotels provided separate bathrooms<br>3. Bed sheets weren't reused without cleaning<br>4. Handwashing required after toilet use<br>5. Kitchens required handwashing sinks<br>6. Public buildings required bathrooms<br>7. Restaurants required open rooms<br>8. Hospitals required certified nurses<br>9. Cities required thermometer screening", category: "Historical Pandemics", type: "flashcard" },
            { id: cardId++, title: "Are viruses alive?", body: "No, viruses are not alive. Bacteria are alive, but viruses are not.", category: "Health & Disease", type: "flashcard" }
        );
        
        return flashcards;
    }
    
    startFlashcards() {
        if (this.slides.length === 0) {
            console.error('No flashcards loaded');
            return;
        }
        
        this.currentSlideIndex = 0;
        this.renderSlides();
        this.updateProgress();
        this.updateNavigation();
        this.updateRevealButton();
        this.updateScoreDisplay();
        this.createSlideIndicators();
    }
    
    setupEventListeners() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => {
            this.previousSlide();
        });
        
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextSlide();
        });
        
        // Flashcard reveal button
        document.getElementById('revealBtn').addEventListener('click', () => {
            this.toggleAnswer();
        });
        
        // Scoring buttons
        document.getElementById('correctBtn').addEventListener('click', () => {
            this.scoreAnswer(true);
        });
        
        document.getElementById('incorrectBtn').addEventListener('click', () => {
            this.scoreAnswer(false);
        });
        
        // Deck controls
        document.getElementById('shuffleBtn').addEventListener('click', () => {
            this.shuffleDeck();
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetDeck();
        });
        
        document.getElementById('resetScoreBtn').addEventListener('click', () => {
            this.resetScore();
        });
        
        // Summary button
        document.getElementById('summaryBtn').addEventListener('click', () => {
            this.showSummary();
        });
        
        // Theme controls
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });
        
        document.getElementById('novaToggle').addEventListener('click', () => {
            this.toggleNovaMode();
        });
        
        // Help overlay
        document.getElementById('closeHelp').addEventListener('click', () => {
            this.hideHelp();
        });
        
        // Summary overlay
        document.getElementById('closeSummary').addEventListener('click', () => {
            this.hideSummary();
        });
        
        document.getElementById('reviewWrongBtn').addEventListener('click', () => {
            this.reviewIncorrectCards();
        });
        
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restartSession();
        });
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case ' ':
                case 'Spacebar':
                    e.preventDefault();
                    this.toggleAnswer();
                    break;
                case '1':
                    if (this.isAnswerRevealed) {
                        e.preventDefault();
                        this.scoreAnswer(true);
                    }
                    break;
                case '2':
                    if (this.isAnswerRevealed) {
                        e.preventDefault();
                        this.scoreAnswer(false);
                    }
                    break;
                case 's':
                case 'S':
                    if (!e.ctrlKey && !e.altKey) {
                        e.preventDefault();
                        this.shuffleDeck();
                    }
                    break;
                case 'r':
                case 'R':
                    if (!e.ctrlKey && !e.altKey) {
                        e.preventDefault();
                        this.resetDeck();
                    }
                    break;
                case 'c':
                case 'C':
                    if (!e.ctrlKey && !e.altKey) {
                        e.preventDefault();
                        this.resetScore();
                    }
                    break;
                case 't':
                case 'T':
                    if (!e.ctrlKey && !e.altKey) {
                        e.preventDefault();
                        this.toggleTheme();
                    }
                    break;
                case 'n':
                case 'N':
                    if (!e.ctrlKey && !e.altKey) {
                        e.preventDefault();
                        this.toggleNovaMode();
                    }
                    break;
                case '?':
                    e.preventDefault();
                    this.toggleHelp();
                    break;
                case 'v':
                case 'V':
                    e.preventDefault();
                    this.showSummary();
                    break;
                case 'Escape':
                    this.hideHelp();
                    break;
            }
        });
    }
    
    // Performance Summary Methods
    showSummary() {
        this.generateSummaryData();
        document.getElementById('summaryOverlay').classList.add('active');
    }
    
    hideSummary() {
        document.getElementById('summaryOverlay').classList.remove('active');
    }
    
    generateSummaryData() {
        // Update overall stats
        const totalAnswered = this.answeredCards.size;
        const overallAccuracy = totalAnswered > 0 ? Math.round((this.score.correct / totalAnswered) * 100) : 0;
        
        document.getElementById('overallAccuracy').textContent = `${overallAccuracy}%`;
        document.getElementById('totalAnswered').textContent = `${totalAnswered} / ${this.slides.length}`;
        document.getElementById('summaryBestStreak').textContent = this.score.bestStreak;
        
        // Generate category performance
        this.generateCategoryPerformance();
        
        // Generate study recommendations
        this.generateStudyRecommendations();
    }
    
    generateCategoryPerformance() {
        const categoryList = document.getElementById('categoryList');
        categoryList.innerHTML = '';
        
        // Get all unique categories
        const categories = [...new Set(this.slides.map(card => card.category))];
        
        categories.forEach(category => {
            const categoryStats = this.categoryPerformance.get(category) || { correct: 0, total: 0 };
            const accuracy = categoryStats.total > 0 ? Math.round((categoryStats.correct / categoryStats.total) * 100) : 0;
            
            const categoryItem = document.createElement('div');
            categoryItem.className = 'category-item';
            
            let accuracyClass = 'poor';
            if (accuracy >= 90) accuracyClass = 'excellent';
            else if (accuracy >= 75) accuracyClass = 'good';
            else if (accuracy >= 60) accuracyClass = 'needs-work';
            
            categoryItem.innerHTML = `
                <div class="category-name">${category}</div>
                <div class="category-stats">
                    <div class="category-accuracy ${accuracyClass}">${accuracy}%</div>
                    <div class="category-progress">
                        <div class="category-progress-fill" style="width: ${accuracy}%"></div>
                    </div>
                </div>
            `;
            
            categoryList.appendChild(categoryItem);
        });
    }
    
    generateStudyRecommendations() {
        const recommendationsList = document.getElementById('recommendationsList');
        recommendationsList.innerHTML = '';
        
        const recommendations = this.getStudyRecommendations();
        
        recommendations.forEach(rec => {
            const recItem = document.createElement('div');
            recItem.className = `recommendation-item ${rec.priority}-priority`;
            recItem.innerHTML = `
                <div class="recommendation-title">${rec.title}</div>
                <div class="recommendation-description">${rec.description}</div>
            `;
            recommendationsList.appendChild(recItem);
        });
    }
    
    getStudyRecommendations() {
        const recommendations = [];
        const overallAccuracy = this.answeredCards.size > 0 ? (this.score.correct / this.answeredCards.size) * 100 : 0;
        
        // Overall performance recommendations
        if (overallAccuracy < 60) {
            recommendations.push({
                priority: 'high',
                title: 'Review All Fundamentals',
                description: 'Your overall accuracy is below 60%. Focus on understanding basic concepts before moving to advanced topics. Consider reviewing the material systematically.'
            });
        } else if (overallAccuracy < 75) {
            recommendations.push({
                priority: 'medium',
                title: 'Strengthen Core Knowledge',
                description: 'You have a good foundation but there\'s room for improvement. Focus on areas where you struggled most.'
            });
        } else if (overallAccuracy >= 90) {
            recommendations.push({
                priority: 'low',
                title: 'Excellent Performance!',
                description: 'You have mastered this material. Consider advancing to more complex topics or helping others learn these concepts.'
            });
        }
        
        // Category-specific recommendations
        this.categoryPerformance.forEach((stats, category) => {
            const accuracy = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
            
            if (accuracy < 50 && stats.total >= 2) {
                recommendations.push({
                    priority: 'high',
                    title: `Focus on ${category}`,
                    description: `Your accuracy in ${category} is ${Math.round(accuracy)}%. This area needs significant attention. Review the basic concepts and practice more.`
                });
            } else if (accuracy < 70 && stats.total >= 2) {
                recommendations.push({
                    priority: 'medium',
                    title: `Review ${category} Concepts`,
                    description: `Your ${category} performance could be improved. Review the material and focus on understanding rather than memorization.`
                });
            }
        });
        
        // Streak-based recommendations
        if (this.score.bestStreak < 3) {
            recommendations.push({
                priority: 'medium',
                title: 'Work on Consistency',
                description: 'Your longest streak was only ' + this.score.bestStreak + '. Focus on understanding concepts thoroughly to improve consistency.'
            });
        } else if (this.score.bestStreak >= 5) {
            recommendations.push({
                priority: 'low',
                title: 'Great Consistency!',
                description: `You achieved a streak of ${this.score.bestStreak}! This shows good understanding and recall. Keep up the excellent work.`
            });
        }
        
        // Study technique recommendations
        if (this.incorrectCards.size > 0) {
            recommendations.push({
                priority: 'medium',
                title: 'Review Incorrect Answers',
                description: `You got ${this.incorrectCards.size} questions wrong. Use the "Review Incorrect Cards" feature to focus on these specific areas.`
            });
        }
        
        // Default recommendation if none apply
        if (recommendations.length === 0) {
            recommendations.push({
                priority: 'low',
                title: 'Keep Practicing',
                description: 'Continue regular practice to maintain and improve your knowledge. Consistent review leads to long-term retention.'
            });
        }
        
        return recommendations.slice(0, 5); // Limit to 5 recommendations
    }
    
    reviewIncorrectCards() {
        if (this.incorrectCards.size === 0) {
            alert('No incorrect cards to review! Great job!');
            return;
        }
        
        // Filter slides to only incorrect ones
        this.slides = this.originalSlides.filter(card => this.incorrectCards.has(card.id));
        
        // Reset tracking for review session
        this.answeredCards.clear();
        this.incorrectCards.clear();
        this.categoryPerformance.clear();
        
        // Start from beginning
        this.currentSlideIndex = 0;
        this.renderSlides();
        this.updateProgress();
        this.updateNavigation();
        this.createSlideIndicators();
        
        this.hideSummary();
    }
    
    restartSession() {
        // Reset everything
        this.slides = [...this.originalSlides];
        this.answeredCards.clear();
        this.incorrectCards.clear();
        this.categoryPerformance.clear();
        this.resetScore();
        
        // Start from beginning
        this.currentSlideIndex = 0;
        this.renderSlides();
        this.updateProgress();
        this.updateNavigation();
        this.createSlideIndicators();
        
        this.hideSummary();
    }

    loadThemePreferences() {
        const savedTheme = localStorage.getItem('slideDeckTheme');
        const savedNovaMode = localStorage.getItem('slideDeckNovaMode');
        
        if (savedTheme === 'dark') {
            this.toggleTheme();
        }
        
        if (savedNovaMode === 'true') {
            this.toggleNovaMode();
        }
    }
    
    renderSlides() {
        const slideDeck = document.getElementById('slideDeck');
        slideDeck.innerHTML = '';
        
        this.slides.forEach((slide, index) => {
            const slideElement = document.createElement('div');
            slideElement.className = `slide ${index === 0 ? 'active' : ''}`;
            slideElement.id = `slide-${slide.id}`;
            
            // All cards are now flashcard style
            slideElement.innerHTML = `
                <div class="slide-content">
                    <div class="slide-category">${slide.category}</div>
                    <h2 class="slide-title">${slide.title}</h2>
                    <div class="slide-body">
                        <div class="slide-answer" id="answer-${slide.id}">
                            ${slide.body}
                        </div>
                        <div class="slide-hint">Click "Reveal Answer" or press Space to see the answer</div>
                    </div>
                    ${slide.image ? `<img src="${slide.image}" alt="Slide image" class="slide-image">` : ''}
                </div>
            `;
            
            slideDeck.appendChild(slideElement);
        });
        
        // Reset answer revealed state
        this.isAnswerRevealed = false;
        this.updateRevealButton();
    }
    
    createSlideIndicators() {
        const indicatorsContainer = document.getElementById('slideIndicators');
        indicatorsContainer.innerHTML = '';
        
        this.slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `slide-dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => this.goToSlide(index));
            indicatorsContainer.appendChild(dot);
        });
    }
    
    goToSlide(index) {
        if (index < 0 || index >= this.slides.length) return;
        
        // Remove active class from current slide and indicator
        const currentSlide = document.querySelector('.slide.active');
        const currentDot = document.querySelector('.slide-dot.active');
        
        if (currentSlide) currentSlide.classList.remove('active', 'revealed');
        if (currentDot) currentDot.classList.remove('active');
        
        // Add active class to new slide and indicator
        const newSlide = document.getElementById(`slide-${this.slides[index].id}`);
        const dots = document.querySelectorAll('.slide-dot');
        
        if (newSlide) newSlide.classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
        
        this.currentSlideIndex = index;
        
        // Reset answer revealed state for new slide
        this.isAnswerRevealed = false;
        this.hideAnswer();
        this.updateProgress();
        this.updateNavigation();
        this.updateRevealButton();
    }
    
    nextSlide() {
        if (this.currentSlideIndex < this.slides.length - 1) {
            this.goToSlide(this.currentSlideIndex + 1);
        }
    }
    
    previousSlide() {
        if (this.currentSlideIndex > 0) {
            this.goToSlide(this.currentSlideIndex - 1);
        }
    }
    
    updateProgress() {
        const progressText = document.getElementById('progressText');
        const progressFill = document.getElementById('progressFill');
        
        if (this.slides.length === 0) {
            progressText.textContent = 'No cards loaded';
            progressFill.style.width = '0%';
            return;
        }
        
        const current = this.currentSlideIndex + 1;
        const total = this.slides.length;
        progressText.textContent = `Card ${current} of ${total}`;
        progressFill.style.width = `${(current / total) * 100}%`;
    }
    
    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (this.slides.length === 0) {
            prevBtn.disabled = true;
            nextBtn.disabled = true;
            return;
        }
        
        prevBtn.disabled = this.currentSlideIndex === 0;
        nextBtn.disabled = this.currentSlideIndex === this.slides.length - 1;
    }
    
    toggleAnswer() {
        if (this.slides.length === 0) return;
        
        this.isAnswerRevealed = !this.isAnswerRevealed;
        
        if (this.isAnswerRevealed) {
            this.showAnswer();
        } else {
            this.hideAnswer();
        }
        
        this.updateRevealButton();
    }
    
    showAnswer() {
        const currentSlide = document.querySelector('.slide.active');
        const answerElement = currentSlide?.querySelector('.slide-answer');
        
        if (answerElement) {
            answerElement.classList.add('revealed');
            currentSlide.classList.add('revealed');
        }
    }
    
    hideAnswer() {
        const currentSlide = document.querySelector('.slide.active');
        const answerElement = currentSlide?.querySelector('.slide-answer');
        
        if (answerElement) {
            answerElement.classList.remove('revealed');
            currentSlide.classList.remove('revealed');
        }
    }
    
    updateRevealButton() {
        const revealBtn = document.getElementById('revealBtn');
        const revealIcon = revealBtn.querySelector('i');
        const revealText = revealBtn.querySelector('span');
        const scoringControls = document.getElementById('scoringControls');
        
        if (this.slides.length === 0) {
            revealBtn.disabled = true;
            revealText.textContent = 'No cards loaded';
            return;
        }
        
        revealBtn.disabled = false;
        
        if (this.isAnswerRevealed) {
            revealIcon.className = 'fas fa-eye-slash';
            revealText.textContent = 'Hide Answer';
            revealBtn.classList.add('revealed');
            scoringControls.style.display = 'flex';
        } else {
            revealIcon.className = 'fas fa-eye';
            revealText.textContent = 'Reveal Answer';
            revealBtn.classList.remove('revealed');
            scoringControls.style.display = 'none';
        }
    }
    
    scoreAnswer(isCorrect) {
        const currentCard = this.slides[this.currentSlideIndex];
        
        // Track which cards have been answered
        this.answeredCards.add(currentCard.id);
        
        // Track category performance
        const category = currentCard.category;
        if (!this.categoryPerformance.has(category)) {
            this.categoryPerformance.set(category, { correct: 0, total: 0 });
        }
        
        const categoryStats = this.categoryPerformance.get(category);
        categoryStats.total++;
        
        // Update score
        if (isCorrect) {
            this.score.correct++;
            this.score.streak++;
            categoryStats.correct++;
            if (this.score.streak > this.score.bestStreak) {
                this.score.bestStreak = this.score.streak;
            }
        } else {
            this.score.incorrect++;
            this.score.streak = 0;
            this.incorrectCards.add(currentCard.id);
        }
        
        this.score.total = this.score.correct + this.score.incorrect;
        
        // Save score to localStorage
        this.saveScoreToStorage();
        
        // Update display
        this.updateScoreDisplay();
        
        // Check if all cards have been answered
        if (this.answeredCards.size === this.slides.length) {
            setTimeout(() => {
                this.showSummary();
            }, 1000);
        } else {
            // Auto-advance to next card
            setTimeout(() => {
                this.nextSlide();
            }, 500);
        }
    }
    
    updateScoreDisplay() {
        document.getElementById('correctScore').textContent = this.score.correct;
        document.getElementById('incorrectScore').textContent = this.score.incorrect;
        document.getElementById('streakScore').textContent = this.score.streak;
        document.getElementById('bestStreakScore').textContent = this.score.bestStreak;
    }
    
    shuffleDeck() {
        // Fisher-Yates shuffle algorithm
        const shuffled = [...this.slides];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        this.slides = shuffled;
        this.isRandomized = true;
        this.currentSlideIndex = 0;
        
        // Update UI
        const shuffleBtn = document.getElementById('shuffleBtn');
        shuffleBtn.classList.add('active');
        
        this.renderSlides();
        this.updateProgress();
        this.updateNavigation();
        this.updateRevealButton();
        this.createSlideIndicators();
    }
    
    resetDeck() {
        this.slides = [...this.originalSlides];
        this.isRandomized = false;
        this.currentSlideIndex = 0;
        
        // Also reset the score for a complete fresh start
        this.resetScore();
        
        // Update UI
        const shuffleBtn = document.getElementById('shuffleBtn');
        shuffleBtn.classList.remove('active');
        
        this.renderSlides();
        this.updateProgress();
        this.updateNavigation();
        this.updateRevealButton();
        this.createSlideIndicators();
    }
    
    resetScore() {
        // Reset all score values
        this.score = {
            correct: 0,
            incorrect: 0,
            total: 0,
            streak: 0,
            bestStreak: 0
        };
        
        // Update display and save to storage
        this.updateScoreDisplay();
        this.saveScoreToStorage();
        
        // Visual feedback
        const resetScoreBtn = document.getElementById('resetScoreBtn');
        resetScoreBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            resetScoreBtn.style.transform = 'scale(1)';
        }, 150);
    }
    
    loadScoreFromStorage() {
        const savedScore = localStorage.getItem('flashGeniusScore');
        if (savedScore) {
            this.score = { ...this.score, ...JSON.parse(savedScore) };
        }
    }
    
    saveScoreToStorage() {
        localStorage.setItem('flashGeniusScore', JSON.stringify(this.score));
    }
    
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('dark-mode', this.isDarkMode);
        
        const themeIcon = document.querySelector('#themeToggle i');
        themeIcon.className = this.isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
        
        localStorage.setItem('slideDeckTheme', this.isDarkMode ? 'dark' : 'light');
    }
    
    toggleNovaMode() {
        this.isNovaMode = !this.isNovaMode;
        document.body.classList.toggle('nova-mode', this.isNovaMode);
        
        const novaBtn = document.getElementById('novaToggle');
        novaBtn.classList.toggle('active', this.isNovaMode);
        
        if (this.isNovaMode) {
            this.createNovaEffects();
        }
        
        localStorage.setItem('slideDeckNovaMode', this.isNovaMode.toString());
    }
    
    createNovaEffects() {
        // Add dynamic particle effects for Nova mode
        const particles = document.querySelector('.nova-particles');
        particles.style.animation = 'none';
        particles.offsetHeight; // Trigger reflow
        particles.style.animation = 'sparkle 8s ease-in-out infinite';
        
        // Add constellation effect
        const constellation = document.querySelector('.nova-constellation');
        constellation.style.animation = 'none';
        constellation.offsetHeight; // Trigger reflow
        constellation.style.animation = 'constellation 12s linear infinite';
    }
    
    showLoading() {
        document.getElementById('loadingIndicator').classList.add('show');
    }
    
    hideLoading() {
        document.getElementById('loadingIndicator').classList.remove('show');
    }
    
    toggleHelp() {
        const helpOverlay = document.getElementById('helpOverlay');
        helpOverlay.classList.toggle('show');
    }
    
    hideHelp() {
        document.getElementById('helpOverlay').classList.remove('show');
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SlideDeckApp();
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SlideDeckApp;
}