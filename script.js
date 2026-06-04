// Application state
let isMenuOpen = false;
let searchTerm = "";
let selectedCategory = "all";
let priceRange = [0, 400];
let cart = [];
let isCartOpen = false;
let currentImageIndex = 0;

// Menu items data
const menuItems = [
    // South Indian dishes (9 items)
    {
        id: 1,
        name: "Hyderabadi Biryani",
        description: "Aromatic basmati rice with tender mutton, cooked in traditional dum style",
        price: 299,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4p1q-Yst53-dT69b0D0cuVq2PR529Y1TndLLszPu8G3FQ-ojb5zvQvCPEiF6k0Rv9M38&usqp=CAU",
        category: "South Indian",
        rating: 4.8
    },
    {
        id: 6,
        name: "Dosa",
        description: "Crispy rice crepe served with coconut chutney and sambar",
        price: 129,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3_XXERKIGz5W6tychm-z0XsunXRGQ_ksz3A&s",
        category: "South Indian",
        rating: 4.4
    },
    {
        id: 12,
        name: "Masala Dosa",
        description: "Crispy dosa filled with spiced potato curry, served with chutneys",
        price: 149,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&q=80",
        category: "South Indian",
        rating: 4.5
    },
    {
        id: 16,
        name: "Idli Sambar",
        description: "Steamed rice cakes served with spicy lentil curry and coconut chutney",
        price: 89,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4zUmkSak85w2FkWxRprPzKKrTthgN40CqqQ&s",
        category: "South Indian",
        rating: 4.3
    },
    {
        id: 21,
        name: "Vada Pav",
        description: "Mumbai street food - spiced potato fritter in a bread bun",
        price: 59,
        image: "https://c8.alamy.com/comp/2BYAPTK/selective-focus-macro-shot-of-vada-pav-a-fried-potato-in-small-buns-a-popular-street-food-snack-in-mumbai-india-2BYAPTK.jpg",
        category: "South Indian",
        rating: 4.2
    },
    {
        id: 26,
        name: "Uttapam",
        description: "Thick pancake topped with vegetables and served with chutney",
        price: 119,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJW4nxF0QYVm31ak7eNxs3meEC1fgR86di3Q&s",
        category: "South Indian",
        rating: 4.3
    },
    {
        id: 27,
        name: "Medu Vada",
        description: "Crispy lentil donuts served with coconut chutney and sambar",
        price: 99,
        image: "https://www.yummytummyaarthi.com/wp-content/uploads/2022/08/medu-vada-4.jpeg",
        category: "South Indian",
        rating: 4.4
    },
    {
        id: 28,
        name: "Rava Upma",
        description: "Savory semolina porridge with vegetables and spices",
        price: 79,
        image: "https://rakskitchen.net/wp-content/uploads/2013/02/rava-upma.jpg",
        category: "South Indian",
        rating: 4.1
    },
    {
        id: 29,
        name: "Coconut Rice",
        description: "Fragrant rice cooked with coconut, curry leaves and spices",
        price: 139,
        image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=500&q=80",
        category: "South Indian",
        rating: 4.5
    },

    // North Indian dishes (9 items)
    {
        id: 2,
        name: "Butter Chicken",
        description: "Creamy tomato-based curry with tender chicken pieces",
        price: 249,
        image: "https://media.istockphoto.com/id/618457124/photo/butter-chicken-served-with-homemade-indian-naan-bread.jpg?s=612x612&w=0&k=20&c=7FoiHoDtocfPvQIaRFfFani4e5lkfMTNl_619rTTh4g=",
        category: "North Indian",
        rating: 4.7
    },
    {
        id: 7,
        name: "Chicken Tikka Masala",
        description: "Grilled chicken chunks in a creamy spiced curry sauce",
        price: 279,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80",
        category: "North Indian",
        rating: 4.6
    },
    {
        id: 9,
        name: "Chole Bhature",
        description: "Spicy chickpea curry served with fluffy fried bread",
        price: 159,
        image: "https://media.istockphoto.com/id/979914998/photo/chole-bhature-or-chick-pea-curry-and-fried-puri-served-in-terracotta-crockery-over-white.jpg?s=612x612&w=0&k=20&c=J4IEx2rfPTggG6D7l001xDLbCUt7cUJMraO-9eeZS1c=",
        category: "North Indian",
        rating: 4.3
    },
    {
        id: 17,
        name: "Rajma Chawal",
        description: "Kidney beans curry served with steamed basmati rice",
        price: 179,
        image: "https://media.istockphoto.com/id/1309964339/photo/rajma-chawal-an-indian-food.jpg?s=612x612&w=0&k=20&c=16jGWMYDvRVyTIOv-xBjH_JToctwIji_bomw2nl_JcE=",
        category: "North Indian",
        rating: 4.4
    },
    {
        id: 22,
        name: "Paneer Butter Masala",
        description: "Cottage cheese cubes in rich, creamy tomato gravy",
        price: 239,
        image: "https://media.istockphoto.com/id/1085159910/photo/malai-or-achari-paneer-in-a-gravy-made-using-red-gravy-and-green-capsicum-served-in-a-bowl.jpg?s=612x612&w=0&k=20&c=6FmgFZkqNMKM1VW_Iy7TWS_4-oeXNPLg79zl1yBoizU=",
        category: "North Indian",
        rating: 4.5
    },
    {
        id: 30,
        name: "Dal Makhani",
        description: "Rich and creamy black lentils slow-cooked with butter and cream",
        price: 189,
        image: "https://media.istockphoto.com/id/1170374719/photo/dal-makhani-at-dark-background.jpg?s=612x612&w=0&k=20&c=49yLaUAE2apakVk2AAiRQimZd98WtSjIQ0hzCzWsmns=",
        category: "North Indian",
        rating: 4.6
    },
    {
        id: 31,
        name: "Tandoori Chicken",
        description: "Marinated chicken cooked in traditional clay oven",
        price: 329,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80",
        category: "North Indian",
        rating: 4.8
    },
    {
        id: 32,
        name: "Aloo Gobi",
        description: "Dry curry of potatoes and cauliflower with aromatic spices",
        price: 149,
        image: "https://media.istockphoto.com/id/1096057548/photo/aloo-gobi-cauliflower-potato-curry.jpg?s=612x612&w=0&k=20&c=FHnOLRLfBn0zQDHsy_gutmT0iXa4D0g5vg1uxJnc_40=",
        category: "North Indian",
        rating: 4.2
    },
    {
        id: 33,
        name: "Palak Paneer",
        description: "Cottage cheese cubes in creamy spinach gravy",
        price: 219,
        image: "https://media.istockphoto.com/id/524949225/photo/palak-paneer-india.jpg?s=612x612&w=0&k=20&c=7Ht0mEeJa4JWNy1bngOUlmsY4VrWlcqYC7PAnNKu98g=",
        category: "North Indian",
        rating: 4.5
    },
 // Italian dishes (8 items)
   {
    id: 3,
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    price: 199,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80",
    category: "Italian",
    rating: 4.6
  },
  {
    id: 8,
    name: "Carbonara Pasta",
    description: "Classic Italian pasta with eggs, cheese, pancetta, and black pepper",
    price: 219,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80",
    category: "Italian",
    rating: 4.5
  },
  {
    id: 13,
    name: "Risotto alla Milanese",
    description: "Creamy Italian rice dish with saffron and parmesan cheese",
    price: 259,
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&q=80",
    category: "Italian",
    rating: 4.6
  },
  {
    id: 18,
    name: "Lasagna Bolognese",
    description: "Layered pasta with rich meat sauce and béchamel",
    price: 329,
    image: "https://media.istockphoto.com/id/504045128/photo/traditional-lasagna-made-with-minced-beef-bolognese-sauce.jpg?s=612x612&w=0&k=20&c=90c8zinW3yiBa37huz2j9YfgJHUV-51jBmBBRaYavMw=",
    category: "Italian",
    rating: 4.7
  },
  {
    id: 23,
    name: "Seafood Linguine",
    description: "Fresh linguine pasta with mixed seafood in white wine sauce",
    price: 359,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvxRvtxKp_eOAsaopJrhGbK6gdA0eTQdQEOC3aOX0MN5e6i7o&s",
    category: "Italian",
    rating: 4.8
  },
  {
    id: 34,
    name: "Pepperoni Pizza",
    description: "Classic pizza topped with spicy pepperoni and mozzarella",
    price: 229,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80",
    category: "Italian",
    rating: 4.7
  },
  {
    id: 35,
    name: "Penne Arrabbiata",
    description: "Penne pasta in spicy tomato sauce with garlic and chili",
    price: 179,
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&q=80",
    category: "Italian",
    rating: 4.4
  },
  {
    id: 36,
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
    price: 159,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80",
    category: "Italian",
    rating: 4.9
  },
  // Mexican dishes (8 items)
  {
    id: 4,
    name: "Fish Tacos",
    description: "Grilled fish with fresh salsa and avocado in soft tortillas",
    price: 229,
    image: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?w=500&q=80",
    category: "Mexican",
    rating: 4.5
  },
  {
    id: 10,
    name: "Beef Quesadilla",
    description: "Grilled tortilla filled with seasoned beef and melted cheese",
    price: 249,
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=500&q=80",
    category: "Mexican",
    rating: 4.4
  },
  {
    id: 14,
    name: "Churros with Chocolate",
    description: "Crispy fried dough pastry dusted with sugar, served with chocolate sauce",
    price: 99,
    image: "https://media.istockphoto.com/id/939303754/photo/traditional-spanish-dessert-churros.jpg?s=612x612&w=0&k=20&c=S9AxY35E3feZP-KTDyXLykRuoL7PyhLRAFRukmOTC24=",
    category: "Mexican",
    rating: 4.8
  },
  {
    id: 19,
    name: "Chicken Enchiladas",
    description: "Rolled tortillas filled with chicken and topped with spicy sauce",
    price: 279,
    image: "https://media.istockphoto.com/id/503341903/photo/chicken-fajitas.jpg?s=612x612&w=0&k=20&c=-ZcZ5gWMfxpXY1uxpRalIi4Ep0Z1SWrdb2uNzzyHwAA=",
    category: "Mexican",
    rating: 4.5
  },
  {
    id: 24,
    name: "Chicken Fajitas",
    description: "Sizzling chicken strips with peppers and onions, served with tortillas",
    price: 289,
    image: "https://media.istockphoto.com/id/491324603/photo/homemade-chicken-fajitas-with-vegetables.jpg?s=612x612&w=0&k=20&c=DrWRXmFBvIszzsAAzWveJgRyAqj9M5Q54RF8POS7-aQ=",
    category: "Mexican",
    rating: 4.6
  },
  {
    id: 37,
    name: "Guacamole & Chips",
    description: "Fresh avocado dip served with crispy tortilla chips",
    price: 129,
    image: "https://media.istockphoto.com/id/935958112/photo/guacamole-avocado-lime-tomato-onion-and-cilantro-served-with-nachos-traditional-mexican-snack.jpg?s=612x612&w=0&k=20&c=JcqMyZAsVSxhVWrpUGmftCRSekXWN6QNv--Svzto030=",
    category: "Mexican",
    rating: 4.3
  },
  {
    id: 38,
    name: "Burrito Bowl",
    description: "Rice bowl with beans, meat, salsa, cheese and fresh vegetables",
    price: 199,
    image: "https://media.istockphoto.com/id/1180275119/photo/homemade-mexican-baja-rice-bowl.jpg?s=612x612&w=0&k=20&c=4rMWlEq6f6ZkTNXj8Ckj5dxr4Htq2le1ZXfOwd5HhkY=",
    category: "Mexican",
    rating: 4.4
  },
  {
    id: 39,
    name: "Nachos Supreme",
    description: "Loaded tortilla chips with cheese, jalapeños, and all the fixings",
    price: 169,
    image: "https://media.istockphoto.com/id/1083438614/photo/nachos-supreme-mexican-food-nachos.jpg?s=612x612&w=0&k=20&c=Bxz_eofv2Tgrf3GB7UeWvJcLt4gnuFwznRyvEYcwyls=",
    category: "Mexican",
    rating: 4.5
  },
  // Japanese dishes (8 items)
  {
    id: 5,
    name: "Sushi Platter",
    description: "Fresh assorted sushi with wasabi and pickled ginger",
    price: 399,
    image: "https://media.istockphoto.com/id/1053854126/photo/all-you-can-eat-sushi.jpg?s=612x612&w=0&k=20&c=qqPJBYcxR0fgmzIFj_k2V6Mbo12hBBCucs1i5HcGYA0=",
    category: "Japanese",
    rating: 4.9
  },
  {
    id: 11,
    name: "Chicken Ramen",
    description: "Rich broth noodles with tender chicken and vegetables",
    price: 289,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80",
    category: "Japanese",
    rating: 4.7
  },
  {
    id: 15,
    name: "Tempura Prawns",
    description: "Light and crispy battered prawns served with dipping sauce",
    price: 319,
    image: "https://media.istockphoto.com/id/1295409972/photo/crispy-fried-shrimp-tempura-shrimp-tempura-japanese-national-food-delicious-and-healthy.jpg?s=612x612&w=0&k=20&c=EJX20NqAFJXzarWOkKFytDaKlUFfJ8F_tuBvoKcvsFo=",
    category: "Japanese",
    rating: 4.6
  },
  {
    id: 20,
    name: "Chicken Teriyaki Bowl",
    description: "Grilled chicken glazed with teriyaki sauce over steamed rice",
    price: 259,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80",
    category: "Japanese",
    rating: 4.6
  },
  {
    id: 25,
    name: "Miso Ramen",
    description: "Rich miso broth with tender pork, egg, and vegetables",
    price: 299,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80",
    category: "Japanese",
    rating: 4.7
  },
  {
    id: 40,
    name: "Salmon Sashimi",
    description: "Fresh sliced salmon served with wasabi and soy sauce",
    price: 349,
    image: "https://media.istockphoto.com/id/621899966/photo/sliced-salmon-sashimi-japanese-raw-food-delicious-menu.jpg?s=612x612&w=0&k=20&c=5ioBz7KYmcTCCr6KW1cpd2i0tPG_Q-eKMzU1BXyh_ZA=",
    category: "Japanese",
    rating: 4.8
  },
  {
    id: 41,
    name: "Beef Yakitori",
    description: "Grilled beef skewers with sweet soy glaze",
    price: 279,
    image: "https://media.istockphoto.com/id/823600018/photo/teriyaki-chilli-beef-sweet-sticky-skewers.jpg?s=612x612&w=0&k=20&c=JHjiruhR3wF4q-m6tjOfZtwj12T-zIH2aKSFxv5sL1Q=",
    category: "Japanese",
    rating: 4.5
  },
  {
    id: 42,
    name: "Miso Soup",
    description: "Traditional soybean paste soup with tofu and seaweed",
    price: 89,
    image: "https://media.istockphoto.com/id/479541866/photo/japanese-miso-soup-in-a-white-bowl-horizontal-top-view.jpg?s=612x612&w=0&k=20&c=HqwxSbGqixIw0PaM7W8zOj0IcuQH2TDPEVNvqKTcS9E=",
    category: "Japanese",
    rating: 4.3
  }
];

