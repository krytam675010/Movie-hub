/* ==========================================================================
   MOVIE HUB - MAIN JAVASCRIPT FILE (script.js)
   Implemented Features:
   1. Featured Hero Image Slider (Next/Prev, Dots, Auto-Play)
   2. Live Search (by title, genre, director, or description)
   3. Category / Genre Filter + Sort Options
   4. Add to Favorites (Watchlist) synced across all pages
   5. Local Storage Persistence (saves Favorites & Dark/Light Theme)
   6. Dark / Light Mode Toggle
   7. Show / Hide Content (Movie Extra Details, FAQ Accordion, Mobile Menu)
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Movie Catalog Data
   -------------------------------------------------------------------------- */
const movies = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    duration: "2h 49m",
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    poster: "images/posters/interstellar.jpg",
    backdrop: "images/backdrops/interstellar-bg.jpg",
    featured: true,
    description:
      "When Earth faces a global crop blight, a team of explorers travels through a wormhole in space to find a new habitable planet for humanity."
  },
  {
    id: 2,
    title: "The Martian",
    year: 2015,
    genre: "Sci-Fi",
    rating: 8.0,
    duration: "2h 24m",
    director: "Ridley Scott",
    cast: "Matt Damon, Chiwetel Ejiofor, Jeff Daniels",
    poster: "images/posters/the-martian.jpg",
    backdrop: "images/backdrops/the-martian-bg.jpg",
    featured: true,
    description:
      "After a fierce dust storm leaves him stranded alone on Mars, astronaut Mark Watney relies on science and ingenuity to survive until rescue."
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    duration: "2h 32m",
    director: "Christopher Nolan",
    cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
    poster: "images/posters/dark-knight.jpg",
    backdrop: "images/backdrops/dark-knight-bg.jpg",
    featured: true,
    description:
      "Batman teams up with Lieutenant Jim Gordon and District Attorney Harvey Dent to dismantle organized crime in Gotham as a mastermind known as the Joker emerges."
  },
  {
    id: 4,
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    genre: "Animation",
    rating: 8.6,
    duration: "2h 20m",
    director: "Joaquim Dos Santos",
    cast: "Shameik Moore, Hailee Steinfeld, Oscar Isaac",
    poster: "images/posters/spider-verse.jpg",
    backdrop: "images/backdrops/spider-verse-bg.jpg",
    featured: true,
    description:
      "Miles Morales catapults across the Multiverse, where he encounters an elite team of Spider-People charged with protecting its very existence."
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    rating: 9.3,
    duration: "2h 22m",
    director: "Frank Darabont",
    cast: "Tim Robbins, Morgan Freeman, Bob Gunton",
    poster: "images/posters/shawshank.jpg",
    featured: false,
    description:
      "Over the course of two decades, two imprisoned men form an unbreakable friendship, finding solace and eventual redemption through acts of common decency."
  },
  {
    id: 6,
    title: "Gladiator",
    year: 2000,
    genre: "Adventure",
    rating: 8.5,
    duration: "2h 35m",
    director: "Ridley Scott",
    cast: "Russell Crowe, Joaquin Phoenix, Oliver Reed",
    poster: "images/posters/gladiator.jpg",
    featured: false,
    description:
      "A betrayed Roman general is forced into the arena as a gladiator, rising through the Colosseum ranks to restore honor to Rome."
  },
  {
    id: 7,
    title: "Spirited Away",
    year: 2001,
    genre: "Animation",
    rating: 8.6,
    duration: "2h 05m",
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    poster: "images/posters/spirited-away.jpg",
    featured: false,
    description:
      "During her family's move to the suburbs, ten-year-old Chihiro wanders into a magical world of spirits and must find the courage to free her parents."
  },
  {
    id: 8,
    title: "Oppenheimer",
    year: 2023,
    genre: "Drama",
    rating: 8.3,
    duration: "3h 00m",
    director: "Christopher Nolan",
    cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
    poster: "images/posters/oppenheimer.jpg",
    featured: false,
    description:
      "A biographical drama chronicling physicist J. Robert Oppenheimer and his leadership of the Los Alamos Laboratory during World War II."
  },
  {
    id: 9,
    title: "Top Gun: Maverick",
    year: 2022,
    genre: "Action",
    rating: 8.2,
    duration: "2h 10m",
    director: "Joseph Kosinski",
    cast: "Tom Cruise, Miles Teller, Jennifer Connelly",
    poster: "images/posters/top-gun-maverick.jpg",
    featured: false,
    description:
      "After more than thirty years as one of the Navy's top aviators, Pete 'Maverick' Mitchell is called back to train a new generation of graduates."
  },
  {
    id: 10,
    title: "Shutter Island",
    year: 2010,
    genre: "Mystery",
    rating: 8.2,
    duration: "2h 18m",
    director: "Martin Scorsese",
    cast: "Leonardo DiCaprio, Mark Ruffalo, Ben Kingsley",
    poster: "images/posters/shutter-island.jpg",
    featured: false,
    description:
      "Two U.S. Marshals travel to a remote, windswept island in 1954 to investigate the mysterious disappearance of a patient from a fortress-like hospital."
  },
  {
    id: 11,
    title: "The Usual Suspects",
    year: 1995,
    genre: "Mystery",
    rating: 8.5,
    duration: "1h 46m",
    director: "Bryan Singer",
    cast: "Kevin Spacey, Gabriel Byrne, Chazz Palminteri",
    poster: "images/posters/usual-suspects.jpg",
    featured: false,
    description:
      "A sole survivor recounts the twisted events leading up to a mysterious dockside heist, pointing toward an elusive mastermind named Keyser Soze."
  },
  {
    id: 12,
    title: "Avatar",
    year: 2009,
    genre: "Adventure",
    rating: 7.9,
    duration: "2h 42m",
    director: "James Cameron",
    cast: "Sam Worthington, Zoe Saldaña, Sigourney Weaver",
    poster: "images/posters/avatar.jpg",
    featured: false,
    description:
      "On the lush alien moon of Pandora, a paraplegic Marine becomes torn between following orders and protecting the world he comes to call home."
  }
];

