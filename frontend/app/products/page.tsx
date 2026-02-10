"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SidebarFilter, { FilterState } from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import Link from "next/link";

interface Product {
  _id: string;
  name: string;
  size: string[];
  color: string[];
  brand: string;
  price: number;
  image?: string;
}

export default function PublicProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<FilterState>({ minPrice: 0, maxPrice: 10000 });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (debouncedSearch) params.append("search", debouncedSearch);
        
        // Add sidebar filters
        (Object.keys(filters) as (keyof FilterState)[]).forEach((key) => {
          const value = filters[key];
          if (Array.isArray(value) && value.length > 0) {
            params.append(key, value.join(","));
          } else if (value !== undefined && value !== null && value !== 0) {
             params.append(key, String(value));
          }
        });

        const res = await fetch(`http://localhost:4006/api/v1/products/search?${params.toString()}`);
        const data = await res.json();
        if (data.success) setProducts(data.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch, filters]);

  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      
      <main className="container py-4">

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5 gap-3">
          <div>
            <h1 className="fw-bold mb-1 display-6 text-dark">Our Collection</h1>
            <p className="text-muted mb-0">Browse our latest products.</p>
          </div>
          
          {/* Back to Dashboard */}
          <Link href="/" className="btn btn-outline-secondary px-4 py-2 rounded-pill shadow-sm d-flex align-items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Dashboard</span>
          </Link>
        </div>

        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-lg-3">
            <SidebarFilter onFilterChange={setFilters} />
          </div>
          <div className="col-lg-9">
            {/* Search Bar */}
            <div className="mb-4">
              <div className="position-relative">
                <input
                  type="text"
                  className="form-control form-control-lg border-0 shadow-sm ps-5 rounded-4"
                  placeholder="Search for products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ backgroundColor: "white" }}
                />
                <span className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </span>
              </div>
            </div>

            {loading ? (
              <div className="d-flex justify-content-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : products.length > 0 ? (
              <div className="row g-4">
                {products.map((p) => (
                  <div className="col-md-6 col-xl-4" key={p._id}>
                    <ProductCard product={p} readOnly={true} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <h3 className="text-muted fw-bold">No products found</h3>
                <p className="text-muted">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
