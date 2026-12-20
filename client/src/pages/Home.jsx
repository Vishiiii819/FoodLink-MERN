import { ArrowRight, ArrowUpRight, Heart, Leaf, ShieldCheck, Utensils, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api, { getApiError } from '../api/client';
import DonationCard, { EmptyState } from '../components/DonationCard';

export default function Home() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/donations?limit=3')
      .then(response => setDonations(response.data.data.donations))
      .catch(requestError => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-grid page-width">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> FOOD WASTE TO FOOD HOPE</span>
            <h1>Good food deserves <em>another</em> table.</h1>
            <p>FoodLink brings food donors and NGOs together. Share surplus food, help local communities and make every meal count.</p>
            <div className="hero-actions">
              <Link className="button button-lime" to="/donate">Donate surplus food <ArrowUpRight size={17} /></Link>
              <Link className="button button-outline-light" to="/register">Join as an NGO <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-trust"><ShieldCheck size={16} /> Simple, local and community-led food redistribution</div>
          </div>
          <div className="hero-art" aria-label="FoodLink community food sharing illustration">
            <div className="hero-art-orbit orbit-one" />
            <div className="hero-art-orbit orbit-two" />
            <div className="hero-food-card">
              <div className="food-card-label"><span className="live-dot" /> COMMUNITY PICKUP</div>
              <div className="food-illustration"><span>🥗</span><span>🥖</span><span>🍎</span></div>
              <div className="food-card-bottom"><div><strong>Fresh food, shared.</strong><small>One connection at a time</small></div><span className="food-heart"><Heart size={19} fill="currentColor" /></span></div>
            </div>
            <div className="floating-note floating-note-top"><span className="floating-icon"><Leaf size={17} /></span><span><strong>Less waste</strong><small>More nourishment</small></span></div>
            <div className="floating-note floating-note-bottom"><span className="floating-icon floating-icon-orange"><Users size={17} /></span><span><strong>Local impact</strong><small>Stronger communities</small></span></div>
          </div>
        </div>
      </section>

      <section className="impact-strip page-width">
        <div className="impact-intro"><span className="eyebrow">THE FOODLINK WAY</span><h2>Small actions.<br />Meaningful change.</h2></div>
        <div className="impact-item"><span className="impact-icon"><Utensils size={20} /></span><strong>Share surplus</strong><p>List safe, fresh food that can help someone today.</p></div>
        <div className="impact-item"><span className="impact-icon"><Users size={20} /></span><strong>Connect locally</strong><p>NGOs find available donations and arrange pickup.</p></div>
        <div className="impact-item"><span className="impact-icon"><Leaf size={20} /></span><strong>Reduce waste</strong><p>Give good food a useful next stop.</p></div>
      </section>

      <section className="section section-soft">
        <div className="page-width">
          <div className="section-heading">
            <div><span className="eyebrow">READY TO BE SHARED</span><h2>Available food donations</h2><p>Explore food shared by people and local businesses.</p></div>
            <Link className="text-link" to="/dashboard">Explore donations <ArrowRight size={16} /></Link>
          </div>
          {loading ? <div className="loading-panel">Finding available donations...</div> : null}
          {error ? <div className="alert alert-error">{error}</div> : null}
          {!loading && !error && donations.length === 0 ? <EmptyState title="No donations listed yet" description="Be the first to share surplus food with your community." action={<Link className="button button-primary" to="/donate">List a donation</Link>} /> : null}
          {!loading && donations.length > 0 ? <div className="donation-grid">{donations.map(donation => <DonationCard key={donation._id} donation={donation} />)}</div> : null}
        </div>
      </section>

      <section className="how-section page-width">
        <div className="how-copy"><span className="eyebrow">HOW IT WORKS</span><h2>From extra food to shared good.</h2><p>FoodLink keeps the process clear. Donors list food and NGOs accept donations they can collect.</p><Link className="button button-dark" to="/donate">Start sharing food <ArrowRight size={17} /></Link></div>
        <div className="steps-list">
          <div className="step-item"><span className="step-number">01</span><div><h3>Donor lists food</h3><p>Add the food type, quantity, pickup details and contact information.</p></div></div>
          <div className="step-item"><span className="step-number">02</span><div><h3>NGO accepts a donation</h3><p>Registered NGOs browse available food and claim a suitable pickup.</p></div></div>
          <div className="step-item"><span className="step-number">03</span><div><h3>Food reaches people</h3><p>The NGO contacts the donor, collects the food and marks the pickup complete.</p></div></div>
        </div>
      </section>

      <section className="cta-band page-width"><div><span className="eyebrow eyebrow-light">EVERY MEAL MATTERS</span><h2>Have food to share?</h2><p>Turn your surplus into someone's next meal.</p></div><Link className="button button-lime" to="/donate">Make a food donation <ArrowUpRight size={17} /></Link></section>
      <footer className="site-footer"><div className="page-width footer-inner"><Link className="brand brand-footer" to="/"><span className="brand-icon"><Heart size={20} /></span><span>foodlink<span className="brand-dot">.</span><small>EVERY MEAL MATTERS</small></span></Link><p>Connecting surplus food with communities that need it.</p></div></footer>
    </>
  );
}
