"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import { useRouter } from "next/navigation";

export default function CreateProduct() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        desc: "",
        image: "",
        brand: "",
        size: [] as string[],
        color: [] as string[],
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, type: "size" | "color") => {
        const { value, checked } = e.target;
        let updated = [...formData[type]];
        if (checked) {
            updated.push(value);
        } else {
            updated = updated.filter((item) => item !== value);
        }
        setFormData({ ...formData, [type]: updated });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:4006/api/v1/product/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.success) {
                alert("Product Created!");
                router.push("/");
            } else {
                alert("Error: " + data.message);
            }
        } catch (err) {
            console.error(err);
            alert("Failed to submit");
        }
    };

    return (
        <div className="min-vh-100 pb-5 bg-light">
            <Navbar />
            <div className="container mt-4">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-xl-6">
                         <div className="glass-panel p-5 rounded-4 shadow-lg">
                            <h2 className="text-center fw-bold mb-4 text-main">Create New Product</h2>
                            <p className="text-center text-muted mb-5">Fill in the details below to add a new item to your inventory.</p>
                            
                            <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
                                <div>
                                    <label className="form-label fw-bold text-muted small text-uppercase ls-1">Product Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg bg-white" 
                                        name="name" 
                                        placeholder="e.g. Classic Denim Jacket"
                                        value={formData.name} 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                <div>
                                    <label className="form-label fw-bold text-muted small text-uppercase ls-1">Image URL</label>
                                    <input 
                                        type="url" 
                                        className="form-control form-control-lg bg-white" 
                                        name="image" 
                                        placeholder="https://example.com/image.jpg"
                                        value={formData.image} 
                                        onChange={handleChange} 
                                    />
                                </div>

                                <div className="row">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold text-muted small text-uppercase ls-1">Price (₹)</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-white border-end-0 text-muted">₹</span>
                                            <input 
                                                type="number" 
                                                className="form-control form-control-lg bg-white border-start-0 ps-0" 
                                                name="price"
                                                placeholder="0.00" 
                                                value={formData.price} 
                                                onChange={handleChange} 
                                                required 
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                         <label className="form-label fw-bold text-muted small text-uppercase ls-1">Brand</label>
                                        <select 
                                            className="form-select form-select-lg bg-white" 
                                            name="brand" 
                                            value={formData.brand} 
                                            onChange={handleChange} 
                                            required
                                        >
                                            <option value="">Select Brand</option>
                                            <option value="Nike">Nike</option>
                                            <option value="Levi's">Levi&apos;s</option>
                                            <option value="Zara">Zara</option>
                                            <option value="H&M">H&M</option>
                                            <option value="H&M">Puman</option>
                                            <option value="H&M">Adidas</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label fw-bold text-muted small text-uppercase ls-1 mb-3">Available Sizes</label>
                                    <div className="d-flex gap-2 flex-wrap">
                                        {["S", "M", "L", "XL", "XXL"].map(s => (
                                            <label key={s} className={`btn ${formData.size.includes(s) ? 'btn-primary' : 'btn-outline-light text-muted border'} btn-sm px-3 rounded-pill`}>
                                                <input 
                                                    type="checkbox" 
                                                    className="d-none"
                                                    value={s} 
                                                    checked={formData.size.includes(s)}
                                                    onChange={(e) => handleCheckboxChange(e, "size")} 
                                                />
                                                {s}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label fw-bold text-muted small text-uppercase ls-1 mb-3">Available Colors</label>
                                    <div className="d-flex gap-2 flex-wrap">
                                        {["white", "purple", "blue", "black", "yellow", "green",].map(c => (
                                            <label key={c} className={`btn ${formData.color.includes(c) ? 'btn-primary' : 'btn-outline-light text-muted border'} btn-sm px-3 rounded-pill text-capitalize`}>
                                                <input 
                                                    type="checkbox" 
                                                    className="d-none" 
                                                    value={c} 
                                                    checked={formData.color.includes(c)}
                                                    onChange={(e) => handleCheckboxChange(e, "color")} 
                                                />
                                                {c}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label fw-bold text-muted small text-uppercase ls-1">Description</label>
                                    <textarea 
                                        className="form-control bg-white" 
                                        rows={4} 
                                        name="desc" 
                                        placeholder="Describe the product details..."
                                        value={formData.desc} 
                                        onChange={handleChange} 
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg w-100 py-3 mt-2 fw-bold shadow-lg">
                                    Create Product
                                </button>
                                <button type="button" onClick={() => router.back()} className="btn btn-link text-muted text-decoration-none">
                                    Cancel
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
