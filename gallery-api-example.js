// Example API structure for MayasAZ Gallery System
// This file shows how to structure your server-side API for the dynamic gallery

// Express.js route example for gallery API
const express = require('express');
const router = express.Router();

// Gallery data structure
const galleryItems = [
    {
        id: 1,
        type: 'before-after',
        title: 'Complete Backyard Transformation',
        description: 'Before and after of a complete backyard makeover with native plants and sustainable hardscaping',
        beforeImage: '/uploads/gallery/backyard-before.jpg',
        afterImage: '/uploads/gallery/backyard-after.jpg',
        category: 'before-after',
        date: '2024-01-15',
        tags: ['transformation', 'backyard', 'sustainable', 'native-plants'],
        clientLocation: 'Phoenix, AZ',
        projectDuration: '3 weeks',
        services: ['garden-design', 'hardscaping', 'irrigation']
    },
    {
        id: 2,
        type: 'video',
        title: 'Garden Installation Process',
        description: 'Time-lapse video showing our sustainable garden installation process',
        videoUrl: 'https://www.youtube.com/embed/VIDEO_ID',
        platform: 'youtube',
        thumbnail: '/uploads/gallery/video-thumbnail.jpg',
        category: 'videos',
        date: '2024-01-10',
        tags: ['installation', 'process', 'video', 'time-lapse'],
        clientLocation: 'Scottsdale, AZ',
        projectDuration: '2 weeks',
        services: ['garden-design', 'planting']
    },
    {
        id: 3,
        type: 'image',
        title: 'Native Plant Garden',
        description: 'Beautiful native plant garden design showcasing Arizona desert plants',
        imageUrl: '/uploads/gallery/native-garden.jpg',
        category: 'images',
        date: '2024-01-08',
        tags: ['native-plants', 'garden', 'sustainable', 'desert-plants'],
        clientLocation: 'Tempe, AZ',
        projectDuration: '1 week',
        services: ['garden-design', 'planting']
    },
    {
        id: 4,
        type: 'before-after',
        title: 'Front Yard Makeover',
        description: 'Dramatic front yard transformation with drought-resistant landscaping',
        beforeImage: '/uploads/gallery/front-yard-before.jpg',
        afterImage: '/uploads/gallery/front-yard-after.jpg',
        category: 'before-after',
        date: '2024-01-05',
        tags: ['front-yard', 'transformation', 'curb-appeal', 'drought-resistant'],
        clientLocation: 'Mesa, AZ',
        projectDuration: '2 weeks',
        services: ['garden-design', 'hardscaping', 'irrigation']
    },
    {
        id: 5,
        type: 'video',
        title: 'Irrigation System Installation',
        description: 'Smart irrigation system setup with water conservation features',
        videoUrl: 'https://www.youtube.com/embed/VIDEO_ID_2',
        platform: 'youtube',
        thumbnail: '/uploads/gallery/irrigation-video.jpg',
        category: 'videos',
        date: '2024-01-03',
        tags: ['irrigation', 'smart-systems', 'water-conservation', 'automation'],
        clientLocation: 'Chandler, AZ',
        projectDuration: '3 days',
        services: ['irrigation']
    },
    {
        id: 6,
        type: 'image',
        title: 'Eco-Friendly Hardscaping',
        description: 'Sustainable hardscaping using recycled materials and permeable surfaces',
        imageUrl: '/uploads/gallery/hardscaping.jpg',
        category: 'images',
        date: '2024-01-01',
        tags: ['hardscaping', 'recycled-materials', 'sustainable', 'permeable'],
        clientLocation: 'Gilbert, AZ',
        projectDuration: '1 week',
        services: ['hardscaping']
    },
    {
        id: 7,
        type: 'video',
        title: 'Instagram Reel - Project Showcase',
        description: 'Instagram reel showcasing one of our recent projects',
        videoUrl: 'https://www.instagram.com/reel/EXAMPLE_REEL_ID/',
        platform: 'instagram',
        thumbnail: '/uploads/gallery/instagram-thumbnail.jpg',
        category: 'videos',
        date: '2024-01-02',
        tags: ['social-media', 'showcase', 'project'],
        clientLocation: 'Phoenix, AZ',
        projectDuration: '2 weeks',
        services: ['garden-design']
    },
    {
        id: 8,
        type: 'video',
        title: 'Facebook Video - Client Testimonial',
        description: 'Facebook video post featuring client testimonial',
        videoUrl: 'https://www.facebook.com/watch/?v=EXAMPLE_VIDEO_ID',
        platform: 'facebook',
        thumbnail: '/uploads/gallery/facebook-thumbnail.jpg',
        category: 'videos',
        date: '2024-01-04',
        tags: ['testimonial', 'client-feedback', 'social-media'],
        clientLocation: 'Scottsdale, AZ',
        projectDuration: '3 weeks',
        services: ['garden-design', 'maintenance']
    },
    {
        id: 9,
        type: 'video',
        title: 'Twitter Video - Quick Tips',
        description: 'Twitter/X post with quick landscaping tips',
        videoUrl: 'https://twitter.com/username/status/EXAMPLE_TWEET_ID',
        platform: 'twitter',
        thumbnail: '/uploads/gallery/twitter-thumbnail.jpg',
        category: 'videos',
        date: '2024-01-06',
        tags: ['tips', 'education', 'social-media'],
        clientLocation: 'Tempe, AZ',
        projectDuration: 'N/A',
        services: ['garden-design']
    }
];

// API Routes