const categories = ["all", "South Indian", "North Indian", "Italian", "Mexican", "Japanese"];

const galleryImages = [
    "https://media.istockphoto.com/id/1125725514/photo/the-it-place.webp?a=1&b=1&s=612x612&w=0&k=20&c=4r42iQmBaA8Hyk41dW8NjBUZjnLKqJai6OWiMiPXdGs=",
    "https://media.istockphoto.com/id/2153912560/photo/modern-coffee-shop-interior-with-tables-coffee-maker-pastries-and-walled-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=r-jKhFS7dZXoFnTkbVx8tzhJNFwTCJpRVjMul6fZ04c=",
    "https://images.unsplash.com/photo-1538333581680-29dd4752ddf2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cmVzdGF1cmFudCUyMGludGVyaW9yfGVufDB8fDB8fHww",
];

// DOM element references
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const menuIcon = document.getElementById('menu-icon');
const searchInput = document.getElementById('search-input');
const categoryButtons = document.getElementById('category-buttons');
const priceMinSlider = document.getElementById('price-min');
const priceMaxSlider = document.getElementById('price-max');
const priceDisplay = document.getElementById('price-display');
const menuItemsContainer = document.getElementById('menu-items');
const cartBtn = document.getElementById('cart-btn');
const mobileCartBtn = document.getElementById('mobile-cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const emptyCartMessage = document.getElementById('empty-cart');
const cartFooter = document.getElementById('cart-footer');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const mobileCartCount = document.getElementById('mobile-cart-count');
const exploreMenuBtn = document.getElementById('explore-menu-btn');
const galleryImage = document.getElementById('gallery-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const galleryDots = document.getElementById('gallery-dots');

// Initialize the application
function init() {
    setupEventListeners();
    renderCategoryButtons();
    renderMenuItems();
    initializeGallery();
    updateCartDisplay();
}

// Set up event listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderMenuItems();
    });
    
    // Cart functionality
    cartBtn.addEventListener('click', openCart);
    mobileCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    // Explore menu button
    exploreMenuBtn.addEventListener('click', () => {
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Gallery navigation
    prevBtn.addEventListener('click', previousImage);
    nextBtn.addEventListener('click', nextImage);
}

// Toggle mobile menu
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    mobileNav.classList.toggle('hidden', !isMenuOpen);
    menuIcon.textContent = isMenuOpen ? '✕' : '☰';
}

