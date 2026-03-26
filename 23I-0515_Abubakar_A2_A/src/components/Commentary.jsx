import '../styles/Commentary.css';

export default function Commentary({ text }) {
  if (!text) return <div className="commentary" data-testid="commentary" />;
  return (
    <div className="commentary" data-testid="commentary">
      {text}
    </div>
  );
}
