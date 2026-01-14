import Navbar from "./Navbar";

export default function Header() {
    return (
        <>
            <div className="container-fluid fixed-top">
                <div className="container topbar bg-primary d-none d-lg-block">
                    <div className="d-flex justify-content-between">
                        <div className="top-info ps-2">
                            <small className="me-3">
                                <i className="fas fa-map-marker-alt me-2 text-secondary"></i>
                                <a href="#" className="text-white">Akari City</a>
                            </small>
                            <small className="me-3">
                                <i className="fas fa-envelope me-2 text-secondary"></i>
                                <a href="#" className="text-white">phudohoang@gmail.com</a>
                            </small>
                        </div>
                        <div className="top-link pe-2">
                            <a href="#" className="text-white"><small>Privacy Policy</small>/</a>
                            <a href="#" className="text-white"><small>Terms of Use</small>/</a>
                            <a href="#" className="text-white"><small>Sales and Refunds</small></a>
                        </div>
                    </div>
                </div>

                <div className="container px-0">
                    <Navbar />
                </div>
            </div>

            {/* SEARCH MODAL */}
            <div className="modal fade" id="searchModal" tabIndex="-1">
                <div className="modal-dialog modal-fullscreen">
                    <div className="modal-content rounded-0">
                        <div className="modal-header">
                            <h5 className="modal-title">Search by keyword</h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>
                        <div className="modal-body d-flex align-items-center">
                            <div className="input-group w-75 mx-auto">
                                <input
                                    type="search"
                                    className="form-control p-3"
                                    placeholder="...."
                                />
                                <span className="input-group-text p-3">
                                    <i className="fa fa-search"></i>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
