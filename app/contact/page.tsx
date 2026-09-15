const socials = [
  { label: 'GitHub Profile', href: 'https://github.com/RajendraKumar08' },
  { label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/rajendra-kumar-250081275/' },
  { label: 'Instagram Profile', href: 'https://www.instagram.com/rajendra_parmar_08/' },
  { label: 'Payal Fabrics', href: 'https://www.payalfabricstore.com/' },
]

const reels = [
  { label: 'Instagram Reel 1', href: 'https://www.instagram.com/p/DPRK8Z5jwBP/' },
  { label: 'Instagram Reel 2', href: 'https://www.instagram.com/p/DHL-tKBSB2t/' },
  { label: 'Instagram Reel 3', href: 'https://www.instagram.com/p/DM4jBwlo4tb/' },
]

export default function ContactPage() {
  return (
    <div className="container page-section reveal">
      <div className="section-heading">
        <span className="section-kicker">Contact</span>
        <h1>Let&apos;s build something meaningful, useful, and memorable.</h1>
      </div>

      <div className="contact-grid">
        <div className="glass-panel">
          <h2>Reach out</h2>
          <div className="contact-stack">
            <a href="tel:+918233880779">+91-8233880779</a>
            <a href="mailto:rkdprjrt343040@gmail.com">rkdprjrt343040@gmail.com</a>
            <a href="mailto:rajnedra.20241080@mmnit.ac.in">rajnedra.20241080@mmnit.ac.in</a>
          </div>
        </div>

        <div className="glass-panel">
          <h2>Socials</h2>
          <div className="link-stack">
            {socials.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-panel extra-space reveal">
        <h2>Instagram Portfolio</h2>
        <div className="link-stack">
          {reels.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
