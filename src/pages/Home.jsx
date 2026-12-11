import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">
            <header className="home-header">
                <div className="home-brand">
                    <span className="brand-mark">EMS</span>
                    <span>Employee Management System</span>
                </div>
                <Link className="home-login-link" to="/login">Admin Login</Link>
            </header>

            <main className="home-hero">
                <div className="home-hero-content">
                    <span className="eyebrow">EMPLOYEE MANAGEMENT PORTAL</span>
                    <h1>Employee Management System</h1>
                    <p>
                        A simple and secure platform to manage employee records,
                        departments and administration from one place.
                    </p>
                    <Link className="primary-link-button" to="/login">
                        Admin Login <span aria-hidden="true">→</span>
                    </Link>
                    <div className="home-highlights">
                        <span>✓ Secure admin access</span>
                        <span>✓ Employee records</span>
                        <span>✓ Department overview</span>
                    </div>
                </div>

                <div className="home-hero-art" aria-hidden="true">
                    <div className="art-card art-card-main">
                        <div className="art-card-top">
                            <span className="art-dot" />
                            <span className="art-dot" />
                            <span className="art-dot" />
                        </div>
                        <div className="art-title-line" />
                        <div className="art-stat-row">
                            <div className="art-stat">
                                <span className="art-stat-icon">♙</span>
                                <div className="art-line art-line-wide" />
                                <div className="art-line art-line-short" />
                            </div>
                            <div className="art-stat">
                                <span className="art-stat-icon art-green">▦</span>
                                <div className="art-line art-line-wide" />
                                <div className="art-line art-line-short" />
                            </div>
                        </div>
                        <div className="art-table">
                            <div /><div /><div />
                            <div /><div /><div />
                            <div /><div /><div />
                        </div>
                    </div>
                    <div className="art-floating-badge">✓ Organized records</div>
                </div>
            </main>

            <footer className="home-footer">
                Employee Management System · Admin Portal
            </footer>
        </div>
    );
}

export default Home;