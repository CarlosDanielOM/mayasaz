// MayasAZ Landing Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu toggle with smooth animation
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-xl';
            } else {
                icon.className = 'fas fa-times text-xl';
            }
        });
    }
    
    // Smooth scrolling for navigation links with requestAnimationFrame
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                // Use requestAnimationFrame for smoother scrolling
                requestAnimationFrame(() => {
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                });
                
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const icon = mobileMenuButton.querySelector('i');
                    icon.className = 'fas fa-bars text-xl';
                }
            }
        });
    });
    
    // Enhanced navbar background change on scroll with requestAnimationFrame
    const navbar = document.querySelector('nav');
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.classList.remove('bg-white/90');
            navbar.classList.add('bg-white');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.add('bg-white/90');
            navbar.classList.remove('bg-white');
        }
        lastScrollY = window.scrollY;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });
    
    // Form handling
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    }
    
    // Form validation and submission
    function handleFormSubmission(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Add loading state
        submitButton.classList.add('loading');
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Remove loading state
            submitButton.classList.remove('loading');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            form.reset();
        }, 2000);
    }
    
    // Enhanced success message display with smooth animation
    function showSuccessMessage() {
        const successMessage = document.createElement('div');
        successMessage.className = 'fixed top-20 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg z-50 success-message';
        successMessage.style.opacity = '0';
        successMessage.style.transform = 'translateY(-20px) scale(0.95)';
        successMessage.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-3 text-xl"></i>
                <div>
                    <h4 class="font-semibold">Quote Request Sent!</h4>
                    <p class="text-sm">We'll contact you within 24 hours.</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(successMessage);
        
        // Smooth fade-in animation
        requestAnimationFrame(() => {
            successMessage.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            successMessage.style.opacity = '1';
            successMessage.style.transform = 'translateY(0) scale(1)';
        });
        
        // Remove message after 5 seconds with smooth fade-out
        setTimeout(() => {
            successMessage.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            successMessage.style.opacity = '0';
            successMessage.style.transform = 'translateY(-20px) scale(0.95)';
            setTimeout(() => {
                successMessage.remove();
            }, 300);
        }, 5000);
    }
    
    // Enhanced Intersection Observer for animations with better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    // Handle new reveal animations
                    if (entry.target.classList.contains('reveal')) {
                        entry.target.classList.add('show');
                    } else {
                        // Handle legacy animations
                        entry.target.classList.add('animate-fade-in-up');
                    }
                });
            }
        });
    }, observerOptions);
    
    // Observe elements for animation with staggered delays
    const animateElements = document.querySelectorAll('.service-card, .gallery-item, .team-member, .reveal');
    animateElements.forEach((el, index) => {
        // Add stagger delay classes
        if (index < 6) {
            el.classList.add(`animate-stagger-${index + 1}`);
        }
        observer.observe(el);
    });
    
    // Enhanced reveal animations for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    const reveals = entry.target.querySelectorAll('.reveal');
                    reveals.forEach((reveal, index) => {
                        setTimeout(() => {
                            reveal.classList.add('show');
                        }, index * 100);
                    });
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
    
    sections.forEach(section => sectionObserver.observe(section));
    
    // Dynamic Gallery System
    let currentGalleryData = [];
    let currentFilter = 'all';
    let currentPage = 1;
    const itemsPerPage = 6;
    
    // Initialize gallery
    initializeGallery();
    
    function initializeGallery() {
        // Load initial gallery data
        loadGalleryData();
        
        // Set up filter buttons
        const filterButtons = document.querySelectorAll('.gallery-filter');
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Update active filter
                filterButtons.forEach(btn => btn.classList.remove('active', 'bg-green-600', 'text-white'));
                this.classList.add('active', 'bg-green-600', 'text-white');
                
                // Update current filter
                currentFilter = this.dataset.filter;
                currentPage = 1;
                
                // Reload gallery
                loadGalleryData();
            });
        });
        
        // Set up load more button
        const loadMoreBtn = document.getElementById('load-more-gallery');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                currentPage++;
                loadGalleryData(true);
            });
        }
        
        // Set up modal functionality
        setupGalleryModal();
    }
    
    function loadGalleryData(append = false) {
        const galleryGrid = document.getElementById('gallery-grid');
        
        if (!append) {
            // Show loading state
            galleryGrid.innerHTML = `
                <div class="gallery-loading text-center py-12 col-span-full">
                    <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                    <p class="mt-4 text-gray-600">Loading our latest work...</p>
                </div>
            `;
        }
        
        // Simulate API call - replace with actual server endpoint
        setTimeout(() => {
            const mockData = generateMockGalleryData();
            const filteredData = filterGalleryData(mockData);
            const paginatedData = paginateGalleryData(filteredData);
            
            if (append) {
                renderGalleryItems(paginatedData, true);
            } else {
                renderGalleryItems(paginatedData, false);
            }
            
            // Update load more button visibility
            updateLoadMoreButton(filteredData.length);
        }, 1000);
    }
    
    function generateMockGalleryData() {
        // Mock data structure - replace with actual API call
        return [
            {
                id: 1,
                type: 'before-after',
                title: 'Complete Backyard Transformation',
                description: 'Before and after of a complete backyard makeover featuring native plants and sustainable design',
                beforeImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800&auto=format&fit=crop',
                afterImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
                category: 'before-after',
                date: '2024-01-15',
                tags: ['transformation', 'backyard', 'sustainable']
            },
            {
                id: 2,
                type: 'video',
                title: 'Garden Installation Process',
                description: 'Time-lapse video of our garden installation showing sustainable landscaping techniques',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                thumbnail: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop',
                category: 'videos',
                date: '2024-01-10',
                tags: ['installation', 'process', 'video']
            },
            {
                id: 3,
                type: 'image',
                title: 'Native Plant Garden',
                description: 'Beautiful native plant garden design showcasing Arizona-appropriate landscaping',
                imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
                category: 'images',
                date: '2024-01-08',
                tags: ['native-plants', 'garden', 'sustainable']
            },
            {
                id: 4,
                type: 'before-after',
                title: 'Front Yard Makeover',
                description: 'Dramatic front yard transformation with drought-resistant plants and modern design',
                beforeImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800&auto=format&fit=crop',
                afterImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
                category: 'before-after',
                date: '2024-01-05',
                tags: ['front-yard', 'transformation', 'curb-appeal']
            },
            {
                id: 5,
                type: 'video',
                title: 'Irrigation System Installation',
                description: 'Smart irrigation system setup demonstrating water conservation techniques',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                thumbnail: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop',
                category: 'videos',
                date: '2024-01-03',
                tags: ['irrigation', 'smart-systems', 'water-conservation']
            },
            {
                id: 6,
                type: 'image',
                title: 'Eco-Friendly Hardscaping',
                description: 'Sustainable hardscaping with recycled materials and permeable surfaces',
                imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
                category: 'images',
                date: '2024-01-01',
                tags: ['hardscaping', 'recycled-materials', 'sustainable']
            },
            {
                id: 7,
                type: 'image',
                title: 'Desert Landscaping',
                description: 'Beautiful desert landscape design with native cacti and rock features',
                imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop',
                category: 'images',
                date: '2023-12-28',
                tags: ['desert', 'cacti', 'native-plants']
            },
            {
                id: 8,
                type: 'before-after',
                title: 'Pool Area Renovation',
                description: 'Complete pool area renovation with sustainable landscaping and modern features',
                beforeImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800&auto=format&fit=crop',
                afterImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
                category: 'before-after',
                date: '2023-12-25',
                tags: ['pool', 'renovation', 'modern']
            },
            {
                id: 9,
                type: 'image',
                title: 'Water Feature Installation',
                description: 'Elegant water feature installation with sustainable water circulation system',
                imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop',
                category: 'images',
                date: '2023-12-20',
                tags: ['water-feature', 'circulation', 'elegant']
            }
        ];
    }
    
    function filterGalleryData(data) {
        if (currentFilter === 'all') {
            return data;
        }
        return data.filter(item => item.category === currentFilter);
    }
    
    function paginateGalleryData(data) {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return data.slice(startIndex, endIndex);
    }
    
    function renderGalleryItems(items, append = false) {
        const galleryGrid = document.getElementById('gallery-grid');
        
        if (!append) {
            galleryGrid.innerHTML = '';
        }
        
        items.forEach((item, index) => {
            const galleryItem = createGalleryItem(item);
            galleryGrid.appendChild(galleryItem);
            
            // Staggered animation for new items
            requestAnimationFrame(() => {
                setTimeout(() => {
                    galleryItem.style.opacity = '0';
                    galleryItem.style.transform = 'translateY(20px)';
                    galleryItem.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                    
                    requestAnimationFrame(() => {
                        galleryItem.style.opacity = '1';
                        galleryItem.style.transform = 'translateY(0)';
                    });
                }, index * 100);
            });
        });
    }
    
    function createGalleryItem(item) {
        const div = document.createElement('div');
        div.className = 'gallery-item group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer';
        div.dataset.itemId = item.id;
        div.dataset.type = item.type;
        
        let content = '';
        
        if (item.type === 'before-after') {
            content = `
                <div class="aspect-w-16 aspect-h-12 relative">
                    <div class="before-after-container">
                        <img src="${item.beforeImage}" alt="${item.title} - Before" class="before-image w-full h-full object-cover" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE3MCAxMjBIMjMwTDIwMCAxNTBaIiBmaWxsPSIjOUNBM0FGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkJlZm9yZTwvdGV4dD4KPC9zdmc+'">
                        <img src="${item.afterImage}" alt="${item.title} - After" class="after-image w-full h-full object-cover absolute top-0 left-0 opacity-0 transition-opacity duration-500" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE3MCAxMjBIMjMwTDIwMCAxNTBaIiBmaWxsPSIjMTA5OTgxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkFmdGVyPC90ZXh0Pgo8L3N2Zz4='">
                        <div class="before-after-slider absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-green-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="before-after-label absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                            <span class="before-text">Before</span>
                            <span class="after-text hidden">After</span>
                        </div>
                    </div>
                </div>
            `;
        } else if (item.type === 'video') {
            content = `
                <div class="aspect-w-16 aspect-h-12 relative">
                    <img src="${item.thumbnail}" alt="${item.title}" class="w-full h-full object-cover" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiMxMDk5ODEiLz4KPHBhdGggZD0iTTE4NSAxMzBMMjE1IDE1MEwxODUgMTcwVjEzMFoiIGZpbGw9IndoaXRlIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMjIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPlZpZGVvPC90ZXh0Pgo8L3N2Zz4='">
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div class="bg-white/20 backdrop-blur-sm rounded-full p-4">
                            <i class="fas fa-play text-white text-3xl"></i>
                        </div>
                    </div>
                    <div class="absolute top-4 right-4 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                        <i class="fas fa-video mr-1"></i>Video
                    </div>
                </div>
            `;
        } else {
            content = `
                <div class="aspect-w-16 aspect-h-12">
                    <img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgMTIwSDI0MFYxODBIMTYwVjEyMFoiIGZpbGw9IiMxMDk5ODEiLz4KPHBhdGggZD0iTTE4MCAxNDBMMjAwIDE2MEwyMjAgMTQwIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8dGV4dCB4PSIyMDAiIHk9IjIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzZCNzI4MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0Ij5JbWFnZTwvdGV4dD4KPC9zdmc+'">
                </div>
            `;
        }
        
        content += `
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-4 left-4 text-white">
                    <h3 class="text-lg font-semibold">${item.title}</h3>
                    <p class="text-sm opacity-90">${item.description}</p>
                    <div class="flex items-center mt-2 text-xs opacity-75">
                        <i class="fas fa-calendar mr-1"></i>
                        <span>${new Date(item.date).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        `;
        
        div.innerHTML = content;
        
        // Add click handler
        div.addEventListener('click', function() {
            openGalleryModal(item);
        });
        
        // Add before/after hover effect
        if (item.type === 'before-after') {
            div.addEventListener('mouseenter', function() {
                const afterImage = this.querySelector('.after-image');
                const beforeText = this.querySelector('.before-text');
                const afterText = this.querySelector('.after-text');
                
                if (afterImage) {
                    afterImage.style.opacity = '1';
                    beforeText.classList.add('hidden');
                    afterText.classList.remove('hidden');
                }
            });
            
            div.addEventListener('mouseleave', function() {
                const afterImage = this.querySelector('.after-image');
                const beforeText = this.querySelector('.before-text');
                const afterText = this.querySelector('.after-text');
                
                if (afterImage) {
                    afterImage.style.opacity = '0';
                    beforeText.classList.remove('hidden');
                    afterText.classList.add('hidden');
                }
            });
        }
        
        return div;
    }
    
    function setupGalleryModal() {
        const modal = document.getElementById('gallery-modal');
        const closeBtn = document.getElementById('close-modal');
        const modalContent = document.getElementById('modal-content');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', closeGalleryModal);
        }
        
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    closeGalleryModal();
                }
            });
        }
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeGalleryModal();
            }
        });
    }
    
    function openGalleryModal(item) {
        const modal = document.getElementById('gallery-modal');
        const modalContent = document.getElementById('modal-content');
        
        let content = '';
        
        if (item.type === 'before-after') {
            content = `
                <div class="text-center">
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">${item.title}</h2>
                    <p class="text-gray-600 mb-6">${item.description}</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="relative">
                            <img src="${item.beforeImage}" alt="Before" class="w-full rounded-lg shadow-lg">
                            <div class="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">Before</div>
                        </div>
                        <div class="relative">
                            <img src="${item.afterImage}" alt="After" class="w-full rounded-lg shadow-lg">
                            <div class="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">After</div>
                        </div>
                    </div>
                    <div class="mt-6 text-sm text-gray-500">
                        <i class="fas fa-calendar mr-2"></i>
                        Project completed: ${new Date(item.date).toLocaleDateString()}
                    </div>
                </div>
            `;
        } else if (item.type === 'video') {
            content = `
                <div class="text-center">
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">${item.title}</h2>
                    <p class="text-gray-600 mb-6">${item.description}</p>
                    <div class="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                        <iframe src="${item.videoUrl}" class="w-full h-full" frameborder="0" allowfullscreen></iframe>
                    </div>
                    <div class="mt-6 text-sm text-gray-500">
                        <i class="fas fa-calendar mr-2"></i>
                        Video uploaded: ${new Date(item.date).toLocaleDateString()}
                    </div>
                </div>
            `;
        } else {
            content = `
                <div class="text-center">
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">${item.title}</h2>
                    <p class="text-gray-600 mb-6">${item.description}</p>
                    <img src="${item.imageUrl}" alt="${item.title}" class="w-full max-w-2xl mx-auto rounded-lg shadow-lg">
                    <div class="mt-6 text-sm text-gray-500">
                        <i class="fas fa-calendar mr-2"></i>
                        Project completed: ${new Date(item.date).toLocaleDateString()}
                    </div>
                </div>
            `;
        }
        
        modalContent.innerHTML = content;
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Smooth modal animation
        requestAnimationFrame(() => {
            const contentDiv = modalContent.querySelector('div');
            if (contentDiv) {
                contentDiv.style.opacity = '0';
                contentDiv.style.transform = 'translateY(20px)';
                contentDiv.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
                
                requestAnimationFrame(() => {
                    contentDiv.style.opacity = '1';
                    contentDiv.style.transform = 'translateY(0)';
                });
            }
        });
    }
    
    function closeGalleryModal() {
        const modal = document.getElementById('gallery-modal');
        const modalContent = document.getElementById('modal-content');
        
        // Smooth fade-out animation
        if (modalContent) {
            const contentDiv = modalContent.querySelector('div');
            if (contentDiv) {
                contentDiv.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
                contentDiv.style.opacity = '0';
                contentDiv.style.transform = 'translateY(20px)';
            }
        }
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 200);
    }
    
    function updateLoadMoreButton(totalItems) {
        const loadMoreBtn = document.getElementById('load-more-gallery');
        const currentItems = currentPage * itemsPerPage;
        
        if (loadMoreBtn) {
            if (currentItems < totalItems) {
                loadMoreBtn.classList.remove('hidden');
            } else {
                loadMoreBtn.classList.add('hidden');
            }
        }
    }
    
    // Form input validation
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }
        
        if (!isValid) {
            showFieldError(field, errorMessage);
        } else {
            clearFieldError(field);
        }
        
        return isValid;
    }
    
    // Enhanced form validation with smooth error transitions
    function showFieldError(field, message) {
        clearFieldError(field);
        
        field.classList.add('border-red-500', 'field-error-shake');
        field.classList.remove('border-gray-300');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'text-red-500 text-sm mt-1 field-error';
        errorDiv.style.opacity = '0';
        errorDiv.style.transform = 'translateY(-10px)';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
        
        // Smooth fade-in animation
        requestAnimationFrame(() => {
            errorDiv.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            errorDiv.style.opacity = '1';
            errorDiv.style.transform = 'translateY(0)';
        });
        
        // Remove shake animation after it completes
        setTimeout(() => {
            field.classList.remove('field-error-shake');
        }, 500);
    }
    
    function clearFieldError(field) {
        field.classList.remove('border-red-500', 'field-error-shake');
        field.classList.add('border-gray-300');
        
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
            existingError.style.opacity = '0';
            existingError.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                existingError.remove();
            }, 200);
        }
    }
    
    // Counter animation for statistics (if needed)
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // Removed parallax transform effect to prevent unwanted hero section movement
    // The CSS background-attachment: fixed on .parallax-bg provides natural parallax
    // Floating decorative elements use CSS animations instead
    
    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Team member card interactions
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });
        
        member.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // Lazy loading for images (if implemented)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // Accessibility improvements
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-green-600 text-white px-4 py-2 rounded z-50';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Keyboard navigation for custom elements
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Remove duplicate debounced scroll handler - use the optimized one above
    // Debounce function for performance optimization
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    console.log('MayasAZ Landing Page loaded successfully!');
});
