import { Activity, CheckCircle2, Clock3, PackageCheck, RefreshCw, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import api, { getApiError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import DonationCard, { EmptyState } from '../components/DonationCard';
import PageHeading from '../components/PageHeading';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ available: 0, myClaimed: 0, myCompleted: 0, total: 0 });
  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function loadDashboard() {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (category) params.set('category', category);
      const [statsResponse, donationResponse] = await Promise.all([
        api.get('/donations/stats'),
        api.get(`/donations?${params.toString()}`)
      ]);
      setStats(statsResponse.data.data);
      setDonations(donationResponse.data.data.donations);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function claimDonation(id) {
    setBusyId(id);
    setError('');
    setNotice('');
    try {
      const response = await api.patch(`/donations/${id}/claim`);
      setNotice(response.data.message);
      await loadDashboard();
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setBusyId('');
    }
  }

  function submitSearch(event) {
    event.preventDefault();
    loadDashboard();
  }

  return (
    <main className="dashboard-page page-width">
      <PageHeading eyebrow="NGO WORKSPACE" title={`Welcome, ${user?.organizationName || 'NGO'}`} description="Find available food donations and manage the pickups your organization has accepted."><button className="button button-outline" onClick={loadDashboard}><RefreshCw size={16} /> Refresh</button></PageHeading>
      {error ? <div className="alert alert-error">{error}</div> : null}
      {notice ? <div className="alert alert-success">{notice}</div> : null}
      <section className="stats-grid">
        <div className="stat-card"><span className="stat-icon stat-icon-green"><PackageCheck size={20} /></span><span>Available donations</span><strong>{stats.available}</strong><small>Ready for NGO pickup</small></div>
        <div className="stat-card"><span className="stat-icon stat-icon-orange"><Clock3 size={20} /></span><span>My active pickups</span><strong>{stats.myClaimed}</strong><small>Accepted by your NGO</small></div>
        <div className="stat-card"><span className="stat-icon stat-icon-blue"><CheckCircle2 size={20} /></span><span>Completed pickups</span><strong>{stats.myCompleted}</strong><small>Successfully collected</small></div>
        <div className="stat-card"><span className="stat-icon stat-icon-purple"><Activity size={20} /></span><span>Community listings</span><strong>{stats.total}</strong><small>Total donations listed</small></div>
      </section>
      <section className="dashboard-list-section">
        <div className="section-heading dashboard-section-heading"><div><span className="eyebrow">FOOD NEAR YOUR COMMUNITY</span><h2>Available donations</h2><p>Accept a donation your organization can collect.</p></div></div>
        <form className="filter-bar" onSubmit={submitSearch}><label className="search-field"><Search size={17} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search food or location" /></label><select value={category} onChange={event => setCategory(event.target.value)}><option value="">All categories</option><option>Prepared Meals</option><option>Bakery</option><option>Fruits & Vegetables</option><option>Packaged Food</option><option>Dairy</option><option>Other</option></select><button className="button button-dark" type="submit">Apply filters</button></form>
        {loading ? <div className="loading-panel">Loading available donations...</div> : null}
        {!loading && donations.length === 0 ? <EmptyState title="No matching donations" description="Try another search or check again later. New donations appear here when donors share food." /> : null}
        {!loading && donations.length > 0 ? <div className="donation-grid">{donations.map(donation => <DonationCard key={donation._id} donation={donation} action={() => claimDonation(donation._id)} disabled={busyId === donation._id} actionLabel={busyId === donation._id ? 'Accepting...' : 'Accept donation'} />)}</div> : null}
      </section>
    </main>
  );
}