// Render category buttons
function renderCategoryButtons() {
    categoryButtons.innerHTML = categories.map(category => `
        <button 
            class="category-btn ${selectedCategory === category ? 'active' : ''}"
            onclick="setCategory('${category}')"
        >
            ${category === 'all' ? 'All' : category}
        </button>
    `).join('');
}

// Set selected category
function setCategory(category) {
    selectedCategory = category;
    renderCategoryButtons();
    renderMenuItems();
}

// Filter menu items
function getFilteredItems() {
    return menuItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
        const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
        return matchesSearch && matchesCategory && matchesPrice;
    });
}

// Render menu items
function renderMenuItems() {
    const filteredItems = getFilteredItems();
    
    menuItemsContainer.innerHTML = filteredItems.map(item => `
        <div class="card">
            <div class="relative">
                <img 
                    src="${item.image}" 
                    alt="${item.name}"
                    class="w-full h-48 object-cover"
                />
                <span class="badge absolute top-2 right-2">
                    ⭐ ${item.rating}
                </span>
            </div>
            <div class="p-4">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-semibold">${item.name}</h3>
                    <span class="text-xl font-bold text-red-800">₹${item.price}</span>
                </div>
                <p class="text-gray-600 mb-4">${item.description}</p>
                <button 
                    class="btn btn-primary w-full"
                    onclick="addToCart(${item.id})"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Add item to cart
function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartDisplay();
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

// Update item quantity
function updateQuantity(itemId, newQuantity) {
    if (newQuantity === 0) {
        removeFromCart(itemId);
        return;
    }
    
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity = newQuantity;
    }
    
    updateCartDisplay();
}

// Calculate total price
function getTotalPrice() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart display
function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    mobileCartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        emptyCartMessage.classList.remove('hidden');
        cartFooter.classList.add('hidden');
        cartItemsContainer.innerHTML = '<p id="empty-cart" class="text-center text-gray-500 mt-8">Your cart is empty</p>';
    } else {
        emptyCartMessage.classList.add('hidden');
        cartFooter.classList.remove('hidden');
        
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded" />
                <div class="flex-1">
                    <h3 class="font-semibold">${item.name}</h3>
                    <p class="text-sm text-gray-600">₹${item.price}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="px-2">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `).join('');
        
        cartTotal.textContent = getTotalPrice();
        
        // Update the place order button with click handler
        const placeOrderBtn = cartFooter.querySelector('.btn-primary');
        if (placeOrderBtn) {
            placeOrderBtn.onclick = placeOrder;
        }
    }
}

