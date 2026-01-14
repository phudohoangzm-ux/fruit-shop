export default function Navbar() {
    const menu = [
        { title: "Home", path: "/" },
        { title: "Shop", path: "/shop" },
        { title: "Shop Detail", path: "/shop-detail" },
        {
            title: "Pages",
            children: [
                { title: "Cart", path: "/cart" },
                { title: "Checkout", path: "/checkout" },
                { title: "Testimonial", path: "/testimonial" },
                { title: "404 Page", path: "/404" },
            ],
        },
        { title: "Contact", path: "/contact" },
    ];

    return (
        <nav className="navbar navbar-light bg-white navbar-expand-xl">
            <a href="/" className="navbar-brand">
                <h1 className="text-primary display-6">Fruitables</h1>
            </a>

            <button
                className="navbar-toggler py-2 px-3"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarCollapse"
            >
                <span className="fa fa-bars text-primary"></span>
            </button>

            <div className="collapse navbar-collapse bg-white" id="navbarCollapse">
                <div className="navbar-nav mx-auto">
                    {menu.map((item) => (
                        <ItemMenu key={item.title} data={item} />
                    ))}
                </div>

                <div className="d-flex m-3 me-0">
                    <button
                        className="btn-search btn border border-secondary btn-md-square rounded-circle bg-white me-4"
                        data-bs-toggle="modal"
                        data-bs-target="#searchModal"
                    >
                        <i className="fas fa-search text-primary"></i>
                    </button>

                    <a href="#" className="position-relative me-4 my-auto">
                        <i className="fa fa-shopping-bag fa-2x"></i>
                        <span
                            className="position-absolute bg-secondary rounded-circle d-flex align-items-center justify-content-center text-dark px-1"
                            style={{ top: "-5px", left: "15px", height: "20px", minWidth: "20px" }}
                        >
                            3
                        </span>
                    </a>

                    <a href="#" className="my-auto">
                        <i className="fas fa-user fa-2x"></i>
                    </a>
                </div>
            </div>
        </nav>
    );
}

function ItemMenu({ data }) {
    if (data.children) {
        return (
            <div className="nav-item dropdown">
                <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                >
                    {data.title}
                </a>

                <div className="dropdown-menu m-0 bg-secondary rounded-0">
                    {data.children.map((item) => (
                        <a
                            key={item.title}
                            href={item.path}
                            className="dropdown-item text-white"
                        >
                            {item.title}
                        </a>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <a href={data.path} className="nav-item nav-link">
            {data.title}
        </a>
    );
}
