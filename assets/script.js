// =================================
// BLOG POSTS DATA
// =================================

const blogPosts = [
  {
    id: 1,
    title: "Simple 10-Minute Workouts You Can Do at Home",
    category: "Workout",
    excerpt: "Get fit without leaving your house! Discover quick and effective exercises perfect for busy schedules.",
    image: "https://source.unsplash.com/800x600/?home-workout,fitness",
    readTime: "5 min read",
    slug: "posts/post-1.html"
  },
  {
    id: 2,
    title: "Beginner Workout Plan for Weight Loss",
    category: "Weight Loss",
    excerpt: "Start your fitness journey with this comprehensive beginner-friendly plan designed for sustainable weight loss.",
    image: "https://source.unsplash.com/800x600/?weight-loss,exercise",
    readTime: "7 min read",
    slug: "posts/post-2.html"
  },
  {
    id: 3,
    title: "Health Benefits of Walking Every Day",
    category: "Daily Habits",
    excerpt: "Walking is one of the simplest yet most powerful exercises. Learn how daily walks transform your health.",
    image: "https://source.unsplash.com/800x600/?walking,health",
    readTime: "6 min read",
    slug: "posts/post-3.html"
  },
  {
    id: 4,
    title: "7 Easy Morning Stretches to Improve Flexibility",
    category: "Flexibility",
    excerpt: "Wake up your body with these gentle stretches that improve flexibility and reduce stiffness.",
    image: "https://source.unsplash.com/800x600/?stretching,morning",
    readTime: "5 min read",
    slug: "posts/post-4.html"
  },
  {
    id: 5,
    title: "Home Workout Guide: No Equipment Needed",
    category: "Workout",
    excerpt: "Build strength and endurance without any equipment using just your body weight and creativity.",
    image: "https://source.unsplash.com/800x600/?bodyweight-workout",
    readTime: "8 min read",
    slug: "posts/post-5.html"
  },
  {
    id: 6,
    title: "A Simple Diet Plan for Busy People",
    category: "Nutrition",
    excerpt: "Eating healthy doesn't have to be complicated. Follow this practical diet plan for busy lifestyles.",
    image: "https://source.unsplash.com/800x600/?healthy-food,meal",
    readTime: "6 min read",
    slug: "posts/post-6.html"
  },
  {
    id: 7,
    title: "Desk Exercises to Stay Active at Work",
    category: "Daily Habits",
    excerpt: "Combat the sedentary office lifestyle with these simple exercises you can do at your desk.",
    image: "https://source.unsplash.com/800x600/?office,exercise",
    readTime: "5 min read",
    slug: "posts/post-7.html"
  },
  {
    id: 8,
    title: "Protein 101: Best Sources for Everyday Fitness",
    category: "Nutrition",
    excerpt: "Understanding protein and choosing the right sources to fuel your fitness journey effectively.",
    image: "https://source.unsplash.com/800x600/?protein,food",
    readTime: "7 min read",
    slug: "posts/post-8.html"
  },
  {
    id: 9,
    title: "How to Build a Daily Fitness Habit",
    category: "Daily Habits",
    excerpt: "Transform your life by building sustainable fitness habits that stick. Learn the psychology behind lasting change.",
    image: "https://source.unsplash.com/800x600/?fitness-habit,routine",
    readTime: "6 min read",
    slug: "posts/post-9.html"
  },
  {
    id: 10,
    title: "The Best Warm-Up Routine Before Exercise",
    category: "Workout",
    excerpt: "Prepare your body for exercise with this essential warm-up routine that prevents injury and improves performance.",
    image: "https://source.unsplash.com/800x600/?warm-up,exercise",
    readTime: "5 min read",
    slug: "posts/post-10.html"
  },
  {
    id: 11,
    title: "Healthy Snacks That Support Weight Loss",
    category: "Weight Loss",
    excerpt: "Satisfy cravings without derailing your weight loss goals with these nutritious and delicious snack options.",
    image: "https://source.unsplash.com/800x600/?healthy-snacks",
    readTime: "6 min read",
    slug: "posts/post-11.html"
  },
  {
    id: 12,
    title: "The Importance of Drinking Water During Workouts",
    category: "Nutrition",
    excerpt: "Stay hydrated and maximize your workout performance by understanding proper hydration strategies.",
    image: "https://source.unsplash.com/800x600/?water,hydration",
    readTime: "5 min read",
    slug: "posts/post-12.html"
  }
];

