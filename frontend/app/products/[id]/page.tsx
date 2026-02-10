"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Product {
    _id: string;
    name: string;
    size: string[];
    color: string[];
    brand: string;
    price: number;
    desc: string;
    image?: string;
}

export default function ProductDetails() {
    const params = useParams();
    const id = params.id;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        fetch(`http://localhost:4006/api/v1/product/${id}`)
            .then(res => res.json())
            .then(data => {
                if (data.success) setProduct(data.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div className="min-vh-100 pb-5 bg-light">
            <Navbar />
            <div className="container mt-5">
                <div className="glass-panel p-5 rounded-4 shadow-lg mx-auto" style={{ maxWidth: "800px" }}>
                    <div className="d-flex flex-column gap-4">
                        <div className="d-flex justify-content-between align-items-center border-bottom pb-4 mb-2">
                             <div>
                                <h1 className="fw-bold mb-2 text-main display-6">{product.name}</h1>
                                <span className="badge badge-soft-primary px-3 py-2 fs-6">{product.brand}</span>
                             </div>
                             <h2 className="text-primary fw-bold mb-0">₹{product.price.toLocaleString()}</h2>
                        </div>

                        <div className="row g-5">
                            <div className="col-md-8">
                                <h5 className="fw-bold text-muted mb-3 text-uppercase small ls-1">Description</h5>
                                <p className="text-secondary lh-lg fs-5">{product.desc}</p>
                            </div>
                            <div className="col-md-4">
                                <div className="mb-4">
                                    <h6 className="fw-bold text-muted mb-3 text-uppercase small ls-1">Available Sizes</h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        {product.size?.map((s: string) => (
                                            <span key={s} className="badge border text-dark fw-normal px-3 py-2 bg-white">{s}</span>
                                        )) || "N/A"}
                                    </div>
                                </div>
                                <div>
                                    <h6 className="fw-bold text-muted mb-3 text-uppercase small ls-1">Available Colors</h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        {product.color?.map((c: string) => (
                                            <span key={c} className="badge border text-dark fw-normal px-3 py-2 bg-white text-capitalize">{c}</span>
                                        )) || "N/A"}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 pt-4 border-top text-end">
                            <Link href="/" className="btn btn-outline-secondary px-4 fw-semibold rounded-pill">
                                &larr; Back to Products
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
