// Multi-Platform Embed Handler for MayasAZ Gallery
// Supports YouTube, Instagram, Facebook, and Twitter/X embeds

/**
 * Detect platform from URL
 * @param {string} url - The URL to detect platform from
 * @returns {string|null} - Platform name ('youtube', 'instagram', 'facebook', 'twitter') or null
 */
function detectPlatform(url) {
    if (!url || typeof url !== 'string') return null;
    
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname.toLowerCase();
        const pathname = urlObj.pathname.toLowerCase();
        
        // YouTube detection
        if (hostname.includes('youtube.com') || hostname.includes('youtu.be')) {
            return 'youtube';
        }
        
        // Instagram detection
        if (hostname.includes('instagram.com')) {
            if (pathname.includes('/p/') || pathname.includes('/reel/') || pathname.includes('/tv/')) {
                return 'instagram';
            }
        }
        
        // Facebook detection
        if (hostname.includes('facebook.com') || hostname.includes('fb.com') || hostname.includes('fb.watch')) {
            return 'facebook';
        }
        
        // Twitter/X detection
        if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
            return 'twitter';
        }
        
        return null;
    } catch (e) {
        console.error('Error detecting platform:', e);
        return null;
    }
}

/**
 * Normalize YouTube URL to embed format
 * @param {string} url - YouTube URL in any format
 * @returns {string|null} - Normalized embed URL or null if invalid
 */
function normalizeYouTubeUrl(url) {
    if (!url) return null;
    
    try {
        const urlObj = new URL(url);
        let videoId = null;
        
        // Handle youtube.com URLs
        if (urlObj.hostname.includes('youtube.com')) {
            // Check for /embed/ format
            if (urlObj.pathname.includes('/embed/')) {
                return url; // Already in embed format
            }
            
            // Check for /watch?v= format
            videoId = urlObj.searchParams.get('v');
            
            // Check for /v/ format
            if (!videoId) {
                const vMatch = urlObj.pathname.match(/\/v\/([^\/]+)/);
                if (vMatch) {
                    videoId = vMatch[1];
                }
            }
        }
        
        // Handle youtu.be URLs
        if (urlObj.hostname.includes('youtu.be')) {
            videoId = urlObj.pathname.slice(1); // Remove leading slash
        }
        
        if (videoId) {
            // Remove any additional parameters from video ID
            videoId = videoId.split('?')[0].split('&')[0];
            return `https://www.youtube.com/embed/${videoId}`;
        }
        
        return null;
    } catch (e) {
        console.error('Error normalizing YouTube URL:', e);
        return null;
    }
}

/**
 * Get Instagram embed URL (clean URL for embedding)
 * @param {string} url - Instagram post/reel URL
 * @returns {string} - Clean Instagram URL
 */
function normalizeInstagramUrl(url) {
    if (!url) return null;
    
    try {
        const urlObj = new URL(url);
        // Return clean URL without query parameters
        return `${urlObj.protocol}//${urlObj.hostname}${urlObj.pathname}`;
    } catch (e) {
        console.error('Error normalizing Instagram URL:', e);
        return url;
    }
}

/**
 * Render embed based on platform
 * @param {string} platform - Platform name ('youtube', 'instagram', 'facebook', 'twitter')
 * @param {string} url - URL to embed
 * @param {HTMLElement} container - Container element to render embed into
 * @returns {Promise<void>} - Promise that resolves when embed is loaded
 */
async function renderEmbed(platform, url, container) {
    if (!container) {
        console.error('Container element is required');
        return;
    }
    
    // Show loading state
    container.innerHTML = `
        <div class="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div class="text-center">
                <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
                <p class="text-gray-600">Loading embed...</p>
            </div>
        </div>
    `;
    
    try {
        switch (platform) {
            case 'youtube':
                await renderYouTubeEmbed(url, container);
                break;
            case 'instagram':
                await renderInstagramEmbed(url, container);
                break;
            case 'facebook':
                await renderFacebookEmbed(url, container);
                break;
            case 'twitter':
                await renderTwitterEmbed(url, container);
                break;
            default:
                throw new Error(`Unsupported platform: ${platform}`);
        }
    } catch (error) {
        console.error('Error rendering embed:', error);
        container.innerHTML = `
            <div class="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                <div class="text-center p-6">
                    <i class="fas fa-exclamation-triangle text-red-500 text-4xl mb-4"></i>
                    <p class="text-gray-700 font-semibold mb-2">Failed to load embed</p>
                    <p class="text-gray-600 text-sm mb-4">${error.message}</p>
                    <a href="${url}" target="_blank" rel="noopener noreferrer" class="text-green-600 hover:text-green-700 underline">
                        Open in new tab
                    </a>
                </div>
            </div>
        `;
    }
}

/**
 * Render YouTube embed
 * @param {string} url - YouTube URL
 * @param {HTMLElement} container - Container element
 */
async function renderYouTubeEmbed(url, container) {
    const embedUrl = normalizeYouTubeUrl(url);
    
    if (!embedUrl) {
        throw new Error('Invalid YouTube URL');
    }
    
    container.innerHTML = `
        <iframe 
            src="${embedUrl}" 
            class="absolute inset-0 w-full h-full" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen
            loading="lazy">
        </iframe>
    `;
}

