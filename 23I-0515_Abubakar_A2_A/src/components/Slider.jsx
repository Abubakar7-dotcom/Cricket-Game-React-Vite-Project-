import '../styles/Slider.css';

export default function Slider({ pos }) {
  return (
    <div
      className="slider"
      style={{ position: 'absolute', left: `${pos * 100}%` }}
    />
  );
}