// =================================
// DARK MODE TOGGLE
// =================================

function initThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  const htmlElement = document.documentElement;
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  htmlElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }
}

// =================================
// MOBILE MENU TOGGLE
// =================================

function initMobileMenu() {
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileToggle.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
  }
}

// =================================
// BACK TO TOP BUTTON
// =================================

function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// =================================
// SEARCH FUNCTIONALITY
// =================================

function initSearch() {
  const searchInput = document.getElementById('searchInput');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      filterPosts(searchTerm, currentCategory);
    });
  }
}

// =================================
// CATEGORY FILTER
// =================================

let currentCategory = 'All';

function initCategoryFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      btn.classList.add('active');
      
      // Get category and filter posts
      currentCategory = btn.dataset.category;
      const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
      filterPosts(searchTerm, currentCategory);
    });
  });
}

// =================================
// FILTER POSTS
// =================================

function filterPosts(searchTerm, category) {
  let filteredPosts = blogPosts;
  
  // Filter by category
  if (category && category !== 'All') {
    filteredPosts = filteredPosts.filter(post => post.category === category);
  }
  
  // Filter by search term
  if (searchTerm) {
    filteredPosts = filteredPosts.filter(post =>
      post.title.toLowerCase().includes(searchTerm) ||
      post.excerpt.toLowerCase().includes(searchTerm) ||
      post.category.toLowerCase().includes(searchTerm)
    );
  }
  
  renderBlogPosts(filteredPosts);
}

// =================================
// RENDER BLOG POSTS
// =================================

function renderBlogPosts(posts, page = 1, postsPerPage = 9) {
  const blogGrid = document.querySelector('.blog-grid');
  
  if (!blogGrid) return;
  
  // Calculate pagination
  const startIndex = (page - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const paginatedPosts = posts.slice(startIndex, endIndex);
  
  // Clear existing posts
  blogGrid.innerHTML = '';
  
  // Render posts
  if (paginatedPosts.length === 0) {
    blogGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No posts found matching your criteria.</p>';
    return;
  }
  
  paginatedPosts.forEach(post => {
    const postCard = createBlogCard(post);
    blogGrid.appendChild(postCard);
  });
  
  // Update pagination if it exists
  const paginationContainer = document.querySelector('.pagination');
  if (paginationContainer && posts.length > postsPerPage) {
    renderPagination(posts.length, page, postsPerPage);
  }
}

// =================================
// CREATE BLOG CARD
// =================================

function createBlogCard(post) {
  const card = document.createElement('div');
  card.className = 'blog-card fade-in';
  card.onclick = () => window.location.href = post.slug;
  
  card.innerHTML = `
    <img src="${post.image}" alt="${post.title}" class="blog-card-image">
    <div class="blog-card-content">
      <span class="blog-card-category">${post.category}</span>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <div class="blog-card-meta">
        <span class="reading-time">📖 ${post.readTime}</span>
        <a href="${post.slug}" class="read-more">Read More →</a>
      </div>
    </div>
  `;
  
  return card;
}

// =================================
// PAGINATION
// =================================

let currentPage = 1;
let currentPosts = blogPosts;

function renderPagination(totalPosts, page, postsPerPage) {
  const paginationContainer = document.querySelector('.pagination');
  
  if (!paginationContainer) return;
  
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  
  paginationContainer.innerHTML = '';
  
  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.textContent = '← Previous';
  prevBtn.disabled = page === 1;
  prevBtn.onclick = () => {
    currentPage--;
    renderBlogPosts(currentPosts, currentPage, postsPerPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  paginationContainer.appendChild(prevBtn);
  
  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      const pageBtn = document.createElement('button');
      pageBtn.textContent = i;
      pageBtn.className = i === page ? 'active' : '';
      pageBtn.onclick = () => {
        currentPage = i;
        renderBlogPosts(currentPosts, currentPage, postsPerPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      paginationContainer.appendChild(pageBtn);
    } else if (i === page - 2 || i === page + 2) {
      const dots = document.createElement('span');
      dots.textContent = '...';
      dots.style.padding = '0.6rem 0.5rem';
      paginationContainer.appendChild(dots);
    }
  }
  
  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.textContent = 'Next →';
  nextBtn.disabled = page === totalPages;
  nextBtn.onclick = () => {
    currentPage++;
    renderBlogPosts(currentPosts, currentPage, postsPerPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  paginationContainer.appendChild(nextBtn);
}

// =================================
// SHARE FUNCTIONALITY
// =================================

function initShareButtons() {
  const shareButtons = document.querySelectorAll('.share-btn');
  
  shareButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const platform = btn.dataset.platform;
      const url = window.location.href;
      const title = document.querySelector('h1')?.textContent || 'Fitness Tips & Home Workouts';
      
      let shareUrl;
      
      switch (platform) {
        case 'twitter':
          shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
          break;
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
          break;
        case 'linkedin':
          shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
          break;
        case 'copy':
          navigator.clipboard.writeText(url).then(() => {
            const originalText = btn.innerHTML;
            btn.innerHTML = '✓ Copied!';
            setTimeout(() => {
              btn.innerHTML = originalText;
            }, 2000);
          });
          return;
      }
      
      if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
      }
    });
  });
}

