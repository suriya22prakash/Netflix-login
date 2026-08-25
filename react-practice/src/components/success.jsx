
import "../App.css"

function Success() {
    return (
        <main className="dashboard-page">
            <header className="dashboard-header">
                <span className="brand-name">NETFLIX</span>
                <button className="profile-button" aria-label="Open profile">JD</button>
            </header>

            <section className="dashboard-hero">
                <p className="dashboard-eyebrow">YOUR ACCOUNT</p>
                <h1>Welcome to your dashboard</h1>
                <p className="dashboard-subtitle">Your next great story starts here.</p>
                <button className="dashboard-action">Browse movies</button>
            </section>

            <section className="dashboard-stats" aria-label="Account summary">
                <article className="dashboard-stat">
                    <strong>Unlimited</strong>
                    <span>Entertainment</span>
                </article>
                <article className="dashboard-stat">
                    <strong>4K</strong>
                    <span>Ultra HD available</span>
                </article>
                <article className="dashboard-stat">
                    <strong>Anytime</strong>
                    <span>Watch on any device</span>
                </article>
            </section>
        </main>
    )
}

export default Success 