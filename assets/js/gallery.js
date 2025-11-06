// Gallery functionality for MayasAZ Landing Page
// Handles gallery initialization, rendering, filtering, and modal display

let currentGalleryData = [];
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 6;

// Platform badge helper function
function getPlatformBadge(platform) {
    if (!platform) {
        return '<div class="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1"><i class="fas fa-video"></i><span>Video</span></div>';
    }
    
    const badges = {
        youtube: '<div class="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1"><i class="fab fa-youtube"></i><span>YouTube</span></div>',
        instagram: '<div class="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1"><i class="fab fa-instagram"></i><span>Instagram</span></div>',
        facebook: '<div class="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1"><i class="fab fa-facebook"></i><span>Facebook</span></div>',
        twitter: '<div class="bg-blue-400 text-white px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1"><i class="fab fa-twitter"></i><span>Twitter</span></div>'
    };
    
    return badges[platform] || '<div class="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1"><i class="fas fa-video"></i><span>Video</span></div>';
}

/**
 * Initialize gallery
 */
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
            videoUrl: 'https://www.instagram.com/reel/DOeDU7ake55/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
            platform: 'instagram',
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
            videoUrl: 'https://www.youtube.com/watch?v=DAX2_mPr9W8',
            platform: 'youtube',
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
        
        // Fetch thumbnail if not provided and it's a video item
        if (item.type === 'video' && !item.thumbnail && item.videoUrl) {
            const platform = item.platform || detectPlatform(item.videoUrl);
            if (platform) {
                const imgElement = galleryItem.querySelector('.video-thumbnail-img');
                if (imgElement) {
                    fetchVideoThumbnail(platform, item.videoUrl).then(thumbnailUrl => {
                        if (thumbnailUrl) {
                            preloadThumbnail(thumbnailUrl, imgElement).catch(() => {
                                // Fallback already handled by onerror attribute
                            });
                        }
                    }).catch(() => {
                        // Silent fail - fallback placeholder already in place
                    });
                }
            }
        }
        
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
            <div class="aspect-w-16 aspect-h-12 relative overflow-hidden">
                <div class="before-after-container absolute inset-0">
                    <img src="${item.beforeImage}" alt="${item.title} - Before" class="before-image absolute inset-0 w-full h-full object-cover" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE3MCAxMjBIMjMwTDIwMCAxNTBaIiBmaWxsPSIjOUNBM0FGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkJlZm9yZTwvdGV4dD4KPC9zdmc+'">
                    <img src="${item.afterImage}" alt="${item.title} - After" class="after-image absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE3MCAxMjBIMjMwTDIwMCAxNTBaIiBmaWxsPSIjMTA5OTgxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkFmdGVyPC90ZXh0Pgo8L3N2Zz4='">
                    <div class="before-after-slider absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-green-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="before-after-label absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                        <span class="before-text">Before</span>
                        <span class="after-text hidden">After</span>
                    </div>
                </div>
            </div>
        `;
    } else if (item.type === 'video') {
        // Detect platform for thumbnail fetching
        const platform = item.platform || (item.videoUrl ? detectPlatform(item.videoUrl) : null);
        
        content = `
            <div class="aspect-w-16 aspect-h-12 relative overflow-hidden">
                <img src="${item.thumbnail || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiMxMDk5ODEiLz4KPHBhdGggZD0iTTE4NSAxMzBMMjE1IDE1MEwxODUgMTcwVjEzMFoiIGZpbGw9IndoaXRlIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMjIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPlZpZGVvPC90ZXh0Pgo8L3N2Zz4='}" 
                     alt="${item.title}" 
                     class="absolute inset-0 w-full h-full object-cover video-thumbnail-img" 
                     data-video-url="${item.videoUrl}"
                     data-platform="${platform || ''}"
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiMxMDk5ODEiLz4KPHBhdGggZD0iTTE4NSAxMzBMMjE1IDE1MEwxODUgMTcwVjEzMFoiIGZpbGw9IndoaXRlIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMjIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPlZpZGVvPC90ZXh0Pgo8L3N2Zz4='">
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div class="bg-white/20 backdrop-blur-sm rounded-full p-4">
                        <i class="fas fa-play text-white text-3xl"></i>
                    </div>
                </div>
                <div class="absolute top-4 right-4 z-10">
                    ${getPlatformBadge(platform)}
                </div>
            </div>
        `;
    } else {
        content = `
            <div class="aspect-w-16 aspect-h-12 relative overflow-hidden">
                <img src="${item.imageUrl}" alt="${item.title}" class="absolute inset-0 w-full h-full object-cover" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgMTIwSDI0MFYxODBIMTYwVjEyMFoiIGZpbGw9IiMxMDk5ODEiLz4KPHBhdGggZD0iTTE4MCAxNDBMMjAwIDE2MEwyMjAgMTQwIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8dGV4dCB4PSIyMDAiIHk9IjIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzZCNzI4MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0Ij5JbWFnZTwvdGV4dD4KPC9zdmc+'">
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
        // Detect platform from URL or use specified platform
        const platform = item.platform || (item.videoUrl ? detectPlatform(item.videoUrl) : null);
        
        content = `
            <div class="text-center">
                <h2 class="text-2xl font-bold text-gray-800 mb-4">${item.title}</h2>
                <p class="text-gray-600 mb-6">${item.description}</p>
                <div id="embed-container" class="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <!-- Embed will be loaded here -->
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
    
    // Render embed if this is a video
    if (item.type === 'video' && item.videoUrl) {
        const platform = item.platform || detectPlatform(item.videoUrl);
        const embedContainer = document.getElementById('embed-container');
        
        if (embedContainer && platform) {
            renderEmbed(platform, item.videoUrl, embedContainer).catch(error => {
                console.error('Failed to render embed:', error);
            });
        } else if (embedContainer && !platform) {
            embedContainer.innerHTML = `
                <div class="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                    <div class="text-center p-6">
                        <i class="fas fa-exclamation-triangle text-yellow-500 text-4xl mb-4"></i>
                        <p class="text-gray-700 font-semibold mb-2">Unable to detect platform</p>
                        <p class="text-gray-600 text-sm mb-4">Please specify the platform or provide a valid URL from YouTube, Instagram, Facebook, or Twitter.</p>
                        <a href="${item.videoUrl}" target="_blank" rel="noopener noreferrer" class="text-green-600 hover:text-green-700 underline">
                            Open in new tab
                        </a>
                    </div>
                </div>
            `;
        }
    }
    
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

/**
 * Initialize gallery system
 */
function initGallery() {
    initializeGallery();
}