// Place order function
function placeOrder() {
    if (cart.length === 0) return;
    
    // Show order confirmation
    showOrderConfirmation();
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    
    // Close cart after a short delay
    setTimeout(() => {
        closeCart();
    }, 2000);
}

// Show order confirmation
function showOrderConfirmation() {
    // Create confirmation overlay
    const confirmationOverlay = document.createElement('div');
    confirmationOverlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50';
    confirmationOverlay.id = 'order-confirmation';
    
    confirmationOverlay.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center animate-scale-in">
            <div class="w-20 h-20 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-bounce">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
            <p class="text-gray-600 mb-4">Thank you for your order. We'll start preparing your delicious meal right away.</p>
            <p class="text-sm text-gray-500">Estimated delivery time: 30-45 minutes</p>
        </div>
    `;
    
    document.body.appendChild(confirmationOverlay);
    
    // Remove confirmation after 3 seconds
    setTimeout(() => {
        confirmationOverlay.remove();
    }, 3000);
    
    // Add click to close
    confirmationOverlay.addEventListener('click', (e) => {
        if (e.target === confirmationOverlay) {
            confirmationOverlay.remove();
        }
    });
}

// Open cart
function openCart() {
    isCartOpen = true;
    cartSidebar.classList.remove('hidden');
}

// Close cart
function closeCart() {
    isCartOpen = false;
    cartSidebar.classList.add('hidden');
}

// Initialize gallery
function initializeGallery() {
    updateGalleryImage();
    renderGalleryDots();
}

// Update gallery image
function updateGalleryImage() {
    galleryImage.src = galleryImages[currentImageIndex];
    galleryImage.alt = `Ambience ${currentImageIndex + 1}`;
}

// Render gallery dots
function renderGalleryDots() {
    galleryDots.innerHTML = galleryImages.map((_, index) => `
        <button 
            class="gallery-dot ${index === currentImageIndex ? 'active' : ''}"
            onclick="setGalleryImage(${index})"
        ></button>
    `).join('');
}

// Set gallery image
function setGalleryImage(index) {
    currentImageIndex = index;
    updateGalleryImage();
    renderGalleryDots();
}

// Previous image
function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateGalleryImage();
    renderGalleryDots();
}

// Next image
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateGalleryImage();
    renderGalleryDots();
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Make functions available globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.setCategory = setCategory;
window.setGalleryImage = setGalleryImage;
window.placeOrder = placeOrder;
