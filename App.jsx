

import { useMemo, useState } from "react";
import "./App.css";

const services = [
  { id: 1, name: "Plumbing", icon: "🔧", category: "Repairs", price: 299, rating: 4.9, reviews: 128, desc: "Pipes, taps, leakage and bathroom repairs", color: "violet" },
  { id: 2, name: "Electrician", icon: "⚡", category: "Repairs", price: 399, rating: 4.8, reviews: 96, desc: "Wiring, switches and electrical installation", color: "orange" },
  { id: 3, name: "AC Repair", icon: "❄️", category: "Repairs", price: 499, rating: 4.9, reviews: 112, desc: "AC servicing, cooling and maintenance", color: "blue" },
  { id: 4, name: "Home Cleaning", icon: "🧹", category: "Cleaning", price: 599, rating: 4.7, reviews: 84, desc: "Deep cleaning for your home and kitchen", color: "green" },
  { id: 5, name: "Painting", icon: "🎨", category: "Home Care", price: 999, rating: 4.8, reviews: 65, desc: "Beautiful interior and exterior painting", color: "pink" },
  { id: 6, name: "Carpenter", icon: "🪑", category: "Repairs", price: 349, rating: 4.8, reviews: 73, desc: "Furniture assembly and woodwork repairs", color: "yellow" },
  { id: 7, name: "Pest Control", icon: "🛡️", category: "Home Care", price: 699, rating: 4.9, reviews: 91, desc: "Professional home pest management", color: "green" },
  { id: 8, name: "Salon at Home", icon: "💇", category: "Personal Care", price: 499, rating: 4.8, reviews: 105, desc: "Personal grooming and salon services", color: "pink" },
  { id: 9, name: "Appliance Repair", icon: "🧺", category: "Repairs", price: 449, rating: 4.7, reviews: 58, desc: "Washing machine and appliance repair", color: "blue" }
];

const navItems = [
  ["Dashboard", "▦"],
  ["Find Services", "⌕"],
  ["My Bookings", "▤"],
  ["Favourites", "♡"],
  ["Reviews", "☆"],
  ["Messages", "✉"],
  ["Profile", "◉"]
];

