export default function PageHeading({ eyebrow, title, description, children }) {
  return (
    <div className="page-heading">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <div className="page-heading-row">
        <div>
          <h1>{title}</h1>
          {description ? <p>{description}</p> : null}
        </div>
        {children}
      </div>
    </div>
  );
}