/* Keys used in browser Local Storage */
const FAVORITES_STORAGE_KEY = "movieHubFavorites";
const THEME_STORAGE_KEY = "movieHubTheme";

/* --------------------------------------------------------------------------
   2. Local Storage & Favorites Helper Functions
   -------------------------------------------------------------------------- */

// Read saved favorite movie IDs from Local Storage
function getFavorites() {
  const savedData = localStorage.getItem(FAVORITES_STORAGE_KEY);
  if (!savedData) {
    return [];
  }
  try {
    return JSON.parse(savedData);
  } catch (error) {
    return [];
  }
}

// Save updated array of favorite movie IDs to Local Storage
function saveFavorites(favoriteIds) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  updateFavoriteBadges();
}

// Check if a movie ID is already in the user's Favorites
function isMovieFavorite(movieId) {
  const favorites = getFavorites();
  return favorites.includes(movieId);
}

// Add or remove a movie ID from Favorites
function toggleFavorite(movieId) {
  let favorites = getFavorites();

  if (favorites.includes(movieId)) {
    // Remove movie ID if it is already saved
    favorites = favorites.filter(function (id) {
      return id !== movieId;
    });
  } else {
    // Add movie ID if it is not saved yet
    favorites.push(movieId);
  }

  saveFavorites(favorites);
  syncAllFavoriteButtons();

  // If the user is currently on favorites.html, re-render the list immediately
  if (document.getElementById("favorites-grid")) {
    renderFavoritesPage();
  }
}

// Update the red Watchlist counter badge in the navigation bar
function updateFavoriteBadges() {
  const count = getFavorites().length;
  const badges = document.querySelectorAll(".fav-badge");
  badges.forEach(function (badge) {
    badge.textContent = count;
  });
}

// Keep all favorite buttons on the current page in sync (cards + hero slider)
function syncAllFavoriteButtons() {
  const buttons = document.querySelectorAll("[data-movie-fav]");
  buttons.forEach(function (button) {
    const movieId = Number(button.getAttribute("data-movie-fav"));
    const saved = isMovieFavorite(movieId);

    if (saved) {
      button.classList.add("saved");
      button.innerHTML = "&#9829; In Watchlist";
    } else {
      button.classList.remove("saved");
      button.innerHTML = "&#9825; Add to Watchlist";
    }
  });
}

