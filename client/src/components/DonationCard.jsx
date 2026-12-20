import { CalendarDays, MapPin, Package, Users } from 'lucide-react';

export function formatDate(value) {
  if (!value) return 'Not set';
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function StatusBadge({ status }) {
  const labels = {
    AVAILABLE: 'Available',
    CLAIMED: 'Accepted',
    COMPLETED: 'Completed'
  };
  return <span className={`status-badge status-${String(status || '').toLowerCase()}`}>{labels[status] || status}</span>;
}

export default function DonationCard({ donation, action, actionLabel = 'Accept donation', disabled = false }) {
  return (
    <article className="donation-card">
      <div className="donation-card-top">
        <span className="category-tag">{donation.category}</span>
        <StatusBadge status={donation.status || 'AVAILABLE'} />
      </div>
      <h3>{donation.foodName}</h3>
      <p className="donation-donor">Shared by {donation.donorName}</p>
      <div className="donation-meta">
        <span><Package size={15} /> {donation.quantity} {donation.unit}</span>
        {donation.servings ? <span><Users size={15} /> {donation.servings} servings</span> : null}
        <span><CalendarDays size={15} /> {formatDate(donation.pickupDate)} · {donation.pickupTime}</span>
        <span><MapPin size={15} /> {donation.pickupAddress}</span>
      </div>
      {donation.notes ? <p className="donation-notes">{donation.notes}</p> : null}
      {action ? <button className="button button-primary button-full" onClick={action} disabled={disabled}>{actionLabel}</button> : null}
    </article>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Package size={25} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}
