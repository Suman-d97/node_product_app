import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg sticky-top glass-panel mb-4" style={{ zIndex: 1000 }}>
            <div className="container-fluid px-4">
                <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" href="/">
                    <span className="text-gradient fs-3" style={{ letterSpacing: "-1px" }}>PRODUCT CRUD</span>
                </Link>
                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3 ms-4">
                        <li className="nav-item">
                        
                            <Link className="nav-link text-muted fw-semibold" aria-current="page" href="/products">
                                Products
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-muted fw-semibold" href="/">
                                Dashboard
                            </Link>
                        </li>
                    </ul>
                    <div className="d-flex gap-2">
                        <Link href="/signin" className="btn btn-outline-primary btn-sm px-3 rounded-pill">
                            Sign In
                        </Link>
                        <Link href="/signup" className="btn btn-primary btn-sm px-3 rounded-pill text-white shadow-sm">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
