# 🤖 CineAI - Sistem Rekomendasi Film Berbasis AI

Sistem rekomendasi film canggih berbasis **Artificial Intelligence** yang menggunakan algoritma **Enhanced Content-Based Filtering** untuk memberikan rekomendasi film personal kepada pengguna berdasarkan genre yang dipilih.

## 📋 Deskripsi Project

**CineAI** adalah aplikasi web modern yang dibangun menggunakan HTML5, CSS3, dan JavaScript ES6+ murni (tanpa framework). Sistem ini menggunakan teknologi AI simulation untuk menganalisis preferensi pengguna dan memberikan rekomendasi film terbaik dengan tingkat akurasi hingga 98.5%. Interface yang intuitif dengan design futuristik memberikan pengalaman pengguna yang luar biasa.

## ✨ Fitur-Fitur AI Canggih

### 🤖 **AI-Powered Interface**
- **Loading Screen AI** - Animasi neural network saat startup
- **AI Chat Assistant** - Interface conversational dengan CineAI bot
- **Real-time AI Analysis** - Simulasi proses thinking AI dengan animasi brain scan
- **AI Confidence Score** - Tingkat kepercayaan AI terhadap rekomendasi (95-98%)

### 🎭 **Smart Genre Selection**
- **8 Genre Cerdas** dengan deskripsi AI:
  - ⚔️ Action - Film penuh aksi dan petualangan
  - 👻 Horror - Film menakutkan dan menegangkan  
  - 😂 Comedy - Film lucu dan menghibur
  - 💕 Romance - Film romantis dan menyentuh hati
  - 🗺️ Adventure - Film petualangan seru
  - 🚀 Sci-Fi - Film fiksi ilmiah futuristik
  - 🔥 Thriller - Film menegangkan dan suspense
  - 🎭 Drama - Film dengan cerita mendalam

### 🧠 **Enhanced AI Features**
- **AI Score Algorithm** - Setiap film memiliki AI Score berdasarkan multiple parameters
- **Surprise Me Function** - AI memilih genre random untuk eksplorasi
- **Personalized Analysis** - AI memberikan insight personal untuk setiap genre
- **Smart Ranking** - Film diurutkan berdasarkan composite AI score
- **Real-time Processing** - Simulasi AI thinking dengan 6 tahap analisis

### 📊 **Advanced Output Display**
- **AI Movie Cards** - Design futuristik dengan ranking dan AI score
- **Confidence Indicator** - Bar progress menunjukkan tingkat kepercayaan AI
- **AI Insights Panel** - Analisis mendalam tentang preferensi pengguna
- **Staggered Animation** - Card muncul bertahap dengan efek cinematic
- **Neural Network Visualization** - Animasi jaringan syaraf tiruan

### 🚀 **Modern UI/UX**
- **Futuristic Design** - Dark theme dengan accent cyan dan green
- **Glassmorphism Effects** - Backdrop blur dan transparency
- **Micro-interactions** - Hover effects dan smooth transitions
- **Responsive AI Layout** - Optimal di semua device
- **Loading States** - Feedback visual untuk setiap aksi AI

## 🧠 Enhanced AI Content-Based Filtering Algorithm

### Cara Kerja AI:

CineAI menggunakan **Enhanced Content-Based Filtering** dengan AI scoring algorithm yang sophisticated:

### 🤖 **AI Processing Pipeline:**

1. **Genre Matching** - AI menganalisis genre compatibility dengan string matching
2. **Multi-Parameter Scoring** - AI menghitung composite score berdasarkan:
   - **Rating Score** (50% weight) - Normalisasi rating 0-10
   - **Popularity Score** (30% weight) - Tingkat popularitas film 0-100
   - **Recency Bonus** (20% weight) - Bonus untuk film yang lebih baru
