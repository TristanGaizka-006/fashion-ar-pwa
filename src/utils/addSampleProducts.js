// src/utils/addSampleProducts.js
// Script untuk menambahkan sample products dengan 3D models
// Jalankan sekali di browser console atau buat button untuk trigger

import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const sampleProducts = [
  {
    name: "Classic White T-Shirt",
    price: 150000,
    category: "shirt",
    description: "Premium cotton t-shirt with a comfortable fit. Perfect for casual wear.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    arEnabled: true,
    model3D: "https://modelviewer.dev/shared-assets/models/Astronaut.glb", // Placeholder
    sizes: ["S", "M", "L", "XL"],
    colors: ["white", "black", "grey"]
  },
  {
    name: "Blue Denim Jacket",
    price: 450000,
    category: "jacket",
    description: "Stylish denim jacket with vintage wash. A wardrobe essential.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400",
    arEnabled: true,
    model3D: "https://modelviewer.dev/shared-assets/models/Astronaut.glb", // Placeholder
    sizes: ["S", "M", "L", "XL"],
    colors: ["blue", "black"]
  },
  {
    name: "Black Casual Pants",
    price: 300000,
    category: "pants",
    description: "Comfortable black pants suitable for both casual and semi-formal occasions.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400",
    arEnabled: false,
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["black", "navy", "khaki"]
  },
  {
    name: "Floral Summer Dress",
    price: 350000,
    category: "dress",
    description: "Light and breezy summer dress with beautiful floral patterns.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
    arEnabled: true,
    model3D: "https://modelviewer.dev/shared-assets/models/Astronaut.glb", // Placeholder
    sizes: ["XS", "S", "M", "L"],
    colors: ["floral", "white"]
  },
  {
    name: "Grey Casual Hoodie",
    price: 280000,
    category: "hoodie",
    description: "Cozy hoodie perfect for cool weather. Made from soft cotton blend.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
    arEnabled: true,
    model3D: "https://modelviewer.dev/shared-assets/models/Astronaut.glb", // Placeholder
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["grey", "black", "navy"]
  },
  {
    name: "White Canvas Sneakers",
    price: 420000,
    category: "shoes",
    description: "Classic white sneakers that go with everything. Comfortable all-day wear.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    arEnabled: false,
    sizes: ["39", "40", "41", "42", "43", "44"],
    colors: ["white", "black"]
  }
];

export const addSampleProductsToFirebase = async () => {
  try {
    console.log('Adding sample products to Firebase...');
    
    for (const product of sampleProducts) {
      const docRef = await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: new Date(),
        stock: Math.floor(Math.random() * 50) + 10, // Random stock 10-60
      });
      
      console.log(`✅ Added: ${product.name} (ID: ${docRef.id})`);
    }
    
    console.log('🎉 All sample products added successfully!');
    return { success: true, count: sampleProducts.length };
  } catch (error) {
    console.error('❌ Error adding products:', error);
    return { success: false, error };
  }
};

// Export untuk digunakan di komponen
export default addSampleProductsToFirebase;