// GET /api/gallery - Get all gallery items with optional filtering and pagination
router.get('/gallery', async (req, res) => {
    try {
        const { 
            category = 'all', 
            page = 1, 
            limit = 6, 
            sort = 'date', 
            order = 'desc' 
        } = req.query;

        let filteredItems = [...galleryItems];

        // Filter by category
        if (category !== 'all') {
            filteredItems = filteredItems.filter(item => item.category === category);
        }

        // Sort items
        filteredItems.sort((a, b) => {
            const aValue = a[sort];
            const bValue = b[sort];
            
            if (order === 'desc') {
                return new Date(bValue) - new Date(aValue);
            } else {
                return new Date(aValue) - new Date(bValue);
            }
        });

        // Pagination
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + parseInt(limit);
        const paginatedItems = filteredItems.slice(startIndex, endIndex);

        // Response
        res.json({
            success: true,
            data: paginatedItems,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(filteredItems.length / limit),
                totalItems: filteredItems.length,
                hasNextPage: endIndex < filteredItems.length,
                hasPrevPage: startIndex > 0
            },
            filters: {
                category,
                sort,
                order
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching gallery items',
            error: error.message
        });
    }
});

// GET /api/gallery/:id - Get specific gallery item
router.get('/gallery/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const item = galleryItems.find(item => item.id === parseInt(id));

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Gallery item not found'
            });
        }

        res.json({
            success: true,
            data: item
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching gallery item',
            error: error.message
        });
    }
});

// POST /api/gallery - Add new gallery item (admin only)
router.post('/gallery', async (req, res) => {
    try {
        const {
            type,
            title,
            description,
            category,
            tags,
            clientLocation,
            projectDuration,
            services
        } = req.body;

        // Validate required fields
        if (!type || !title || !description || !category) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Handle file uploads (beforeImage, afterImage, imageUrl, thumbnail, videoUrl)
        // This would typically use multer or similar middleware
        const newItem = {
            id: galleryItems.length + 1,
            type,
            title,
            description,
            category,
            date: new Date().toISOString().split('T')[0],
            tags: tags || [],
            clientLocation,
            projectDuration,
            services: services || [],
            // These would be set after file upload
            beforeImage: req.files?.beforeImage?.[0]?.path || null,
            afterImage: req.files?.afterImage?.[0]?.path || null,
            imageUrl: req.files?.imageUrl?.[0]?.path || null,
            thumbnail: req.files?.thumbnail?.[0]?.path || null,
            videoUrl: req.body.videoUrl || null,
            platform: req.body.platform || null // Optional: 'youtube', 'instagram', 'facebook', 'twitter'. Auto-detected from URL if not provided.
            // Note: If thumbnail is not provided, the frontend will automatically fetch it using the platform's oEmbed API
            // For server-side thumbnail fetching, you can use the same approach as the frontend fetchVideoThumbnail function
        };

        galleryItems.unshift(newItem); // Add to beginning for newest first

        res.status(201).json({
            success: true,
            message: 'Gallery item added successfully',
            data: newItem
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding gallery item',
            error: error.message
        });
    }
});

// PUT /api/gallery/:id - Update gallery item (admin only)
router.put('/gallery/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const itemIndex = galleryItems.findIndex(item => item.id === parseInt(id));

        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Gallery item not found'
            });
        }

        // Update item
        galleryItems[itemIndex] = {
            ...galleryItems[itemIndex],
            ...req.body,
            id: parseInt(id) // Ensure ID doesn't change
        };

        res.json({
            success: true,
            message: 'Gallery item updated successfully',
            data: galleryItems[itemIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating gallery item',
            error: error.message
        });
    }
});

// DELETE /api/gallery/:id - Delete gallery item (admin only)
router.delete('/gallery/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const itemIndex = galleryItems.findIndex(item => item.id === parseInt(id));

        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Gallery item not found'
            });
        }

        const deletedItem = galleryItems.splice(itemIndex, 1)[0];

        res.json({
            success: true,
            message: 'Gallery item deleted successfully',
            data: deletedItem
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting gallery item',
            error: error.message
        });
    }
});

// GET /api/gallery/categories - Get available categories
router.get('/gallery/categories', async (req, res) => {
    try {
        const categories = [
            { value: 'all', label: 'All Projects', count: galleryItems.length },
            { value: 'before-after', label: 'Before & After', count: galleryItems.filter(item => item.category === 'before-after').length },
            { value: 'videos', label: 'Videos', count: galleryItems.filter(item => item.category === 'videos').length },
            { value: 'images', label: 'Images', count: galleryItems.filter(item => item.category === 'images').length }
        ];

        res.json({
            success: true,
            data: categories
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching categories',
            error: error.message
        });
    }
});

module.exports = router;

// Frontend JavaScript integration example
/*
// Replace the generateMockGalleryData function in main.js with this API call:

async function loadGalleryData(append = false) {
    const galleryGrid = document.getElementById('gallery-grid');
    
    if (!append) {
        galleryGrid.innerHTML = `
            <div class="gallery-loading text-center py-12 col-span-full">
                <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                <p class="mt-4 text-gray-600">Loading our latest work...</p>
            </div>
        `;
    }
    
    try {
        const response = await fetch(`/api/gallery?category=${currentFilter}&page=${currentPage}&limit=${itemsPerPage}`);
        const result = await response.json();
        
        if (result.success) {
            if (append) {
                renderGalleryItems(result.data, true);
            } else {
                renderGalleryItems(result.data, false);
            }
            
            updateLoadMoreButton(result.pagination.totalItems);
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        console.error('Error loading gallery data:', error);
        galleryGrid.innerHTML = `
            <div class="text-center py-12 col-span-full">
                <i class="fas fa-exclamation-triangle text-red-500 text-4xl mb-4"></i>
                <p class="text-gray-600">Failed to load gallery items. Please try again later.</p>
            </div>
        `;
    }
}
*/