const categories = ["All", "Repairs", "Cleaning", "Home Care", "Personal Care"];

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("10:00");
  const [bookingAddress, setBookingAddress] = useState("");
  const [notice, setNotice] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(search.toLowerCase()) ||
        service.desc.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || service.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const toggleFavorite = (id) => {
    setFavorites((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  };

  const openBooking = (service) => {
    setSelectedService(service);
    setBookingDate("");
    setBookingTime("10:00");
    setBookingAddress("");
  };

  const confirmBooking = (e) => {
    e.preventDefault();

    if (!bookingDate || !bookingAddress.trim()) {
      showNotice("Please enter a date and service address.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      service: selectedService.name,
      icon: selectedService.icon,
      price: selectedService.price,
      date: bookingDate,
      time: bookingTime,
      address: bookingAddress,
      status: "Pending"
    };

    setBookings((old) => [newBooking, ...old]);
    setSelectedService(null);
    setActiveTab("My Bookings");
    showNotice("Your demo booking has been created!");
  };

  const cancelBooking = (id) => {
    setBookings((old) => old.filter((b) => b.id !== id));
    showNotice("Booking removed from this demo.");
  };

  const today = new Date().toISOString().split("T")[0];

  const ServiceCard = ({ service }) => (
    <article className="service-card">
      <div className="card-top">
        <div className={`service-icon ${service.color}`}>
          {service.icon}
        </div>
        <button
          className={`heart-btn ${favorites.includes(service.id) ? "liked" : ""}`}
          onClick={() => toggleFavorite(service.id)}
          aria-label="Toggle favourite"
        >
          {favorites.includes(service.id) ? "♥" : "♡"}
        </button>
      </div>
      <span className="category-label">{service.category}</span>
      <h3>{service.name}</h3>
      <p>{service.desc}</p>
      <div className="rating-line">⭐ {service.rating} <span>({service.reviews} reviews)</span></div>
      <div className="service-footer">
        <div>
          <small>Starting from</small>
          <strong>₹{service.price}</strong>
        </div>
        <button onClick={() => openBooking(service)}>Book →</button>
      </div>
    </article>
  );

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">F</div>
          <div>
            <h2>FixNear<span>.</span></h2>
            <small>SMART HOME SERVICES</small>
          </div>
        </div>

        <div className="workspace">
          <div className="workspace-icon">🏡</div>
          <div><strong>My Workspace</strong><small>Customer portal</small></div>
          <span>⌄</span>
        </div>

        <p className="menu-label">WORKSPACE</p>
        <nav className="navigation">
          {navItems.map(([name, icon]) => (
            <button
              key={name}
              className={`nav-item ${activeTab === name ? "active" : ""}`}
              onClick={() => setActiveTab(name)}
            >
              <span className="nav-icon">{icon}</span>
              {name}
              {name === "My Bookings" && bookings.length > 0 &&
                <span className="nav-count">{bookings.length}</span>}
              {name === "Favourites" && favorites.length > 0 &&
                <span className="nav-count">{favorites.length}</span>}
            </button>
          ))}
        </nav>

        <p className="menu-label second-label">QUICK ACCESS</p>
        <button className="nav-item" onClick={() => setActiveTab("Find Services")}>
          <span className="nav-icon">✦</span> Explore all
        </button>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-emoji">💜</div>
            <h3>Need a little help?</h3>
            <p>We're always here to make your day easier.</p>
            <button onClick={() => setActiveTab("Messages")}>Get Support ↗</button>
          </div>
          <div className="sidebar-user">
            <div className="avatar">U</div>
            <div><strong>Welcome User</strong><small>Customer account</small></div>
            <button onClick={() => setActiveTab("Profile")}>•••</button>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <div>
            <p className="greeting">SUNDAY, YOUR HOME DESERVES THE BEST ✨</p>
            <h1>{activeTab === "Dashboard" ? "Welcome back! 👋" : activeTab}</h1>
          </div>
          <div className="topbar-right">
            <button className="top-action" onClick={() => showNotice("You're all caught up!")}>♧<i /></button>
            <div className="top-user">
              <div className="avatar">U</div>
              <div><strong>Welcome User</strong><small>Customer</small></div>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}
        {activeTab === "Dashboard" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="hero-tag">✦ YOUR NEIGHBOURHOOD, OUR PRIORITY</span>
                <h2>Life gets busy.<br /><span>Let us fix the little things.</span></h2>
                <p>Trusted local professionals for every corner of your home.</p>
                <button onClick={() => setActiveTab("Find Services")}>Discover services <span>→</span></button>
              </div>
              <div className="hero-art">
                <div className="hero-orbit orbit-one" />
                <div className="hero-orbit orbit-two" />
                <div className="hero-house">🏡</div>
                <span className="float-bubble bubble-one">🔧</span>
                <span className="float-bubble bubble-two">✨</span>
                <span className="float-bubble bubble-three">⚡</span>
                <div className="hero-sticker">LOCAL<br />LOVE ♥</div>
              </div>
              <div className="hero-bottom">✦ QUALITY SERVICE &nbsp; ✦ TRUSTED PROFESSIONALS &nbsp; ✦ EASY BOOKINGS</div>
            </section>

            <section className="stats">
              <div className="stat-card"><div className="stat-icon violet">🛠️</div><small>Available services</small><strong>09</strong><span>Ready to explore</span></div>
              <div className="stat-card"><div className="stat-icon orange">📅</div><small>Total bookings</small><strong>{bookings.length.toString().padStart(2, "0")}</strong><span>Your service requests</span></div>
              <div className="stat-card"><div className="stat-icon green">♡</div><small>Saved favourites</small><strong>{favorites.length.toString().padStart(2, "0")}</strong><span>Your preferred services</span></div>
              <div className="stat-card"><div className="stat-icon blue">⭐</div><small>Platform rating</small><strong>4.9</strong><span>Customer satisfaction</span></div>
            </section>

            <section className="section-heading">
              <div><span className="eyebrow">MADE FOR YOUR HOME</span><h2>Explore services <span>✦</span></h2><p>Little fixes. Big differences.</p></div>
              <button className="view-all" onClick={() => setActiveTab("Find Services")}>View all services →</button>
            </section>

            <div className="category-row">
              {categories.map((item) => (
                <button key={item} className={category === item ? "category-chip selected" : "category-chip"} onClick={() => {setCategory(item); setActiveTab("Dashboard");}}>
                  {item}
                </button>
              ))}
            </div>

            <section className="service-grid">
              {filteredServices.slice(0, 6).map((service) => <ServiceCard key={service.id} service={service} />)}
            </section>

            <section className="bottom-grid">
              <div className="promo-card">
                <span>✦ YOUR HOME, YOUR HAPPY PLACE</span>
                <h3>Good service feels like magic.</h3>
                <p>Discover the right expert for your next home project.</p>
                <button onClick={() => setActiveTab("Find Services")}>Explore now →</button>
              </div>
              <div className="tip-card">
                <span>💡 TODAY'S HOME TIP</span>
                <h3>A little care goes a long way.</h3>
                <p>Schedule regular maintenance to keep your home safe, comfortable and running smoothly.</p>
              </div>
            </section>
          </>
        )}

        {/* FIND SERVICES */}
        {activeTab === "Find Services" && (
          <>
            <section className="page-intro">
              <span className="eyebrow">THE RIGHT HELP IS JUST A CLICK AWAY</span>
              <h2>Find your perfect service.</h2>
              <p>Browse trusted home professionals in one place.</p>
            </section>
            <input className="search-input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="⌕  Search plumbing, cleaning, AC repair..." />
            <div className="category-row">
              {categories.map((item) => <button key={item} className={category === item ? "category-chip selected" : "category-chip"} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <p className="result-count">{filteredServices.length} services found</p>
            <section className="service-grid">
              {filteredServices.map((service) => <ServiceCard key={service.id} service={service} />)}
            </section>
            {filteredServices.length === 0 && <div className="empty-state"><div>🔎</div><h2>No services found</h2><p>Try another search or category.</p></div>}
          </>
        )}

        {/* BOOKINGS */}
        {activeTab === "My Bookings" && (
          <section className="page-section">
            <div className="page-intro"><span className="eyebrow">YOUR SERVICE ACTIVITY</span><h2>My bookings.</h2><p>All your service requests, together in one place.</p></div>
            <div className="booking-summary"><div><small>Total requests</small><strong>{bookings.length}</strong></div><div><small>Pending</small><strong>{bookings.filter(b => b.status === "Pending").length}</strong></div><div><small>Completed</small><strong>0</strong></div></div>
            {bookings.length === 0 ? <div className="empty-state"><div>📅</div><h2>Your next great service starts here.</h2><p>You haven't booked a service yet.</p><button onClick={() => setActiveTab("Find Services")}>Find a service →</button></div> :
              <div className="booking-list">{bookings.map((booking) => <article className="booking-card" key={booking.id}><div className="booking-icon">{booking.icon}</div><div className="booking-info"><h3>{booking.service}</h3><p>📅 {booking.date} &nbsp; · &nbsp; 🕒 {booking.time}</p><small>📍 {booking.address}</small></div><span className="status">{booking.status}</span><button className="cancel-btn" onClick={() => cancelBooking(booking.id)}>Cancel</button></article>)}</div>}
          </section>
        )}

        {/* FAVOURITES */}
        {activeTab === "Favourites" && (
          <section className="page-section">
            <div className="page-intro"><span className="eyebrow">YOUR PERSONAL COLLECTION</span><h2>Saved with love. ♡</h2><p>Your favourite services, always close by.</p></div>
            <section className="service-grid">
              {services.filter(s => favorites.includes(s.id)).map(s => <ServiceCard key={s.id} service={s} />)}
            </section>
            {favorites.length === 0 && <div className="empty-state"><div>♡</div><h2>No favourites yet</h2><p>Tap the heart on any service card to save it here.</p><button onClick={() => setActiveTab("Find Services")}>Explore services →</button></div>}
          </section>
        )}

        {/* REVIEWS */}
        {activeTab === "Reviews" && (
          <section className="page-section">
            <div className="page-intro"><span className="eyebrow">SHARE YOUR EXPERIENCE</span><h2>Your voice matters.</h2><p>Help others discover great service.</p></div>
            <div className="review-card">
              <h3>Rate your experience</h3>
              <p>How was your experience with FixNear?</p>
              <div className="star-picker">{[1,2,3,4,5].map(n => <button key={n} className={rating >= n ? "star-active" : ""} onClick={() => setRating(n)}>★</button>)}</div>
              <textarea value={review} onChange={e => setReview(e.target.value)} placeholder="Tell us what you liked..." />
              <button className="primary-btn" onClick={() => {if (!review.trim()) return showNotice("Please write a review first."); showNotice("Thank you for your feedback!"); setReview("");}}>Submit review →</button>
              <p className="demo-note">Demo review form — feedback is not yet saved to the backend.</p>
            </div>
          </section>
        )}

        {/* MESSAGES */}
        {activeTab === "Messages" && (
          <div className="empty-state"><div>💬</div><h2>Your support space</h2><p>Messages and professional communication will appear here once messaging is connected.</p><button onClick={() => showNotice("Support messaging is coming soon.")}>Contact support →</button></div>
        )}

        {/* PROFILE */}
        {activeTab === "Profile" && (
          <section className="page-section">
            <div className="page-intro"><span className="eyebrow">YOUR PERSONAL SPACE</span><h2>My profile.</h2><p>Manage your customer account.</p></div>
            <div className="profile-card"><div className="profile-avatar">U</div><h3>Welcome User</h3><p>FixNear customer</p><div className="profile-detail"><span>Account type</span><strong>Customer</strong></div><div className="profile-detail"><span>Total bookings</span><strong>{bookings.length}</strong></div><div className="profile-detail"><span>Saved services</span><strong>{favorites.length}</strong></div><p className="demo-note">Connect your account API to load and edit real profile information.</p></div>
          </section>
        )}

        <footer>© 2026 FixNear <span>Built for better neighbourhoods ✦</span></footer>
      </main>

      {/* BOOKING MODAL */}
      {selectedService && (
        <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
          <form className="booking-modal" onSubmit={confirmBooking} onClick={e => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedService(null)}>×</button>
            <div className="modal-service-icon">{selectedService.icon}</div>
            <span className="eyebrow">LET'S GET IT FIXED</span>
            <h2>Book {selectedService.name}</h2>
            <p className="modal-price">Starting from <strong>₹{selectedService.price}</strong></p>
            <label>Choose your date</label>
            <input type="date" min={today} value={bookingDate} onChange={e => setBookingDate(e.target.value)} required />
            <label>Choose your preferred time</label>
            <select value={bookingTime} onChange={e => setBookingTime(e.target.value)}>
              <option value="10:00">10:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="14:00">2:00 PM</option>
              <option value="16:00">4:00 PM</option>
              <option value="18:00">6:00 PM</option>
            </select>
            <label>Service address</label>
            <textarea value={bookingAddress} onChange={e => setBookingAddress(e.target.value)} placeholder="Enter your complete address..." required />
            <button className="primary-btn" type="submit">Confirm demo booking →</button>
            <small className="demo-note">This creates a temporary frontend booking, not a real appointment.</small>
          </form>
        </div>
      )}

      {notice && <div className="toast">✦ {notice}</div>}
    </div>
  );
}

export default App;
