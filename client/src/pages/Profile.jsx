import { Building2, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PageHeading from '../components/PageHeading';

export default function Profile() {
  const { user } = useAuth();

  return (
    <main className="dashboard-page page-width profile-page">
      <PageHeading eyebrow="ORGANIZATION DETAILS" title="NGO profile" description="The contact information linked to your FoodLink account." />
      <section className="profile-card panel">
        <div className="profile-avatar"><Building2 size={30} /></div>
        <div className="profile-main"><span className="eyebrow">REGISTERED ORGANIZATION</span><h2>{user?.organizationName}</h2><p>FoodLink NGO account</p></div>
        <span className="status-badge status-completed">Active account</span>
        <div className="profile-details">
          <div><UserRound size={18} /><span><small>Contact person</small><strong>{user?.contactName}</strong></span></div>
          <div><Mail size={18} /><span><small>Email address</small><strong>{user?.email}</strong></span></div>
          <div><Phone size={18} /><span><small>Phone number</small><strong>{user?.phone}</strong></span></div>
          <div><MapPin size={18} /><span><small>Organization address</small><strong>{user?.address}</strong></span></div>
        </div>
      </section>
    </main>
  );
}
