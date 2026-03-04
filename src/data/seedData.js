export const SEED_PRODUCTS = [
  {
    id: 'p1', name: 'boAt Airdopes 141 TWS Earbuds', category: 'Electronics',
    platform: 'Amazon', originalPrice: 1499, cashback: 299, active: true, maxPerDay: 15,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=400&fit=crop',
    purchaseLink: 'https://amazon.in',
    description: 'True wireless earbuds with 42H total playtime, IPX4 water resistance, ASAP Charge technology, and environmental noise cancellation for crystal clear calls.',
    instructions: '1. Purchase using the link above.\n2. Wait for delivery (3–4 days).\n3. Post a 4★ or 5★ review on Amazon mentioning sound quality and battery life.\n4. Upload a clear screenshot of your posted review within 5 days.',
  },
  {
    id: 'p2', name: 'Prestige Iris 750W Mixer Grinder', category: 'Kitchen',
    platform: 'Flipkart', originalPrice: 2299, cashback: 450, active: true, maxPerDay: 10,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=400&fit=crop',
    purchaseLink: 'https://flipkart.com',
    description: '750W motor, 3 stainless steel jars, 3-speed control with incher. ISI certified with 2-year warranty. Perfect for Indian cooking.',
    instructions: '1. Purchase via Flipkart link.\n2. Use for at least 2 days.\n3. Write a review (min 80 words) about performance and build quality.\n4. Upload review screenshot within 7 days.',
  },
  {
    id: 'p3', name: 'Himalaya Neem Face Wash 150ml', category: 'Beauty',
    platform: 'Amazon', originalPrice: 185, cashback: 80, active: true, maxPerDay: 25,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=400&fit=crop',
    purchaseLink: 'https://amazon.in',
    description: 'Purifying neem face wash with turmeric extract. Controls oil, removes impurities, and keeps skin fresh. Dermatologically tested.',
    instructions: '1. Purchase single or pack.\n2. Use for at least 3 days.\n3. Review must mention skin type and product effectiveness.\n4. Upload proof within 5 days of posting.',
  },
  {
    id: 'p4', name: 'Wildcraft 30L Hiking Backpack', category: 'Sports',
    platform: 'Flipkart', originalPrice: 1799, cashback: 380, active: true, maxPerDay: 8,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=400&fit=crop',
    purchaseLink: 'https://flipkart.com',
    description: 'Water-resistant 30L backpack with laptop compartment, multiple organizer pockets, and ergonomic straps designed for trekking.',
    instructions: '1. Purchase via Flipkart.\n2. Use for at least 2 days before reviewing.\n3. Mention capacity, comfort, and build quality.\n4. 5-star rating required. Upload screenshot within 7 days.',
  },
  {
    id: 'p5', name: 'Havells Cista 1200mm Ceiling Fan', category: 'Home',
    platform: 'Amazon', originalPrice: 3499, cashback: 600, active: true, maxPerDay: 5,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop',
    purchaseLink: 'https://amazon.in',
    description: 'Energy efficient BLDC motor fan with remote control, 5 speed settings, timer function, and premium metallic finish. 30% energy savings.',
    instructions: '1. Install and run for at least 3 days.\n2. Review must cover airflow, noise level, and remote.\n3. Include a photo of the installed fan in your review.',
  },
  {
    id: 'p6', name: 'Mi Smart Band 7 Fitness Tracker', category: 'Electronics',
    platform: 'Flipkart', originalPrice: 2999, cashback: 350, active: true, maxPerDay: 12,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=400&fit=crop',
    purchaseLink: 'https://flipkart.com',
    description: '1.62" AMOLED display, 110+ workout modes, blood oxygen & heart rate monitoring, 14-day battery life, 5ATM water resistance.',
    instructions: '1. Wear the band for at least 3 days.\n2. Review must cover display, tracking accuracy, and battery life.\n3. Upload review screenshot within 5 days.',
  },
  {
    id: 'p7', name: 'Fujifilm Instax Mini 11 Camera', category: 'Electronics',
    platform: 'Amazon', originalPrice: 6499, cashback: 800, active: false, maxPerDay: 6,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=400&fit=crop',
    purchaseLink: 'https://amazon.in',
    description: 'Instant film camera with automatic exposure, selfie mode, close-up lens, and fun pastel color options. Perfect as a gift.',
    instructions: '1. Purchase via Amazon.\n2. Take at least 5 test photos.\n3. Review must include a scanned sample print.\n4. 5-star review required. Upload within 7 days.',
  },
  {
    id: 'p8', name: 'Lakme Sun Expert SPF 50 Sunscreen', category: 'Beauty',
    platform: 'Amazon', originalPrice: 349, cashback: 120, active: true, maxPerDay: 20,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=400&fit=crop',
    purchaseLink: 'https://amazon.in',
    description: 'Ultra matte SPF 50 PA+++ sunscreen with Vitamin C. Lightweight, non-sticky, protects from UVA/UVB. Suitable for oily skin.',
    instructions: '1. Use daily for at least 5 days.\n2. Mention your skin type and whether it leaves a white cast.\n3. Upload review proof within 7 days.',
  },
]