/**
 * Render Instagram embed
 * @param {string} url - Instagram post/reel URL
 * @param {HTMLElement} container - Container element
 */
async function renderInstagramEmbed(url, container) {
    const cleanUrl = normalizeInstagramUrl(url);
    
    if (!cleanUrl) {
        throw new Error('Invalid Instagram URL');
    }
    
    // Create blockquote element for Instagram embed
    container.innerHTML = `
        <div class="absolute inset-0 flex items-center justify-center p-4 bg-gray-50 rounded-lg overflow-auto">
            <blockquote 
                class="instagram-media" 
                data-instgrm-permalink="${cleanUrl}" 
                data-instgrm-version="14"
                style="background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:100%; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">
            </blockquote>
        </div>
    `;
    
    // Check if Instagram embed script is loaded
    if (typeof instgrm !== 'undefined') {
        instgrm.Embeds.process();
    } else {
        // Load Instagram embed script if not already loaded
        loadInstagramScript().then(() => {
            if (typeof instgrm !== 'undefined') {
                instgrm.Embeds.process();
            }
        });
    }
}

/**
 * Load Instagram embed script
 * @returns {Promise<void>}
 */
function loadInstagramScript() {
    return new Promise((resolve, reject) => {
        // Check if script is already loaded
        if (document.querySelector('script[src*="instagram.com/embed.js"]')) {
            // Wait a bit for script to initialize
            setTimeout(() => {
                resolve();
            }, 100);
            return;
        }
        
        const script = document.createElement('script');
        script.async = true;
        script.src = '//www.instagram.com/embed.js';
        script.onload = () => {
            setTimeout(() => resolve(), 100);
        };
        script.onerror = () => {
            reject(new Error('Failed to load Instagram embed script'));
        };
        document.body.appendChild(script);
    });
}

/**
 * Render Facebook embed using oEmbed
 * @param {string} url - Facebook post URL
 * @param {HTMLElement} container - Container element
 */
async function renderFacebookEmbed(url, container) {
    try {
        // Facebook oEmbed endpoint
        const oembedUrl = `https://www.facebook.com/plugins/post/oembed.json?url=${encodeURIComponent(url)}&omitscript=true`;
        
        const response = await fetch(oembedUrl);
        
        if (!response.ok) {
            throw new Error('Failed to fetch Facebook embed');
        }
        
        const data = await response.json();
        
        // Create iframe with Facebook embed
        container.innerHTML = `
            <iframe 
                src="https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=500" 
                class="absolute inset-0 w-full h-full" 
                style="border:none;overflow:hidden;" 
                scrolling="no" 
                frameborder="0" 
                allowfullscreen="true"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                loading="lazy">
            </iframe>
        `;
    } catch (error) {
        throw new Error(`Failed to load Facebook embed: ${error.message}`);
    }
}

/**
 * Render Twitter/X embed using oEmbed
 * @param {string} url - Twitter/X post URL
 * @param {HTMLElement} container - Container element
 */
async function renderTwitterEmbed(url, container) {
    try {
        // Twitter oEmbed endpoint
        const oembedUrl = `https://publish.twitter.com/oembed?url=${encodeURIComponent(url)}&omit_script=true&theme=light`;
        
        const response = await fetch(oembedUrl);
        
        if (!response.ok) {
            throw new Error('Failed to fetch Twitter embed');
        }
        
        const data = await response.json();
        
        // Create blockquote for Twitter embed
        container.innerHTML = `
            <div class="absolute inset-0 flex items-center justify-center p-4 bg-gray-50 rounded-lg overflow-auto">
                ${data.html}
            </div>
        `;
        
        // Load Twitter widgets script to render the embed
        loadTwitterScript().then(() => {
            if (typeof twttr !== 'undefined' && twttr.widgets) {
                twttr.widgets.load();
            }
        });
    } catch (error) {
        throw new Error(`Failed to load Twitter embed: ${error.message}`);
    }
}

/**
 * Load Twitter widgets script
 * @returns {Promise<void>}
 */
function loadTwitterScript() {
    return new Promise((resolve, reject) => {
        // Check if script is already loaded
        if (document.querySelector('script[src*="platform.twitter.com/widgets.js"]')) {
            // Wait a bit for script to initialize
            setTimeout(() => {
                resolve();
            }, 100);
            return;
        }
        
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://platform.twitter.com/widgets.js';
        script.charset = 'utf-8';
        script.onload = () => {
            setTimeout(() => resolve(), 100);
        };
        script.onerror = () => {
            reject(new Error('Failed to load Twitter widgets script'));
        };
        document.body.appendChild(script);
    });
}

/**
 * Extract video ID from YouTube URL
 * @param {string} url - YouTube URL
 * @returns {string|null} - Video ID or null
 */
