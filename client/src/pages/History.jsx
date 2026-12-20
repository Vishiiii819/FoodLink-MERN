import { CheckCircle2, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import api, { getApiError } from '../api/client';
import DonationCard, { EmptyState } from '../components/DonationCard';
import PageHeading from '../components/PageHeading';

export default function History() {
  const [donations, setDonations] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function loadHistory() {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/donations/mine');
      setDonations(response.data.data.donations);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function updateDonation(id, action) {
    setBusyId(id);
    setError('');
    setNotice('');
    try {
      const response = await api.patch(`/donations/${id}/${action}`);
      setNotice(response.data.message);
      await loadHistory();
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setBusyId('');
    }
  }

  const visibleDonations = donations.filter(donation => filter === 'ALL' || donation.status === filter);

  return (
    <main className="dashboard-page page-width">
      <PageHeading eyebrow="YOUR NGO ACTIVITY" title="My pickup history" description="Keep track of accepted food donations and completed collections."><button className="button button-outline" onClick={loadHistory}><RefreshCw size={16} /> Refresh</button></PageHeading>
      {error ? <div className="alert alert-error">{error}</div> : null}
      {notice ? <div className="alert alert-success">{notice}</div> : null}
      <div className="tabs-row"><button className={filter === 'ALL' ? 'tab-button active' : 'tab-button'} onClick={() => setFilter('ALL')}>All pickups <span>{donations.length}</span></button><button className={filter === 'CLAIMED' ? 'tab-button active' : 'tab-button'} onClick={() => setFilter('CLAIMED')}>Active <span>{donations.filter(item => item.status === 'CLAIMED').length}</span></button><button className={filter === 'COMPLETED' ? 'tab-button active' : 'tab-button'} onClick={() => setFilter('COMPLETED')}>Completed <span>{donations.filter(item => item.status === 'COMPLETED').length}</span></button></div>
      {loading ? <div className="loading-panel">Loading your pickup history...</div> : null}
      {!loading && visibleDonations.length === 0 ? <EmptyState title="No pickups in this view" description="When your NGO accepts a donation, it will appear here." /> : null}
      {!loading && visibleDonations.length > 0 ? <div className="donation-grid">{visibleDonations.map(donation => <DonationCard key={donation._id} donation={donation} action={donation.status === 'CLAIMED' ? () => updateDonation(donation._id, 'complete') : null} disabled={busyId === donation._id} actionLabel={busyId === donation._id ? 'Updating...' : 'Mark pickup completed'} />)}</div> : null}
      <div className="history-tip"><CheckCircle2 size={17} /><p>After collecting a donation, mark it as completed so your organization can keep an accurate pickup record.</p></div>
    </main>
  );
}
