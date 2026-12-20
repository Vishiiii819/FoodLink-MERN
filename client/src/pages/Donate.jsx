import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { useState } from 'react';
import api, { getApiError } from '../api/client';
import PageHeading from '../components/PageHeading';

const initialForm = {
  donorName: '',
  donorEmail: '',
  donorPhone: '',
  foodName: '',
  category: 'Prepared Meals',
  quantity: '10',
  unit: 'meals',
  servings: '',
  pickupAddress: '',
  pickupDate: '',
  pickupTime: '',
  expiryDate: '',
  notes: ''
};

export default function Donate() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function update(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/donations', {
        ...form,
        quantity: Number(form.quantity),
        servings: form.servings ? Number(form.servings) : undefined
      });
      setSuccess(true);
      setForm(initialForm);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <main className="form-page page-width">
        <div className="success-card">
          <span className="success-icon"><CheckCircle2 size={34} /></span>
          <span className="eyebrow">DONATION LISTED</span>
          <h1>Thank you for sharing.</h1>
          <p>Your food donation is now visible to registered NGOs. An NGO can accept it and contact you to arrange pickup.</p>
          <button className="button button-primary" onClick={() => setSuccess(false)}>List another donation</button>
        </div>
      </main>
    );
  }

  return (
    <main className="form-page page-width">
      <PageHeading eyebrow="SHARE WHAT YOU CAN" title="List a food donation" description="Tell us about the food and when an NGO can collect it. Your contact details are shared with an NGO after it accepts your donation." />
      <div className="form-layout">
        <form className="panel form-panel" onSubmit={submit}>
          {error ? <div className="alert alert-error">{error}</div> : null}
          <div className="form-section-title"><span>01</span><div><h2>Donor details</h2><p>How can the NGO reach you?</p></div></div>
          <div className="form-grid">
            <label className="field"><span>Full name</span><input name="donorName" value={form.donorName} onChange={update} placeholder="Your name" minLength="2" maxLength="100" required /></label>
            <label className="field"><span>Email address</span><input name="donorEmail" type="email" value={form.donorEmail} onChange={update} placeholder="you@example.com" required /></label>
            <label className="field field-full"><span>Phone number</span><input name="donorPhone" type="tel" value={form.donorPhone} onChange={update} placeholder="+91 98765 43210" required /></label>
          </div>
          <div className="form-section-title form-section-spaced"><span>02</span><div><h2>Food information</h2><p>Describe the surplus food you want to share.</p></div></div>
          <div className="form-grid">
            <label className="field field-full"><span>Food name</span><input name="foodName" value={form.foodName} onChange={update} placeholder="Example: Fresh vegetable meal boxes" minLength="2" maxLength="100" required /></label>
            <label className="field"><span>Food category</span><select name="category" value={form.category} onChange={update}><option>Prepared Meals</option><option>Bakery</option><option>Fruits & Vegetables</option><option>Packaged Food</option><option>Dairy</option><option>Other</option></select></label>
            <label className="field"><span>Quantity</span><div className="input-combo"><input name="quantity" type="number" min="0.01" max="10000" step="0.01" value={form.quantity} onChange={update} required /><select name="unit" value={form.unit} onChange={update}><option value="meals">Meals</option><option value="kg">Kg</option><option value="litres">Litres</option><option value="boxes">Boxes</option></select></div></label>
            <label className="field"><span>Estimated servings <small>Optional</small></span><input name="servings" type="number" min="1" max="100000" value={form.servings} onChange={update} placeholder="Example: 25" /></label>
            <label className="field"><span>Expiry date <small>Optional</small></span><input name="expiryDate" type="date" value={form.expiryDate} onChange={update} /></label>
            <label className="field field-full"><span>Additional notes <small>Optional</small></span><textarea name="notes" value={form.notes} onChange={update} rows="3" maxLength="1000" placeholder="Storage details, packaging or pickup instructions" /></label>
          </div>
          <div className="form-section-title form-section-spaced"><span>03</span><div><h2>Pickup details</h2><p>Choose a suitable collection time and location.</p></div></div>
          <div className="form-grid">
            <label className="field field-full"><span>Pickup address</span><textarea name="pickupAddress" value={form.pickupAddress} onChange={update} rows="2" minLength="8" maxLength="300" placeholder="Street, area, city and PIN code" required /></label>
            <label className="field"><span>Pickup date</span><input name="pickupDate" type="date" min={new Date().toISOString().slice(0, 10)} value={form.pickupDate} onChange={update} required /></label>
            <label className="field"><span>Pickup time</span><input name="pickupTime" type="time" value={form.pickupTime} onChange={update} required /></label>
          </div>
          <button className="button button-primary button-full submit-button" type="submit" disabled={submitting}>{submitting ? 'Publishing donation...' : 'Publish food donation'} <HeartHandshake size={18} /></button>
          <p className="form-footnote">By submitting, you confirm that the food is safe to share and the pickup details are correct.</p>
        </form>
        <aside className="form-aside">
          <div className="aside-card aside-green"><span className="aside-icon"><HeartHandshake size={22} /></span><h3>Your surplus can help.</h3><p>Local NGOs can find your listing and arrange a pickup. Your phone and email stay hidden from the public listing.</p></div>
          <div className="aside-card"><h3>Before you share</h3><ul><li>Share food that is safe and suitable for consumption.</li><li>Enter a pickup time that works for your team.</li><li>Pack food in clean, food-safe containers.</li><li>Keep the food at a safe temperature.</li></ul></div>
        </aside>
      </div>
    </main>
  );
}
