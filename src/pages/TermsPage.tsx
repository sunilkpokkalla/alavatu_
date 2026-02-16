export default function TermsPage() {
    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem', maxWidth: '800px' }}>
            <h1>Terms of Service</h1>
            <p style={{ marginTop: '1rem', opacity: 0.8 }}>Last updated: {new Date().toLocaleDateString()}</p>

            <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <section>
                    <h3>1. Agreement to Terms</h3>
                    <p>By accessing or using Alavatu, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
                </section>

                <section>
                    <h3>2. Use License</h3>
                    <p>Permission is granted to temporarily download one copy of the materials (information or software) on Alavatu's website for personal, non-commercial transitory viewing only.</p>
                </section>

                <section>
                    <h3>3. Acceptable Use</h3>
                    <p>You agree not to use the service to:</p>
                    <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                        <li>Violate any laws or regulations</li>
                        <li>Infringe upon the rights of others</li>
                        <li>Harass, abuse, or harm another person</li>
                        <li>Upload malicious code or content</li>
                    </ul>
                </section>

                <section>
                    <h3>4. Disclaimer</h3>
                    <p>The materials on Alavatu's website are provided on an 'as is' basis. Alavatu makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
                </section>
            </div>
        </div>
    )
}