/* --------------------------------------------------------------------------
   3. Dark / Light Mode Feature (Saved in Local Storage)
   -------------------------------------------------------------------------- */
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const themeBtn = document.getElementById("theme-toggle");

  // Apply light mode if the user previously chose it
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  updateThemeButtonLabel();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem(THEME_STORAGE_KEY, isLight ? "light" : "dark");
      updateThemeButtonLabel();
    });
  }
}

function updateThemeButtonLabel() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  const isLight = document.body.classList.contains("light-mode");
  if (isLight) {
    themeBtn.innerHTML =
      '<span aria-hidden="true">&#9790;</span> <span class="theme-label">Dark Mode</span>';
  } else {
    themeBtn.innerHTML =
      '<span aria-hidden="true">&#9728;</span> <span class="theme-label">Light Mode</span>';
  }
}

/* --------------------------------------------------------------------------
   4. Mobile Navigation Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
  });
}

/* --------------------------------------------------------------------------
   5. Reusable Movie Card Builder
   -------------------------------------------------------------------------- */
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const saved = isMovieFavorite(movie.id);
  const favClass = saved ? "fav-btn saved" : "fav-btn";
  const favText = saved ? "&#9829; In Watchlist" : "&#9825; Add to Watchlist";

  card.innerHTML = `
    <div class="poster-wrapper">
      <img src="${movie.poster}" alt="${movie.title} movie poster" loading="lazy" />
      <span class="card-rating">&#9733; ${movie.rating.toFixed(1)}</span>
      <span class="card-genre-badge">${movie.genre}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${movie.title}</h3>
      <p class="card-submeta">${movie.year} &bull; ${movie.duration}</p>
      <p class="card-description">${movie.description}</p>

      <div class="card-extra-details">
        <p><strong>Director:</strong> ${movie.director}</p>
        <p><strong>Starring:</strong> ${movie.cast}</p>
      </div>

      <div class="card-actions">
        <button type="button" class="${favClass}" data-movie-fav="${movie.id}">
          ${favText}
        </button>
        <button type="button" class="details-toggle-btn">
          Details
        </button>
      </div>
    </div>
  `;

  // Event listener for "Add to Watchlist" button
  const favButton = card.querySelector(".fav-btn");
  favButton.addEventListener("click", function () {
    toggleFavorite(movie.id);
  });

  // Event listener for "Details" Show / Hide button
  const detailsButton = card.querySelector(".details-toggle-btn");
  const extraDetailsBox = card.querySelector(".card-extra-details");
  detailsButton.addEventListener("click", function () {
    const isOpen = extraDetailsBox.classList.toggle("open");
    detailsButton.textContent = isOpen ? "Hide" : "Details";
  });

  return card;
}

/* --------------------------------------------------------------------------
   6. Home Page: Featured Hero Image Slider & Spotlight Grid
   -------------------------------------------------------------------------- */
