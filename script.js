// Sample Data
const books = [
    { title: "Project Hail Mary", author: "Andy Weir", category: "Sci-Fi", owned: true, img: "https://covers.openlibrary.org/b/id/10534262-L.jpg" },
    { title: "Atomic Habits", author: "James Clear", category: "Self-Help", owned: true, img: "https://covers.openlibrary.org/b/id/12884145-L.jpg" },
    { title: "Dune", author: "Frank Herbert", category: "Sci-Fi", owned: false, img: "https://covers.openlibrary.org/b/id/10427303-L.jpg" },
];

// Initialize Lucide Icons
lucide.createIcons();

// Navigation Logic
function showView(viewId) {
    // Hide all views
    document.querySelectorAll('#app-content > section').forEach(section => {
        section.classList.add('hidden');
    });
    // Show selected
    document.getElementById(`view-${viewId}`).classList.remove('hidden');
    
    // Update Nav UI
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.replace('text-indigo-600', 'text-slate-400');
    });
    event.currentTarget.classList.replace('text-slate-400', 'text-indigo-600');
}

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const icon = themeBtn.querySelector('i');
    if (document.documentElement.classList.contains('dark')) {
        icon.setAttribute('data-lucide', 'sun');
    } else {
        icon.setAttribute('data-lucide', 'moon');
    }
    lucide.createIcons();
});

// Mock Auth
function hideAuth() {
    document.getElementById('auth-page').style.display = 'none';
}

// Mock Scanner
function toggleScanner() {
    const modal = document.getElementById('scanner-modal');
    modal.classList.toggle('hidden');
}

// Render Library
function renderLibrary() {
    const container = document.getElementById('book-list');
    container.innerHTML = books.map(book => `
        <div class="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800">
            <div class="h-48 bg-slate-200 dark:bg-slate-800 relative">
                <img src="${book.img}" class="w-full h-full object-cover" alt="${book.title}">
                <span class="absolute top-2 right-2 px-2 py-1 text-[10px] font-bold rounded ${book.owned ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}">
                    ${book.owned ? 'OWNED' : 'WISHLIST'}
                </span>
            </div>
            <div class="p-3">
                <h4 class="font-bold text-sm truncate">${book.title}</h4>
                <p class="text-xs text-slate-500">${book.author}</p>
            </div>
        </div>
    `).join('');
}

// Init
renderLibrary();