export const SEED_USERS = [
  {
    id: 'u1', name: 'Admin User', email: 'admin@reviewcash.in', password: 'admin123',
    role: 'admin', verified: true, upi: '', wallet: 0, bank: {}, phone: '', joined: '2024-01-01',
  },
  {
    id: 'u2', name: 'Rahul Sharma', email: 'rahul@example.com', password: 'test123',
    role: 'user', verified: true, upi: 'rahul@upi',
    wallet: 150, bank: { name: 'Rahul Sharma', accNo: '123456789012', ifsc: 'SBIN0001234' },
    phone: '9876543210', joined: '2024-01-05',
  },
  {
    id: 'u3', name: 'Priya Patel', email: 'priya@example.com', password: 'test123',
    role: 'user', verified: true, upi: 'priya@paytm',
    wallet: 0, bank: {}, phone: '9123456789', joined: '2024-01-10',
  },
]

export const SEED_ORDERS = [
  {
    id: 'o1', userId: 'u2', productId: 'p1', externalOrderId: '404-1234567-8901234',
    screenshot: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
    purchaseDate: '2024-01-18', deliveryDate: '2024-01-21',
    status: 'review_submitted', adminNote: '', verifiedAt: '2024-01-19', createdAt: '2024-01-18',
  },
  {
    id: 'o2', userId: 'u2', productId: 'p3', externalOrderId: 'IN-98765432',
    screenshot: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
    purchaseDate: '2024-01-20', deliveryDate: null,
    status: 'verified', adminNote: '', verifiedAt: '2024-01-20', createdAt: '2024-01-20',
  },
  {
    id: 'o3', userId: 'u3', productId: 'p2', externalOrderId: 'FK-55443322',
    screenshot: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
    purchaseDate: '2024-01-22', deliveryDate: null,
    status: 'pending_verification', adminNote: '', verifiedAt: null, createdAt: '2024-01-22',
  },
  {
    id: 'o4', userId: 'u3', productId: 'p6', externalOrderId: 'FK-77889900',
    screenshot: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
    purchaseDate: '2024-01-23', deliveryDate: '2024-01-27',
    status: 'delivered', adminNote: '', verifiedAt: '2024-01-24', createdAt: '2024-01-23',
  },
]

export const SEED_REVIEWS = [
  {
    id: 'r1', orderId: 'o1', userId: 'u2',
    screenshot: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400',
    reviewLink: 'https://amazon.in/review/abc',
    reviewText: 'Great product! Sound quality is amazing, battery lasts very long. Highly recommend to everyone.',
    status: 'submitted', adminFeedback: '', submittedAt: '2024-01-22',
  },
]

export const SEED_CASHBACKS = []
