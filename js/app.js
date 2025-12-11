// Dataset Film dengan metadata tambahan
const moviesData = [
    { title: "Avengers: Endgame", genre: "Action|Adventure", rating: 8.4, year: 2019, popularity: 95 },
    { title: "John Wick", genre: "Action|Thriller", rating: 7.4, year: 2014, popularity: 88 },
    { title: "Mad Max: Fury Road", genre: "Action|Adventure", rating: 8.1, year: 2015, popularity: 87 },
    { title: "The Dark Knight", genre: "Action|Thriller|Drama", rating: 9.0, year: 2008, popularity: 98 },
    { title: "Die Hard", genre: "Action|Thriller", rating: 8.2, year: 1988, popularity: 85 },
    { title: "Conjuring", genre: "Horror", rating: 7.5, year: 2013, popularity: 82 },
    { title: "Insidious", genre: "Horror", rating: 7.0, year: 2010, popularity: 75 },
    { title: "The Shining", genre: "Horror|Thriller", rating: 8.4, year: 1980, popularity: 92 },
    { title: "A Quiet Place", genre: "Horror|Thriller", rating: 7.5, year: 2018, popularity: 86 },
    { title: "Hereditary", genre: "Horror|Drama", rating: 7.3, year: 2018, popularity: 78 },
    { title: "The Notebook", genre: "Romance", rating: 7.9, year: 2004, popularity: 89 },
    { title: "La La Land", genre: "Romance|Drama", rating: 8.0, year: 2016, popularity: 91 },
    { title: "Titanic", genre: "Romance|Drama", rating: 7.9, year: 1997, popularity: 96 },
    { title: "Pride and Prejudice", genre: "Romance|Drama", rating: 7.8, year: 2005, popularity: 84 },
    { title: "The Fault in Our Stars", genre: "Romance|Drama", rating: 7.7, year: 2014, popularity: 83 },
    { title: "Jumanji", genre: "Adventure|Comedy", rating: 7.0, year: 2017, popularity: 80 },
    { title: "Indiana Jones", genre: "Adventure|Action", rating: 8.4, year: 1981, popularity: 94 },
    { title: "The Lord of the Rings", genre: "Adventure|Drama", rating: 8.9, year: 2001, popularity: 97 },
    { title: "Pirates of the Caribbean", genre: "Adventure|Action", rating: 8.0, year: 2003, popularity: 88 },
    { title: "Interstellar", genre: "Sci-Fi|Adventure", rating: 8.6, year: 2014, popularity: 93 },
    { title: "The Martian", genre: "Sci-Fi|Drama", rating: 8.0, year: 2015, popularity: 87 },
    { title: "Inception", genre: "Sci-Fi|Thriller", rating: 8.8, year: 2010, popularity: 95 },
    { title: "Blade Runner 2049", genre: "Sci-Fi|Drama", rating: 8.0, year: 2017, popularity: 85 },
    { title: "The Matrix", genre: "Sci-Fi|Action", rating: 8.7, year: 1999, popularity: 96 },
    { title: "Dumb and Dumber", genre: "Comedy", rating: 7.3, year: 1994, popularity: 79 },
    { title: "Superbad", genre: "Comedy", rating: 7.6, year: 2007, popularity: 81 },
    { title: "The Hangover", genre: "Comedy", rating: 7.7, year: 2009, popularity: 84 },
    { title: "Groundhog Day", genre: "Comedy|Romance", rating: 8.0, year: 1993, popularity: 88 },
    { title: "Shutter Island", genre: "Thriller|Drama", rating: 8.2, year: 2010, popularity: 89 },
    { title: "Gone Girl", genre: "Thriller|Drama", rating: 8.1, year: 2014, popularity: 87 },
    { title: "Se7en", genre: "Thriller|Drama", rating: 8.6, year: 1995, popularity: 91 },
    { title: "The Shawshank Redemption", genre: "Drama", rating: 9.3, year: 1994, popularity: 99 },
    { title: "Forrest Gump", genre: "Drama|Romance", rating: 8.8, year: 1994, popularity: 97 },
    { title: "The Godfather", genre: "Drama", rating: 9.2, year: 1972, popularity: 98 },
    { title: "Schindler's List", genre: "Drama", rating: 9.0, year: 1993, popularity: 95 }
];

