export default function PrivacyPage() {
    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem', maxWidth: '800px' }}>
            <h1>Privacy Policy</h1>
            <p style={{ marginTop: '1rem', opacity: 0.8 }}>Last updated: {new Date().toLocaleDateString()}</p>

            <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <section>
                    <h3>1. Introduction</h3>
                    <p>Welcome to Alavatu. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or use our application.</p>
                </section>

                <section>
                    <h3>2. Data We Collect</h3>
                    <p>We collect data to provide the best experience possible. This includes:</p>
                    <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                        <li>Identity Data (name, username)</li>
                        <li>Contact Data (email address)</li>
                        <li>Usage Data (how you use our website and services)</li>
                        <li>Goal Data (goals you set and your progress)</li>
                    </ul>
                </section>

                <section>
                    <h3>3. How We Use Your Data</h3>
                    <p>We use your data to:</p>
                    <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                        <li>Provide and improve our services</li>
                        <li>Personalize your experience (AI plan generation)</li>
                        <li>Communicate with you about updates and features</li>
                    </ul>
                </section>

                <section>
                    <h3>4. Data Security</h3>
                    <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way.</p>
                </section>
            </div>
        </div>
    )
}