function initHomePage() {
  const sliderContainer = document.getElementById("hero-slides");
  const dotsContainer = document.getElementById("slider-dots");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");
  const spotlightGrid = document.getElementById("spotlight-grid");

  // Render Top Rated Spotlight section (4 acclaimed non-slider movies)
  if (spotlightGrid) {
    const spotlightMovies = movies.filter(function (movie) {
      return !movie.featured;
    }).slice(0, 4);

    spotlightMovies.forEach(function (movie) {
      spotlightGrid.appendChild(createMovieCard(movie));
    });
  }

  // Set up Featured Hero Image Slider if present on the page
  if (!sliderContainer || !dotsContainer) return;

  const featuredMovies = movies.filter(function (movie) {
    return movie.featured;
  });

  let currentSlide = 0;
  let autoSlideTimer = null;

  // Build slides and indicator dots dynamically from featured movies
  featuredMovies.forEach(function (movie, index) {
    const saved = isMovieFavorite(movie.id);
    const savedClass = saved ? "btn hero-btn-glass saved" : "btn hero-btn-glass";
    const savedLabel = saved ? "&#9829; In Watchlist" : "&#9825; Add to Watchlist";

    const slide = document.createElement("div");
    slide.className = index === 0 ? "hero-slide active" : "hero-slide";
    slide.innerHTML = `
      <img class="hero-backdrop" src="${movie.backdrop}" alt="${movie.title} scene" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="hero-tag">&#127916; Featured Spotlight &bull; ${movie.genre}</span>
        <h1 class="hero-title">${movie.title}</h1>
        <div class="hero-meta">
          <span class="hero-rating">&#9733; ${movie.rating.toFixed(1)} / 10</span>
          <span class="hero-dot-sep">&bull;</span>
          <span>${movie.year}</span>
          <span class="hero-dot-sep">&bull;</span>
          <span>${movie.duration}</span>
          <span class="hero-dot-sep">&bull;</span>
          <span>Dir. ${movie.director}</span>
        </div>
        <p class="hero-desc">${movie.description}</p>
        <div class="hero-buttons">
          <a href="browse.html" class="btn btn-primary">Explore All Movies &rarr;</a>
          <button type="button" class="${savedClass}" data-movie-fav="${movie.id}">
            ${savedLabel}
          </button>
        </div>
      </div>
    `;

    // Attach Watchlist button click inside the hero slide
    const heroFavBtn = slide.querySelector("[data-movie-fav]");
    heroFavBtn.addEventListener("click", function () {
      toggleFavorite(movie.id);
    });

    sliderContainer.appendChild(slide);

    // Create clickable dot for this slide
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === 0 ? "slider-dot active" : "slider-dot";
    dot.setAttribute("aria-label", "Go to slide " + (index + 1));
    dot.addEventListener("click", function () {
      showSlide(index);
      restartAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });

  const allSlides = sliderContainer.querySelectorAll(".hero-slide");
  const allDots = dotsContainer.querySelectorAll(".slider-dot");

  function showSlide(targetIndex) {
    // Wrap around at both ends of the slider
    if (targetIndex >= allSlides.length) {
      currentSlide = 0;
    } else if (targetIndex < 0) {
      currentSlide = allSlides.length - 1;
    } else {
      currentSlide = targetIndex;
    }

    allSlides.forEach(function (slide, idx) {
      slide.classList.toggle("active", idx === currentSlide);
    });

    allDots.forEach(function (dot, idx) {
      dot.classList.toggle("active", idx === currentSlide);
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(nextSlide, 5000);
  }

  function restartAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide();
      restartAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevSlide();
      restartAutoSlide();
    });
  }

  // Pause auto-sliding while the mouse hovers over the banner
  const heroSliderWrapper = document.getElementById("hero-slider");
  if (heroSliderWrapper) {
    heroSliderWrapper.addEventListener("mouseenter", function () {
      clearInterval(autoSlideTimer);
    });
    heroSliderWrapper.addEventListener("mouseleave", function () {
      startAutoSlide();
    });
  }

  startAutoSlide();
}

/* --------------------------------------------------------------------------
   7. Browse Page: Live Search, Genre Filter & Sort
   -------------------------------------------------------------------------- */
function initBrowsePage() {
  const browseGrid = document.getElementById("browse-grid");
  if (!browseGrid) return;

  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const sortSelect = document.getElementById("sort-select");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resultsCount = document.getElementById("results-count");
  const emptyBrowseState = document.getElementById("browse-empty");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  let activeGenre = "All";
  let searchQuery = "";
  let currentSort = "default";

  // Check if the user clicked a category card from index.html (e.g., browse.html?genre=Sci-Fi)
  const urlParams = new URLSearchParams(window.location.search);
  const genreFromUrl = urlParams.get("genre");
  if (genreFromUrl) {
    activeGenre = genreFromUrl;
    filterButtons.forEach(function (btn) {
      const btnGenre = btn.getAttribute("data-genre");
      btn.classList.toggle("active", btnGenre === activeGenre);
    });
  }

  function renderBrowseMovies() {
    // Step 1: Filter movies by selected Genre AND Search text
    const filtered = movies.filter(function (movie) {
      const matchesGenre = activeGenre === "All" || movie.genre === activeGenre;

      const textToSearch = (
        movie.title +
        " " +
        movie.genre +
        " " +
        movie.director +
        " " +
        movie.description
      ).toLowerCase();

      const matchesSearch = textToSearch.includes(searchQuery.toLowerCase().trim());

      return matchesGenre && matchesSearch;
    });

    // Step 2: Sort a copy of the filtered list
    const sorted = filtered.slice();
    if (currentSort === "rating-desc") {
      sorted.sort(function (a, b) {
        return b.rating - a.rating;
      });
    } else if (currentSort === "year-desc") {
      sorted.sort(function (a, b) {
        return b.year - a.year;
      });
    } else if (currentSort === "title-asc") {
      sorted.sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    // Step 3: Update results count label
    if (resultsCount) {
      const label = sorted.length === 1 ? "1 movie found" : sorted.length + " movies found";
      resultsCount.textContent = label;
    }

    // Step 4: Render movie cards or show empty message
    browseGrid.innerHTML = "";
    if (sorted.length === 0) {
      emptyBrowseState.style.display = "block";
    } else {
      emptyBrowseState.style.display = "none";
      sorted.forEach(function (movie) {
        browseGrid.appendChild(createMovieCard(movie));
      });
    }
  }

  // Live Search listener
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = searchInput.value;
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle("visible", searchQuery.length > 0);
      }
      renderBrowseMovies();
    });
  }

  // Clear Search ("X") button
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.classList.remove("visible");
      searchInput.focus();
      renderBrowseMovies();
    });
  }

  // Genre Filter buttons
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeGenre = button.getAttribute("data-genre");

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      renderBrowseMovies();
    });
  });

  // Sort dropdown
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      currentSort = sortSelect.value;
      renderBrowseMovies();
    });
  }

  // Reset All Filters button inside empty state
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", function () {
      activeGenre = "All";
      searchQuery = "";
      currentSort = "default";

      if (searchInput) searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.classList.remove("visible");
      if (sortSelect) sortSelect.value = "default";

      filterButtons.forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-genre") === "All");
      });

      renderBrowseMovies();
    });
  }

  // Initial render when Browse page loads
  renderBrowseMovies();
}