// AI Analysis Messages
const aiAnalysisMessages = {
    Action: "Berdasarkan analisis AI, genre Action menunjukkan preferensi Anda terhadap film dengan intensitas tinggi, adegan pertarungan epik, dan alur cerita yang penuh adrenalin.",
    Horror: "AI mendeteksi bahwa Anda menyukai pengalaman sinematik yang menegangkan. Genre Horror menawarkan elemen psikologis dan supernatural yang kompleks.",
    Comedy: "Algoritma AI mengidentifikasi preferensi Anda terhadap hiburan ringan. Film Comedy terpilih memiliki rating humor dan kepuasan penonton tertinggi.",
    Romance: "Sistem AI menganalisis bahwa Anda tertarik pada narasi emosional yang mendalam. Film Romance ini dipilih berdasarkan chemistry karakter dan storyline yang menyentuh.",
    Adventure: "AI mendeteksi kecenderungan Anda terhadap eksplorasi dan petualangan. Film-film ini menawarkan world-building yang luas dan journey yang epic.",
    "Sci-Fi": "Berdasarkan machine learning analysis, genre Sci-Fi menunjukkan minat Anda pada konsep futuristik, teknologi canggih, dan philosophical questions.",
    Thriller: "AI mengidentifikasi preferensi Anda terhadap suspense dan plot twist. Film Thriller terpilih memiliki narrative complexity dan psychological depth tertinggi.",
    Drama: "Algoritma mendeteksi apresiasi Anda terhadap storytelling yang mendalam. Film Drama ini dipilih berdasarkan character development dan emotional impact."
};

// Thinking messages untuk animasi
const thinkingMessages = [
    "Menganalisis preferensi genre...",
    "Memproses database 35+ film...",
    "Menghitung similarity score...",
    "Menerapkan content-based filtering...",
    "Mengoptimalkan rekomendasi...",
    "Finalisasi hasil AI..."
];

// Elemen DOM
const genreSelect = document.getElementById('genre-select');
const recommendBtn = document.getElementById('recommend-btn');
const surpriseBtn = document.getElementById('surprise-btn');
const movieList = document.getElementById('movie-list');
const resultsTitle = document.getElementById('results-title');
const noResults = document.getElementById('no-results');
const aiThinking = document.getElementById('ai-thinking');
const resultsContent = document.getElementById('results-content');
const thinkingText = document.getElementById('thinking-text');
const confidenceFill = document.getElementById('confidence-fill');
const confidencePercentage = document.getElementById('confidence-percentage');
const aiAnalysisText = document.getElementById('ai-analysis-text');
const chatMessages = document.getElementById('chat-messages');

// Loading screen
const loadingScreen = document.getElementById('loading-screen');

// Event Listeners
recommendBtn.addEventListener('click', showRecommendations);
surpriseBtn.addEventListener('click', surpriseMe);

// Fungsi untuk menampilkan rekomendasi dengan AI simulation
async function showRecommendations() {
    const selectedGenre = genreSelect.value;
    
    if (!selectedGenre) {
        addAIMessage("Oops! Sepertinya Anda belum memilih genre. Silakan pilih genre favorit Anda terlebih dahulu! 🎭");
        return;
    }
    
    // Mulai AI thinking animation
    startAIThinking();
    
    // Simulasi AI processing
    await simulateAIProcessing();
    
    // Filter film berdasarkan genre (Enhanced Content-Based Filtering)
    const recommendations = await enhancedFilterMoviesByGenre(selectedGenre);
    
    // Tampilkan hasil
    displayAIResults(recommendations, selectedGenre);
    
    // Add AI response message
    addAIMessage(`Sempurna! Saya telah menganalisis ${recommendations.length} film ${selectedGenre} terbaik untuk Anda. Rekomendasi ini dipersonalisasi berdasarkan rating, popularitas, dan kualitas konten! 🎬✨`);
}

// Fungsi surprise me
async function surpriseMe() {
    const genres = ["Action", "Horror", "Comedy", "Romance", "Adventure", "Sci-Fi", "Thriller", "Drama"];
    const randomGenre = genres[Math.floor(Math.random() * genres.length)];
    
    genreSelect.value = randomGenre;
    
    addAIMessage(`🎲 Surprise! Saya memilih genre ${randomGenre} untuk Anda. Mari lihat rekomendasi yang menarik!`);
    
    // Delay sebentar untuk efek
    setTimeout(() => {
        showRecommendations();
    }, 1000);
}

// Enhanced AI Content-Based Filtering Algorithm
async function enhancedFilterMoviesByGenre(genre) {
    // Step 1: Filter berdasarkan genre
    const filteredMovies = moviesData.filter(movie => {
        return movie.genre.includes(genre);
    });
    
    // Step 2: AI Scoring Algorithm (kombinasi rating, popularity, dan year)
    const scoredMovies = filteredMovies.map(movie => {
        // Normalisasi rating (0-10 scale)
        const ratingScore = movie.rating / 10;
        
        // Normalisasi popularity (0-100 scale)
        const popularityScore = movie.popularity / 100;
        
        // Year recency bonus (film lebih baru dapat bonus kecil)
        const currentYear = new Date().getFullYear();
        const yearScore = Math.min((movie.year - 1970) / (currentYear - 1970), 1);
        
        // AI Composite Score dengan weighted algorithm
        const aiScore = (ratingScore * 0.5) + (popularityScore * 0.3) + (yearScore * 0.2);
        
        return {
            ...movie,
            aiScore: aiScore
        };
    });
    
    // Step 3: Sort berdasarkan AI Score
    const sortedMovies = scoredMovies.sort((a, b) => b.aiScore - a.aiScore);
    
    // Step 4: Ambil top 8 film untuk hasil optimal
    const topMovies = sortedMovies.slice(0, 8);
    
    return topMovies;
}

