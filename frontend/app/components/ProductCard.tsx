"use client";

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

const ProductCard = ({ product, onDelete, readOnly = false }: { product: Product; onDelete?: (id: string) => void; readOnly?: boolean }) => {
    return (
        <div className="card h-100 position-relative group overflow-hidden border-0 shadow-sm hover-shadow-lg transition-all">
             <div className="position-relative" style={{ height: "240px", overflow: "hidden" }}>
                <img 
                    src={product.image || "https://placehold.co/600x400/png?text=No+Image"} 
                    className="card-img-top w-100 h-100 object-fit-cover" 
                    alt={product.name}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://placehold.co/600x400/png?text=No+Image";
                    }}
                />
                 <div className="position-absolute top-0 end-0 p-3">
                     <span className="badge bg-white text-dark shadow-sm px-3 py-2 rounded-pill fw-bold">₹{product.price.toLocaleString()}</span>
                 </div>
            </div>
            
            <div className="card-body p-4 d-flex flex-column">
                <div className="mb-3">
                    <span className="badge bg-light text-secondary border mb-2 px-2 py-1 rounded-2 small fw-semibold tracking-wide">{product.brand}</span>
                    <h5 className="card-title fw-bold text-dark mb-1 text-truncate" title={product.name}>{product.name}</h5>
                </div>

                <div className="mb-4 flex-grow-1">
                    <div className="d-flex flex-wrap gap-1 mb-2">
                        {product.size.map(s => (
                            <span key={s} className="badge border text-muted fw-normal">{s}</span>
                        ))}
                    </div>
                    <div className="d-flex flex-wrap gap-1">
                        {product.color.map(c => (
                            <span key={c} className="badge border text-muted fw-normal text-capitalize">{c}</span>
                        ))}
                    </div>
                </div>

                <div className="d-flex gap-2 mt-auto pt-3 border-top">
                    {!readOnly && (
                        <>
                            <Link 
                                href={`/products/${product._id}/edit`} 
                                className="btn btn-light btn-sm flex-grow-1 text-muted fw-semibold"
                            >
                                Edit
                            </Link>
                            <button
                                className="btn btn-light btn-sm text-danger hover-danger"
                                onClick={() => onDelete && onDelete(product._id)}
                            >
                                Delete
                            </button>
                        </>
                    )}
                    <Link 
                        href={`/products/${product._id}`} 
                        className="btn btn-primary btn-sm flex-grow-1"
                    >
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