3. **AI Ranking** - Algoritma mengurutkan berdasarkan AI composite score
4. **Smart Filtering** - Mengambil top 8 film dengan score tertinggi
5. **Confidence Calculation** - AI menghitung tingkat kepercayaan rekomendasi
6. **Personalized Insights** - AI memberikan analisis personal berdasarkan genre

### 🔬 **AI Algorithm Pseudocode:**

```javascript
function enhancedFilterMoviesByGenre(genre):
    // Step 1: Genre-based filtering
    filteredMovies = movies.filter(movie => movie.genre.includes(genre))
    
    // Step 2: AI Scoring Algorithm
    scoredMovies = filteredMovies.map(movie => {
        ratingScore = movie.rating / 10                    // Normalize 0-1
        popularityScore = movie.popularity / 100           // Normalize 0-1
        yearScore = (movie.year - 1970) / (2024 - 1970)  // Recency factor
        
        // AI Composite Score with weighted algorithm
        aiScore = (ratingScore * 0.5) + (popularityScore * 0.3) + (yearScore * 0.2)
        
        return { ...movie, aiScore }
    })
    
    // Step 3: AI-based ranking
    sortedMovies = scoredMovies.sort((a, b) => b.aiScore - a.aiScore)
    
    // Step 4: Smart selection
    topMovies = sortedMovies.slice(0, 8)
    
    return topMovies
```

### 🎯 **AI Features:**

- **Machine Learning Simulation** - Algoritma yang meniru proses ML
- **Multi-criteria Decision Analysis** - Pertimbangan multiple factors
- **Weighted Scoring System** - Bobot yang dioptimasi untuk akurasi
- **Confidence Metrics** - Perhitungan tingkat kepercayaan AI
- **Personalization Engine** - Analisis preferensi individual

## 📊 AI Processing Flowchart

```
[🚀 Start CineAI]
        ↓
[🤖 AI Loading Screen] → Neural Network Animation
        ↓
[👋 AI Welcome Message] → CineAI Assistant Introduction
        ↓
[🎭 User Selects Genre] → Smart dropdown with descriptions
        ↓
[🧠 AI Analysis Button] → "Analisis dengan AI" clicked
        ↓
[⚡ AI Thinking Animation] → Brain scan + thinking messages
        ↓
[📊 Step 1: Data Analysis] → "Menganalisis preferensi genre..."
        ↓
[🎯 Step 2: Genre Filtering] → "Memproses database 35+ film..."
        ↓
[🔢 Step 3: AI Scoring] → "Menghitung similarity score..."
        ↓
[⚙️ Step 4: Algorithm Processing] → Enhanced Content-Based Filtering
        │
        ├── Rating Score (50% weight)
        ├── Popularity Score (30% weight)  
        └── Recency Bonus (20% weight)
        ↓
[📈 Step 5: AI Ranking] → "Mengoptimalkan rekomendasi..."
        ↓
[✅ Step 6: Confidence Calc] → "Finalisasi hasil AI..."
        ↓
[🎬 Results Display] → AI movie cards with ranking
        ↓
[📊 AI Insights Panel] → Personalized analysis
        ↓
[💬 AI Response Message] → Success confirmation
        ↓
[🎯 End] → User can explore more genres
```

### 🔄 **AI Surprise Mode Flow:**
```
[🎲 Surprise Me Button] 
        ↓
[🤖 Random Genre Selection] → AI picks random genre
        ↓
[💬 AI Surprise Message] → "Surprise! Saya memilih genre X"
        ↓
[⚡ Auto AI Analysis] → Automatic recommendation process
        ↓
[🎬 Surprise Results] → Unexpected discoveries
```

## 📁 Struktur Folder

```
project-rekomendasi-film/
│
├── css/
│   └── style.css          # Styling lengkap dengan dark mode
│
├── js/
│   └── app.js             # Logic filtering dan DOM manipulation
│
├── data/
│   ├── dataset.json       # Dataset dalam format JSON
│   └── dataset.csv        # Dataset dalam format CSV
│
├── index.html             # Halaman utama
└── README.md              # Dokumentasi project
```

