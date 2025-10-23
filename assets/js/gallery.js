// Sample data for images and categories
const categories = [
    { id: 'class', name: 'class' },
    { id: 'schoolPsportsy', name: 'schoolPsportsy' },
    { id: 'travel', name: 'Travel' },
    { id: 'sports', name: 'Sports' }
];

// Sample images with multiple categories and local paths
const images = [
    { id: 1, src: 'assets/images/gallery/class1.jpg', title: 'Forest Path', categories: ['class', 'travel'] },
    { id: 2, src: 'assets/images/gallery/class2.jpg', title: 'Coastal View', categories: ['class', 'travel'] },
    { id: 3, src: 'assets/images/gallery/class3.jpg', title: 'Mountain Range', categories: ['class'] },
    { id: 4, src: 'assets/images/gallery/class4.jpg', title: 'Northern Lights', categories: ['class', 'travel'] },
    { id: 5, src: 'assets/images/gallery/class5.jpg', title: 'Desert Landscape', categories: ['class'] },
    { id: 6, src: 'assets/images/gallery/class6.jpg', title: 'Waterfall', categories: ['class'] },
    { id: 7, src: 'assets/images/gallery/class7.jpg', title: 'Forest Stream', categories: ['class'] },
    { id: 8, src: 'assets/images/gallery/class8.jpg', title: 'Mountain Lake', categories: ['class'] },
    { id: 9, src: 'assets/images/gallery/animal1.jpg', title: 'Deer in Forest', categories: ['class', 'class'] },
    { id: 10, src: 'assets/images/gallery/animal2.jpg', title: 'Fox', categories: ['class'] },
    { id: 11, src: 'assets/images/gallery/animal3.jpg', title: 'Eagle', categories: ['class'] },
    { id: 12, src: 'assets/images/gallery/animal4.jpg', title: 'Penguins', categories: ['class'] },
    { id: 13, src: 'assets/images/gallery/animal5.jpg', title: 'Tiger', categories: ['class'] },
    { id: 14, src: 'assets/images/gallery/animal6.jpg', title: 'Bear', categories: ['class'] },
    { id: 15, src: 'assets/images/gallery/schoolPsportsy1.jpg', title: 'Modern Building', categories: ['schoolPsportsy'] },
    { id: 16, src: 'assets/images/gallery/schoolPsportsy2.jpg', title: 'Bridge', categories: ['schoolPsportsy'] },
    { id: 17, src: 'assets/images/gallery/schoolPsportsy3.jpg', title: 'Skyscraper', categories: ['schoolPsportsy'] },
    { id: 18, src: 'assets/images/gallery/schoolPsportsy4.jpg', title: 'Historic Building', categories: ['schoolPsportsy', 'travel'] },
    { id: 19, src: 'assets/images/gallery/sports1.jpg', title: 'Pasta Dish', categories: ['sports'] },
    { id: 20, src: 'assets/images/gallery/sports2.jpg', title: 'Fresh Fruits', categories: ['sports'] },
    { id: 21, src: 'assets/images/gallery/sports3.jpg', title: 'Coffee', categories: ['sports'] },
    { id: 22, src: 'assets/images/gallery/travel1.jpg', title: 'City Skyline', categories: ['schoolPsportsy', 'travel'] },
    { id: 23, src: 'assets/images/gallery/travel2.jpg', title: 'Beach', categories: ['travel', 'class'] },
    { id: 24, src: 'assets/images/gallery/travel3.jpg', title: 'Mountain Village', categories: ['travel'] },
    { id: 25, src: 'assets/images/gallery/sports1.jpg', title: 'Abstract Painting', categories: ['sports'] },
    { id: 26, src: 'assets/images/gallery/sports2.jpg', title: 'Sculpture', categories: ['sports'] },
    { id: 27, src: 'assets/images/gallery/sports3.jpg', title: 'Digital sports', categories: ['sports', 'travel'] },
    { id: 28, src: 'assets/images/gallery/tech1.jpg', title: 'Laptop', categories: ['travel'] },
    { id: 29, src: 'assets/images/gallery/tech2.jpg', title: 'Smsportsphone', categories: ['travel'] },
    { id: 30, src: 'assets/images/gallery/sports1.jpg', title: 'Soccer', categories: ['sports'] },
    { id: 31, src: 'assets/images/gallery/sports2.jpg', title: 'Basketball', categories: ['sports'] },
    { id: 32, src: 'assets/images/gallery/sports3.jpg', title: 'Tennis', categories: ['sports'] },
    { id: 33, src: 'assets/images/gallery/sports4.jpg', title: 'Mountain Biking', categories: ['sports', 'class'] },
    { id: 34, src: 'assets/images/gallery/sports5.jpg', title: 'Snowboarding', categories: ['sports'] },
    { id: 35, src: 'assets/images/gallery/sports6.jpg', title: 'Surfing', categories: ['sports'] },
    { id: 36, src: 'assets/images/gallery/sports4.jpg', title: 'Cooking', categories: ['sports', 'sports'] },
    { id: 37, src: 'assets/images/gallery/travel4.jpg', title: 'Camping', categories: ['travel', 'class'] },
    { id: 38, src: 'assets/images/gallery/sports7.jpg', title: 'Hiking', categories: ['sports', 'class'] },
    { id: 39, src: 'assets/images/gallery/class9.jpg', title: 'Wildflowers', categories: ['class'] },
    { id: 40, src: 'assets/images/gallery/animal7.jpg', title: 'Cat', categories: ['class'] },
    { id: 41, src: 'assets/images/gallery/animal8.jpg', title: 'Dog', categories: ['class'] },
    { id: 42, src: 'assets/images/gallery/animal9.jpg', title: 'Bird', categories: ['class'] },
    { id: 43, src: 'assets/images/gallery/animal10.jpg', title: 'Fish', categories: ['class'] },
    { id: 44, src: 'assets/images/gallery/animal11.jpg', title: 'Butterfly', categories: ['class', 'class'] },
    { id: 45, src: 'assets/images/gallery/schoolPsportsy5.jpg', title: 'Library', categories: ['schoolPsportsy'] },
    { id: 46, src: 'assets/images/gallery/schoolPsportsy6.jpg', title: 'Museum', categories: ['schoolPsportsy', 'sports'] },
    { id: 47, src: 'assets/images/gallery/schoolPsportsy7.jpg', title: 'Theater', categories: ['schoolPsportsy', 'sports'] },
    { id: 48, src: 'assets/images/gallery/schoolPsportsy8.jpg', title: 'Stadium', categories: ['schoolPsportsy', 'sports'] },
    { id: 49, src: 'assets/images/gallery/travel5.jpg', title: 'Market', categories: ['travel', 'sports'] },
    { id: 50, src: 'assets/images/gallery/travel6.jpg', title: 'Festival', categories: ['travel', 'sports'] }
];

