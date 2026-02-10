"use client";

import { useState } from "react";

export interface FilterState {
    minPrice: number;
    maxPrice: number;
    size?: string[];
    color?: string[];
    brand?: string[];
}

interface FilterProps {
    onFilterChange: (filters: FilterState) => void;
}

const Sidebar = ({ onFilterChange }: FilterProps) => {
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(10000);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

    const updateFilter = (newSizes: string[], newColors: string[], newBrands: string[], price: number) => {
        onFilterChange({
            minPrice,
            maxPrice: price,
            size: newSizes,
            color: newColors,
            brand: newBrands
        });
    };

    const toggleSelection = (list: string[], item: string, setList: React.Dispatch<React.SetStateAction<string[]>>, type: 'size' | 'color' | 'brand') => {
        const newer = list.includes(item) ? list.filter(i => i !== item) : [...list, item];
        setList(newer);
        
        if (type === 'size') updateFilter(newer, selectedColors, selectedBrands, maxPrice);
        if (type === 'color') updateFilter(selectedSizes, newer, selectedBrands, maxPrice);
        if (type === 'brand') updateFilter(selectedSizes, selectedColors, newer, maxPrice);
    };

    const resetFilters = () => {
        setMinPrice(0);
        setMaxPrice(10000);
        setSelectedSizes([]);
        setSelectedColors([]);
        setSelectedBrands([]);
        onFilterChange({ minPrice: 0, maxPrice: 10000 });
    };

    return (
        <div className="card border-0 shadow-sm sticky-top" style={{ top: "100px", zIndex: 900 }}>
            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                    <h6 className="fw-bold mb-0 text-uppercase tracking-wide text-secondary" style={{ fontSize: "0.75rem", letterSpacing: "1px" }}>Filters</h6>
                    {(selectedSizes.length > 0 || selectedColors.length > 0 || selectedBrands.length > 0 || maxPrice < 10000) && (
                        <button 
                            className="btn btn-link btn-sm p-0 text-primary text-decoration-none fw-semibold" 
                            style={{ fontSize: "0.75rem" }}
                            onClick={resetFilters}
                        >
                            Reset
                        </button>
                    )}
                </div>

                {/* Price Filter */}
                <div className="mb-4 pb-2">
                    <label className="fw-bold text-dark mb-2" style={{ fontSize: "0.9rem" }}>Price Range</label>
                    <div className="range-slider">
                        <input
                            type="range"
                            className="form-range"
                            min="0"
                            max="10000"
                            step="100"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                            onMouseUp={() => updateFilter(selectedSizes, selectedColors, selectedBrands, maxPrice)}
                            onTouchEnd={() => updateFilter(selectedSizes, selectedColors, selectedBrands, maxPrice)}
                        />
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-1">
                        <span className="text-muted small">₹0</span>
                        <span className="badge bg-light text-dark border">₹{maxPrice.toLocaleString()}</span>
                    </div>
                </div>

                {/* Size Filter */}
                <div className="mb-4 pb-2">
                    <label className="fw-bold text-dark mb-2" style={{ fontSize: "0.9rem" }}>Size</label>
                    <div className="d-flex flex-wrap gap-2">
                        {["S", "M", "L", "XL", "XXL"].map((size) => (
                            <button
                                key={size}
                                onClick={() => toggleSelection(selectedSizes, size, setSelectedSizes, 'size')}
                                className={`btn btn-sm px-3 py-1 ${selectedSizes.includes(size) 
                                    ? 'btn-dark text-white shadow-sm' 
                                    : 'btn-outline-secondary border-0 bg-light text-dark'}`}
                                style={{
                                    borderRadius: "8px", 
                                    transition: "all 0.2s",
                                    fontSize: "0.85rem",
                                    fontWeight: 500
                                }}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Color Filter */}
                <div className="mb-4 pb-2">
                    <label className="fw-bold text-dark mb-2" style={{ fontSize: "0.9rem" }}>Color</label>
                    <div className="d-flex flex-wrap gap-2">
                        {["white", "purple", "blue", "black", "red", "green"].map((color) => (
                            <button
                                key={color}
                                onClick={() => toggleSelection(selectedColors, color, setSelectedColors, 'color')}
                                className="rounded-circle border-0 position-relative d-flex align-items-center justify-content-center"
                                style={{
                                    width: "32px",
                                    height: "32px",
                                    backgroundColor: color,
                                    border: color === 'white' ? '1px solid #e2e8f0' : 'none',
                                    boxShadow: selectedColors.includes(color) 
                                        ? `0 0 0 2px white, 0 0 0 4px ${color === 'white' ? '#CBD5E1' : color}` 
                                        : "inset 0 2px 4px rgba(0,0,0,0.1)",
                                    transition: "all 0.2s",
                                    transform: selectedColors.includes(color) ? "scale(1.1)" : "scale(1)"
                                }}
                                title={color}
                            >
                                {selectedColors.includes(color) && (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color === 'white' ? 'black' : 'white'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Brand Filter */}
                <div>
                    <label className="fw-bold text-dark mb-2" style={{ fontSize: "0.9rem" }}>Brand</label>
                    <div className="d-flex flex-column gap-2">
                        {["Levi's", "H&M", "Zara", "Nike", "Adidas"].map((brand) => (
                            <div className="form-check custom-checkbox" key={brand}>
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id={`brand-${brand}`}
                                    checked={selectedBrands.includes(brand)}
                                    onChange={() => toggleSelection(selectedBrands, brand, setSelectedBrands, 'brand')}
                                    style={{ cursor: "pointer", borderColor: "#cbd5e1" }}
                                />
                                <label className="form-check-label text-muted user-select-none" htmlFor={`brand-${brand}`} style={{ cursor: "pointer", fontSize: "0.9rem" }}>
                                    {brand}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