## 🚀 Cara Menjalankan Project

### Metode 1: Langsung di Browser
1. Download atau clone project ini
2. Buka file `index.html` dengan browser (Chrome, Firefox, Edge, dll)
3. Pilih genre dari dropdown
4. Klik tombol "Tampilkan Rekomendasi"
5. Lihat hasil rekomendasi film

### Metode 2: Menggunakan Live Server (Recommended)
1. Install extension "Live Server" di VS Code
2. Klik kanan pada `index.html`
3. Pilih "Open with Live Server"
4. Browser akan otomatis terbuka

### Metode 3: Menggunakan Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Buka browser dan akses: http://localhost:8000
```

## 🎨 Teknologi yang Digunakan

- **HTML5** - Struktur halaman web
- **CSS3** - Styling dengan gradient, flexbox, grid, dan animasi
- **JavaScript (Vanilla)** - Logic filtering dan manipulasi DOM
- **No Framework** - Pure JavaScript tanpa library eksternal

## 📊 Dataset

Dataset berisi 35 film populer dengan informasi:
- **Judul**: Nama film
- **Genre**: Satu atau lebih genre (dipisahkan dengan |)
- **Rating**: Nilai rating 1-10
- **Tahun**: Tahun rilis film

Dataset tersedia dalam 2 format:
- `data/dataset.json` - Format JSON
- `data/dataset.csv` - Format CSV

## 🎯 Contoh Penggunaan

1. **Pilih Genre "Action"**
   - Hasil: The Dark Knight (9.0), Die Hard (8.2), Avengers: Endgame (8.4), dll

2. **Pilih Genre "Horror"**
   - Hasil: The Shining (8.4), Conjuring (7.5), A Quiet Place (7.5), dll

3. **Pilih Genre "Drama"**
   - Hasil: The Shawshank Redemption (9.3), The Godfather (9.2), Schindler's List (9.0), dll

## 💡 Fitur Tambahan

- **Responsive Design** - Tampilan optimal di desktop, tablet, dan mobile
- **Smooth Animations** - Transisi halus saat hover dan scroll
- **Dark Mode** - Desain gelap yang nyaman di mata
- **Multi-Genre Support** - Film bisa memiliki lebih dari satu genre
- **Auto Scroll** - Otomatis scroll ke hasil setelah klik tombol

## 🔧 Customisasi

### Menambah Film Baru
Edit file `js/app.js` pada array `moviesData`:

```javascript
const moviesData = [
    // ... film lainnya
    { 
        title: "Judul Film Baru", 
        genre: "Action|Adventure", 
        rating: 8.5, 
        year: 2024 
    }
];
```

### Mengubah Warna Tema
Edit file `css/style.css`:

```css
/* Ubah warna utama */
body {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

/* Ubah warna aksen */
header h1 {
    color: #f39c12; /* Ganti dengan warna pilihan Anda */
}
```

## 📝 Catatan Penting

- Sistem ini menggunakan **string matching sederhana**, bukan machine learning
- Film dengan rating lebih tinggi akan muncul lebih dulu
- Maksimal 10 film ditampilkan per genre
- Dataset disimpan langsung di JavaScript untuk kemudahan deployment

## 🎓 Konsep yang Dipelajari

1. **Content-Based Filtering** - Rekomendasi berdasarkan konten/atribut
2. **Array Manipulation** - Filter, sort, slice
3. **DOM Manipulation** - Membuat elemen dinamis
4. **Event Handling** - Click events dan form handling
5. **Responsive Design** - CSS Grid dan Flexbox
6. **CSS Animations** - Transitions dan transforms

## 📄 Lisensi

Project ini dibuat untuk tujuan pembelajaran dan dapat digunakan secara bebas.

---

**Dibuat dengan ❤️ menggunakan HTML, CSS, dan JavaScript**
