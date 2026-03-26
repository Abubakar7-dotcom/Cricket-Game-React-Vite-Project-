import '../styles/BattingStyleSelector.css';

export default function BattingStyleSelector({ selected, onSelect, disabled }) {
  return (
    <div className="batting-style-selector">
      {['aggressive', 'defensive'].map((style) => {
        const isActive = selected === style;
        return (
          <button
            key={style}
            className={`batting-style-selector__btn${isActive ? ' batting-style-selector__btn--active' : ''}`}
            aria-pressed={isActive}
            disabled={disabled}
            onClick={() => onSelect(style)}
          >
            {style.charAt(0).toUpperCase() + style.slice(1)}
          </button>
        );
      })}
    </div>
  );
}