function extractYouTubeVideoId(url) {
    if (!url) return null;
    
    try {
        const urlObj = new URL(url);
        let videoId = null;
        
        if (urlObj.hostname.includes('youtube.com')) {
            videoId = urlObj.searchParams.get('v');
            if (!videoId) {
                const vMatch = urlObj.pathname.match(/\/v\/([^\/]+)/);
                if (vMatch) {
                    videoId = vMatch[1];
                }
                const embedMatch = urlObj.pathname.match(/\/embed\/([^\/]+)/);
                if (embedMatch) {
                    videoId = embedMatch[1];
                }
            }
        } else if (urlObj.hostname.includes('youtu.be')) {
            videoId = urlObj.pathname.slice(1).split('?')[0];
        }
        
        return videoId ? videoId : null;
    } catch (e) {
        console.error('Error extracting YouTube video ID:', e);
        return null;
    }
}

/**
 * Fetch thumbnail URL for a video based on platform
 * @param {string} platform - Platform name ('youtube', 'instagram', 'facebook', 'twitter')
 * @param {string} url - Video URL
 * @returns {Promise<string|null>} - Thumbnail URL or null if unavailable
 */
async function fetchVideoThumbnail(platform, url) {
    if (!platform || !url) return null;
    
    try {
        switch (platform) {
            case 'youtube':
                return fetchYouTubeThumbnail(url);
            case 'instagram':
                return await fetchInstagramThumbnail(url);
            case 'facebook':
                return await fetchFacebookThumbnail(url);
            case 'twitter':
                return await fetchTwitterThumbnail(url);
            default:
                return null;
        }
    } catch (error) {
        console.error(`Error fetching ${platform} thumbnail:`, error);
        return null;
    }
}

/**
 * Fetch YouTube thumbnail URL
 * @param {string} url - YouTube URL
 * @returns {string|null} - Thumbnail URL
 */
function fetchYouTubeThumbnail(url) {
    const videoId = extractYouTubeVideoId(url);
    if (!videoId) return null;
    
    // Try high quality first, fallback to standard quality
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

/**
 * Fetch Instagram thumbnail using oEmbed
 * @param {string} url - Instagram post/reel URL
 * @returns {Promise<string|null>} - Thumbnail URL
 */
async function fetchInstagramThumbnail(url) {
    try {
        const cleanUrl = normalizeInstagramUrl(url);
        if (!cleanUrl) return null;
        
        // Instagram oEmbed endpoint
        const oembedUrl = `https://api.instagram.com/oembed?url=${encodeURIComponent(cleanUrl)}`;
        
        const response = await fetch(oembedUrl);
        if (!response.ok) {
            throw new Error('Failed to fetch Instagram oEmbed');
        }
        
        const data = await response.json();
        
        // Instagram oEmbed returns thumbnail_url
        return data.thumbnail_url || null;
    } catch (error) {
        console.error('Error fetching Instagram thumbnail:', error);
        return null;
    }
}

/**
 * Fetch Facebook thumbnail using oEmbed
 * @param {string} url - Facebook post URL
 * @returns {Promise<string|null>} - Thumbnail URL
 */
async function fetchFacebookThumbnail(url) {
    try {
        const oembedUrl = `https://www.facebook.com/plugins/post/oembed.json?url=${encodeURIComponent(url)}`;
        
        const response = await fetch(oembedUrl);
        if (!response.ok) {
            throw new Error('Failed to fetch Facebook oEmbed');
        }
        
        const data = await response.json();
        
        // Facebook oEmbed may return thumbnail_url
        return data.thumbnail_url || null;
    } catch (error) {
        console.error('Error fetching Facebook thumbnail:', error);
        return null;
    }
}

/**
 * Fetch Twitter thumbnail using oEmbed
 * @param {string} url - Twitter/X post URL
 * @returns {Promise<string|null>} - Thumbnail URL
 */
async function fetchTwitterThumbnail(url) {
    try {
        const oembedUrl = `https://publish.twitter.com/oembed?url=${encodeURIComponent(url)}&omit_script=true`;
        
        const response = await fetch(oembedUrl);
        if (!response.ok) {
            throw new Error('Failed to fetch Twitter oEmbed');
        }
        
        const data = await response.json();
        
        // Twitter oEmbed doesn't directly provide thumbnail_url, but we can extract from HTML
        // For now, return null as Twitter thumbnails are embedded in the HTML
        // Alternatively, we could parse the HTML or use a different approach
        return null;
    } catch (error) {
        console.error('Error fetching Twitter thumbnail:', error);
        return null;
    }
}

/**
 * Preload video thumbnail and update image source
 * @param {string} thumbnailUrl - Thumbnail URL to preload
 * @param {HTMLImageElement} imgElement - Image element to update
 * @returns {Promise<void>}
 */
function preloadThumbnail(thumbnailUrl, imgElement) {
    if (!thumbnailUrl || !imgElement) return Promise.resolve();
    
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            imgElement.src = thumbnailUrl;
            resolve();
        };
        img.onerror = () => {
            console.warn('Failed to load thumbnail:', thumbnailUrl);
            reject(new Error('Thumbnail load failed'));
        };
        img.src = thumbnailUrl;
    });
}