// Simulasi AI processing dengan thinking messages
async function simulateAIProcessing() {
    for (let i = 0; i < thinkingMessages.length; i++) {
        thinkingText.textContent = thinkingMessages[i];
        await sleep(800); // Delay untuk efek realistis
    }
}

// Fungsi sleep untuk delay
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Start AI thinking animation
function startAIThinking() {
    // Hide previous results
    resultsContent.style.display = 'none';
    noResults.style.display = 'none';
    
    // Show thinking animation
    aiThinking.style.display = 'block';
    
    // Animate button
    recommendBtn.classList.add('loading');
    recommendBtn.querySelector('.btn-text').style.display = 'none';
    recommendBtn.querySelector('.btn-loading').style.display = 'flex';
    
    // Scroll to results section
    document.getElementById('results-section').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

// Display AI results dengan animasi
function displayAIResults(movies, genre) {
    // Hide thinking animation
    aiThinking.style.display = 'none';
    
    // Reset button
    recommendBtn.classList.remove('loading');
    recommendBtn.querySelector('.btn-text').style.display = 'inline';
    recommendBtn.querySelector('.btn-loading').style.display = 'none';
    
    if (movies.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    // Show results
    resultsContent.style.display = 'block';
    
    // Update title
    resultsTitle.textContent = `🤖 AI Rekomendasi: ${genre} Films`;
    
    // Update AI confidence (simulasi berdasarkan jumlah film dan rata-rata rating)
    const avgRating = movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length;
    const confidence = Math.min(Math.round((avgRating / 10) * 100), 98);
    
    confidenceFill.style.width = `${confidence}%`;
    confidencePercentage.textContent = `${confidence}%`;
    
    // Update AI analysis
    aiAnalysisText.textContent = aiAnalysisMessages[genre] || "AI telah menganalisis preferensi Anda dan memilih film-film terbaik berdasarkan multiple parameters.";
    
    // Clear previous results
    movieList.innerHTML = '';
    
    // Create movie cards dengan staggered animation
    movies.forEach((movie, index) => {
        setTimeout(() => {
            const movieCard = createEnhancedMovieCard(movie, index + 1);
            movieList.appendChild(movieCard);
            
            // Animate card entrance
            setTimeout(() => {
                movieCard.style.opacity = '1';
                movieCard.style.transform = 'translateY(0)';
            }, 100);
        }, index * 200);
    });
}

// Create enhanced movie card dengan AI score
function createEnhancedMovieCard(movie, rank) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
    
    // Split genre untuk tampilan
    const genres = movie.genre.split('|');
    const genreTags = genres.map(g => `<span class="genre-tag">${g}</span>`).join('');
    
    // AI Score display
    const aiScorePercentage = Math.round(movie.aiScore * 100);
    
    card.innerHTML = `
        <div class="movie-rank">#${rank}</div>
        <h3 class="movie-title">${movie.title}</h3>
        <div class="movie-info">
            <div class="movie-info-item">
                <span class="info-label">Rating:</span>
                <span class="rating">⭐ ${movie.rating}/10</span>
            </div>
            <div class="movie-info-item">
                <span class="info-label">Tahun:</span>
                <span class="info-value">${movie.year}</span>
            </div>
            <div class="movie-info-item">
                <span class="info-label">AI Score:</span>
                <span class="ai-score">🤖 ${aiScorePercentage}%</span>
            </div>
            <div class="movie-info-item">
                <span class="info-label">Genre:</span>
            </div>
            <div class="genre-tags">
                ${genreTags}
            </div>
        </div>
    `;
    
    return card;
}

// Add AI message to chat
function addAIMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Process step animation
function animateProcessSteps() {
    const steps = document.querySelectorAll('.process-step');
    let currentStep = 0;
    
    setInterval(() => {
        steps.forEach(step => step.classList.remove('active'));
        steps[currentStep].classList.add('active');
        currentStep = (currentStep + 1) % steps.length;
    }, 3000);
}

// Loading screen animation
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
    
    // Start process step animation
    animateProcessSteps();
    
    // Add welcome message
    setTimeout(() => {
        addAIMessage("Selamat datang di CineAI! 🎬 Sistem rekomendasi film berbasis AI yang siap membantu Anda menemukan film terbaik. Pilih genre favorit dan biarkan AI bekerja! ✨");
    }, 2500);
});

// Add CSS for new elements
const additionalCSS = `
.movie-rank {
    position: absolute;
    top: 15px;
    right: 15px;
    background: linear-gradient(135deg, #00d4ff, #00ff88);
    color: #000;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.9rem;
}

.ai-score {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(0, 212, 255, 0.2);
    padding: 6px 12px;
    border-radius: 20px;
    font-weight: 600;
    color: #00d4ff;
    border: 1px solid rgba(0, 212, 255, 0.3);
    font-size: 0.9rem;
}

.ai-btn-primary.loading {
    pointer-events: none;
    opacity: 0.8;
}
`;

// Inject additional CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);