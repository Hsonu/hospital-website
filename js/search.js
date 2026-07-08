/* 
   PREMIUM HOSPITAL & DIAGNOSTIC CENTER SEARCH FILTER JS
   Author: Antigravity AI
   Version: 1.0.0
*/

document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the tests page
    const testsContainer = document.getElementById('tests-grid');
    const searchInput = document.getElementById('test-search-input');
    const categoryButtons = document.querySelectorAll('.filter-btn');

    // Header search redirect handler
    handleHeaderSearch();

    if (!testsContainer) return;

    // Load URL search parameters if any (e.g. ?q=blood)
    const urlParams = new URLSearchParams(window.location.search);
    const queryParam = urlParams.get('q');
    const categoryParam = urlParams.get('category');

    if (searchInput && queryParam) {
        searchInput.value = queryParam;
    }

    if (categoryParam) {
        categoryButtons.forEach(btn => {
            if (btn.getAttribute('data-category').toLowerCase() === categoryParam.toLowerCase()) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Main Filter Logic
    function filterTests() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const activeBtn = document.querySelector('.filter-btn.active');
        const category = activeBtn ? activeBtn.getAttribute('data-category') : 'all';

        const testCards = testsContainer.querySelectorAll('.test-card-item');
        let visibleCount = 0;

        testCards.forEach(card => {
            const name = card.querySelector('.test-name').innerText.toLowerCase();
            const desc = card.querySelector('.test-desc').innerText.toLowerCase();
            const cardCategory = card.getAttribute('data-category');

            const matchesSearch = name.includes(query) || desc.includes(query);
            const matchesCategory = category === 'all' || cardCategory === category;

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                // Add fade-in animation
                card.classList.add('animate-fade');
                visibleCount++;
            } else {
                card.style.display = 'none';
                card.classList.remove('animate-fade');
            }
        });

        // Show/Hide "No Results Found" message
        let noResultsMsg = document.getElementById('no-results-message');
        if (visibleCount === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'no-results-message';
                noResultsMsg.setAttribute('style', 'text-align: center; grid-column: 1 / -1; padding: 40px; color: var(--text-secondary);');
                noResultsMsg.innerHTML = `
                    <div style="font-size: 3rem; margin-bottom: 16px;">🔍</div>
                    <h3>No Tests Found</h3>
                    <p style="margin-top: 8px;">Try adjusting your keywords or selecting another category.</p>
                `;
                testsContainer.appendChild(noResultsMsg);
            }
            noResultsMsg.style.display = 'block';
        } else if (noResultsMsg) {
            noResultsMsg.style.display = 'none';
        }
    }

    // Event Listeners for Filters
    if (searchInput) {
        searchInput.addEventListener('input', filterTests);
    }

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterTests();
        });
    });

    // Run filter on initial load in case URL params exist
    filterTests();
});

// Helper for navbar search redirection
function handleHeaderSearch() {
    const headerSearchForms = document.querySelectorAll('.header-search-form');
    headerSearchForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            if (input && input.value.trim() !== '') {
                window.location.href = `tests.html?q=${encodeURIComponent(input.value.trim())}`;
            }
        });
    });
}
