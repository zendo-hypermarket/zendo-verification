"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { BiCategory, BiDrink } from "react-icons/bi";
import { IoFastFoodOutline } from "react-icons/io5";
import { MdOutlineCleaningServices } from "react-icons/md";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import CategorySelector from "./CategorySelector";
import { mainCategories } from "../data/categoriesData";
import { products } from "../data/sampleAApidata";

type SubCategory = {
  name: string;
  items: string[];
};

type MainCategory = {
  name: string;
  icon: React.ElementType;
  subCategories: SubCategory[];
};

export default function PopularProducts() {
  const router = useRouter();
  const [activeMainCategory, setActiveMainCategory] = useState<string>("All");
  const [activeSubCategory, setActiveSubCategory] = useState<string>("All");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [addedItems, setAddedItems] = useState<number[]>([]);
  const [wishlistItems, setWishlistItems] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const productsPerPage = 8;

  const handleAddToCart = (productId: number) => {
    if (addedItems.includes(productId)) {
      setAddedItems(addedItems.filter((id) => id !== productId));
    } else {
      setAddedItems([...addedItems, productId]);
    }
  };

  const handleToggleWishlist = (productId: number) => {
    if (wishlistItems.includes(productId)) {
      setWishlistItems(wishlistItems.filter((id) => id !== productId));
    } else {
      setWishlistItems([...wishlistItems, productId]);
    }
  };

  const handleMainCategoryClick = (categoryName: string) => {
    setActiveMainCategory(categoryName);
    setActiveSubCategory("All");
    setCurrentPage(1);
    if (categoryName === "All") {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(categoryName);
    }
  };

  const handleSubCategoryClick = (subCategoryName: string) => {
    setActiveSubCategory(subCategoryName);
    setCurrentPage(1);
  };

  const filteredProducts = products.filter((product) => {
    if (activeMainCategory === "All") return true;
    if (
      activeMainCategory !== "All" &&
      product.mainCategory !== activeMainCategory
    )
      return false;
    if (activeSubCategory === "All") return true;
    return product.subCategory === activeSubCategory;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 py-6 md:py-8">
      {/* Header & Category Selector Section */}
      <CategorySelector
        mainCategories={mainCategories}
        activeMainCategory={activeMainCategory}
        activeSubCategory={activeSubCategory}
        expandedCategory={expandedCategory}
        handleMainCategoryClick={handleMainCategoryClick}
        handleSubCategoryClick={handleSubCategoryClick}
      />

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            hoveredCard={hoveredCard}
            setHoveredCard={setHoveredCard}
            addedItems={addedItems}
            wishlistItems={wishlistItems}
            handleAddToCart={handleAddToCart}
            handleToggleWishlist={handleToggleWishlist}
            onClick={() => {
              router.push(`/product/${product.id}`);
            }}
          />
        ))}
      </div>

      {/* No Products Message */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-16 animate-in fade-in duration-300">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-500 text-lg font-medium">
            No products found in this category.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Try selecting a different category or subcategory.
          </p>
        </div>
      )}

      {/* Pagination UI */}
      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