// State variables
let currentCategory = 'all';
let visibleCount = 20;
const imagesPerLoad = 20;

// DOM elements
const categoriesContainer = document.getElementById('categories-container');
const galleryContainer = document.getElementById('gallery-container');
const loadMoreBtn = document.getElementById('load-more-btn');

// Initialize the gallery
function initGallery() {
    renderCategories();
    renderGallery();
    
    // Add event listener for load more button
    loadMoreBtn.addEventListener('click', loadMoreImages);
}

// Render category buttons
function renderCategories() {
    // Add "All" category
    const allButton = document.createElement('button');
    allButton.className = 'category-btn active';
    allButton.textContent = 'All';
    allButton.dataset.category = 'all';
    allButton.addEventListener('click', handleCategoryClick);
    categoriesContainer.appendChild(allButton);
    
    // Add other categories
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.textContent = category.name;
        button.dataset.category = category.id;
        button.addEventListener('click', handleCategoryClick);
        categoriesContainer.appendChild(button);
    });
}

// Handle category button click
function handleCategoryClick(e) {
    const selectedCategory = e.target.dataset.category;
    
    // Update active category button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Update current category and reset visible count
    currentCategory = selectedCategory;
    visibleCount = 20;
    
    // Re-render gallery
    renderGallery();
}

// Render gallery based on current category and visible count
function renderGallery() {
    // Clear gallery
    galleryContainer.innerHTML = '';
    
    // Filter images based on current category
    let filteredImages = images;
    if (currentCategory !== 'all') {
        filteredImages = images.filter(image => 
            image.categories.includes(currentCategory)
        );
    }
    
    // Show message if no images found
    if (filteredImages.length === 0) {
        const noImagesMessage = document.createElement('div');
        noImagesMessage.className = 'no-images';
        noImagesMessage.textContent = 'No images found in this category.';
        galleryContainer.appendChild(noImagesMessage);
        loadMoreBtn.disabled = true;
        return;
    }
    
    // Show only the visible images
    const imagesToShow = filteredImages.slice(0, visibleCount);
    
    // Render images
    imagesToShow.forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.title;
        
        // Add error handling for missing images
        img.onerror = function() {
            this.src = 'assets/images/gallery/placeholder.jpg';
            this.alt = 'Image not available';
        };
        
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        
        const title = document.createElement('h3');
        title.textContent = image.title;
        
        const categoriesList = document.createElement('div');
        categoriesList.className = 'categories-list';
        
        // Add category tags
        image.categories.forEach(categoryId => {
            const category = categories.find(cat => cat.id === categoryId);
            if (category) {
                const categoryTag = document.createElement('span');
                categoryTag.className = 'category-tag';
                categoryTag.textContent = category.name;
                categoriesList.appendChild(categoryTag);
            }
        });
        
        overlay.appendChild(title);
        overlay.appendChild(categoriesList);
        galleryItem.appendChild(img);
        galleryItem.appendChild(overlay);
        galleryContainer.appendChild(galleryItem);
    });
    
    // Update load more button state
    loadMoreBtn.disabled = visibleCount >= filteredImages.length;
}

// Load more images
function loadMoreImages() {
    visibleCount += imagesPerLoad;
    renderGallery();
}

// Initialize the gallery when the page loads
document.addEventListener('DOMContentLoaded', initGallery);