/* --------------------------------------------------------------------------
   8. Favorites / Watchlist Page (Loaded from Local Storage)
   -------------------------------------------------------------------------- */
function renderFavoritesPage() {
  const favoritesGrid = document.getElementById("favorites-grid");
  if (!favoritesGrid) return;

  const emptyFavoritesState = document.getElementById("favorites-empty");
  const favoritesToolbar = document.getElementById("favorites-toolbar");
  const favoritesSummary = document.getElementById("favorites-summary");

  const favoriteIds = getFavorites();
  const savedMovies = movies.filter(function (movie) {
    return favoriteIds.includes(movie.id);
  });

  favoritesGrid.innerHTML = "";

  if (savedMovies.length === 0) {
    if (emptyFavoritesState) emptyFavoritesState.style.display = "block";
    if (favoritesToolbar) favoritesToolbar.style.display = "none";
  } else {
    if (emptyFavoritesState) emptyFavoritesState.style.display = "none";
    if (favoritesToolbar) favoritesToolbar.style.display = "flex";
    if (favoritesSummary) {
      favoritesSummary.textContent =
        savedMovies.length === 1
          ? "You have 1 movie saved in your watchlist"
          : "You have " + savedMovies.length + " movies saved in your watchlist";
    }

    savedMovies.forEach(function (movie) {
      favoritesGrid.appendChild(createMovieCard(movie));
    });
  }
}

function initFavoritesPage() {
  const clearAllBtn = document.getElementById("clear-favorites-btn");
  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", function () {
      saveFavorites([]);
      renderFavoritesPage();
    });
  }

  renderFavoritesPage();
}

/* --------------------------------------------------------------------------
   9. About Page: FAQ Accordion (Show / Hide Feature)
   -------------------------------------------------------------------------- */
function initAboutFaq() {
  const faqItems = document.querySelectorAll(".faq-item");
  if (faqItems.length === 0) return;

  faqItems.forEach(function (item) {
    const questionBtn = item.querySelector(".faq-question");
    questionBtn.addEventListener("click", function () {
      item.classList.toggle("open");
    });
  });
}

/* --------------------------------------------------------------------------
   10. Initialize All Features When DOM Loads
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  initMobileMenu();
  updateFavoriteBadges();
  initHomePage();
  initBrowsePage();
  initFavoritesPage();
  initAboutFaq();
});