// =================================
// READING TIME CALCULATION
// =================================

function calculateReadingTime() {
  const postContent = document.querySelector('.post-content');
  const readingTimeElement = document.querySelector('.reading-time');
  
  if (postContent && readingTimeElement) {
    const text = postContent.textContent;
    const wordsPerMinute = 200;
    const wordCount = text.trim().split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    
    readingTimeElement.textContent = `📖 ${readingTime} min read`;
  }
}

// =================================
// LOAD RELATED POSTS
// =================================

function loadRelatedPosts(currentPostId, category) {
  const relatedPostsGrid = document.querySelector('.related-posts .blog-grid');
  
  if (!relatedPostsGrid) return;
  
  // Get posts from same category, excluding current post
  const relatedPosts = blogPosts
    .filter(post => post.category === category && post.id !== currentPostId)
    .slice(0, 3);
  
  // If not enough posts in same category, add random posts
  if (relatedPosts.length < 3) {
    const additionalPosts = blogPosts
      .filter(post => post.id !== currentPostId && !relatedPosts.includes(post))
      .slice(0, 3 - relatedPosts.length);
    relatedPosts.push(...additionalPosts);
  }
  
  relatedPostsGrid.innerHTML = '';
  relatedPosts.forEach(post => {
    const postCard = createBlogCard(post);
    relatedPostsGrid.appendChild(postCard);
  });
}

// =================================
// CONTACT FORM HANDLER
// =================================

function initContactForm() {
  const contactForm = document.querySelector('.contact-form form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form values
      const name = contactForm.querySelector('#name').value;
      const email = contactForm.querySelector('#email').value;
      const message = contactForm.querySelector('#message').value;
      
      // Simple validation
      if (name && email && message) {
        alert(`Thank you for your message, ${name}! We'll get back to you soon at ${email}.`);
        contactForm.reset();
      } else {
        alert('Please fill in all fields.');
      }
    });
  }
}

// =================================
// SET ACTIVE NAV LINK
// =================================

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// =================================
// INITIALIZE ON PAGE LOAD
// =================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initThemeToggle();
  initMobileMenu();
  initBackToTop();
  initSearch();
  initCategoryFilter();
  initShareButtons();
  initContactForm();
  setActiveNavLink();
  calculateReadingTime();
  
  // Render blog posts on homepage and blog page
  const blogGrid = document.querySelector('.blog-grid');
  if (blogGrid) {
    const isHomePage = window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname === '';
    
    if (isHomePage) {
      // Show latest 6 posts on homepage
      renderBlogPosts(blogPosts, 1, 6);
    } else {
      // Show all posts with pagination on blog page
      currentPosts = blogPosts;
      renderBlogPosts(blogPosts, 1, 9);
    }
  }
  
  // Add smooth scroll to all internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// =================================
// EXPORT FOR BLOG POSTS PAGES
// =================================

if (typeof window !== 'undefined') {
  window.blogPosts = blogPosts;
  window.loadRelatedPosts = loadRelatedPosts;
}
