export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        {/* column 1: brand + subscribe */}
        <div className="footer__col footer__col--brand">
          <h2 className="footer__logo">Exclusive</h2>
          <h3 className="footer__subscribe">Subscribe</h3>
          <p className="footer__offer">Get 10% off your first order</p>

          <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
            <input
              className="footer__input"
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
            />
            <button className="footer__send" type="submit" aria-label="Subscribe">
              <img src="/icon-send.png" alt="" width="24" height="24" />
            </button>
          </form>
        </div>

        {/* column 2: support */}
        <div className="footer__col">
          <h3 className="footer__heading">Support</h3>
          <p className="footer__address">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <a href="mailto:exclusive@gmail.com">exclusive@gmail.com</a>
          <a href="tel:+88015888889999">+88015-88888-9999</a>
        </div>

        {/* column 3: account */}
        <div className="footer__col">
          <h3 className="footer__heading">Account</h3>
          <a href="/account">My Account</a>
          <a href="/signup">Login / Register</a>
          <a href="/cart">Cart</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/shop">Shop</a>
        </div>

        {/* column 4: quick links */}
        <div className="footer__col">
          <h3 className="footer__heading">Quick Link</h3>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms Of Use</a>
          <a href="/faq">FAQ</a>
          <a href="/contact">Contact</a>
        </div>

        {/* column 5: download app */}
        <div className="footer__col footer__col--app">
          <h3 className="footer__heading">Download App</h3>
          <p className="footer__note">Save $3 with App New User Only</p>

          <div className="footer__stores">
            <img src="QrCode.png" alt="QR code" width="80" height="80" />
            <div className="footer__badges">
              <a href="#google-play">
                <img src="/G-link.png" alt="Get it on Google Play" width="110" height="36" />
              </a>
              <a href="#app-store">
                <img src="/apple-link.png" alt="Download on the App Store" width="110" height="36" />
              </a>
            </div>
          </div>

          <div className="footer__social">
            <a href="#facebook" aria-label="Facebook">
              <img src="/Icon-Facebook.png" alt="" width="24" height="24" />
            </a>
            <a href="#twitter" aria-label="Twitter">
              <img src="/Icon-Twitter.png" alt="" width="24" height="24" />
            </a>
            <a href="#instagram" aria-label="Instagram">
              <img src="/Icon-Instagram.png" alt="" width="24" height="24" />
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <img src="/Icon-Linkedin.png" alt="" width="24" height="24" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        {/* <img src="/copyright.png" alt="" width="20" height="20" /> */}
        <span>© Copyright Rimel 2022. All right reserved</span>
      </div>
    </footer>
  );
}