import { useState } from 'react';

export default function PropsDemo() {
  const [activeTab, setActiveTab] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [toggleDefault, setToggleDefault] = useState(false);

  const tabs = [
    { label: '1. Problem bez propsów', id: 0 },
    { label: '2. Typy propsów', id: 1 },
    { label: '3. Destructuring i domyślne', id: 2 }
  ];

  // Sekcja 1.1 — Problem bez propsów
  function CardWithoutProps() {
    return (
      <div style={s.card}>
        <h3>Klawiatura mechaniczna</h3>
        <p>Cena: 349 zł</p>
        <button style={s.btn}>Dodaj do koszyka</button>
      </div>
    );
  }

  // Sekcja 2 — Komponenty z propsami
  function CardWithProps({ name, price, inStock }) {
    return (
      <div style={s.card}>
        <h3>{name}</h3>
        <p>Cena: {price} zł</p>
        <span style={{ color: inStock ? '#198754' : '#dc3545' }}>
          {inStock ? '✓ Dostępny' : '✗ Brak w magazynie'}
        </span>
      </div>
    );
  }

  // Sekcja 3 — Destructuring z domyślnymi wartościami
  function CardWithDefaults({ name, price, currency = 'zł', inStock = true }) {
    return (
      <div style={s.card}>
        <h3>{name}</h3>
        <p>Cena: {price} {currency}</p>
        <span style={{ color: inStock ? '#198754' : '#dc3545' }}>
          {inStock ? '✓ Dostępny' : '✗ Brak'}
        </span>
      </div>
    );
  }

  // Sekcja 2 — Interaktywna galeria typów
  const typeExamples = [
    {
      type: 'String',
      code: '<Button label="Dodaj do koszyka" />',
      value: 'Dodaj do koszyka'
    },
    {
      type: 'Number',
      code: '<Progress value={75} maxValue={100} />',
      value: '75 / 100'
    },
    {
      type: 'Boolean',
      code: '<Input disabled={true} required />',
      value: 'disabled, required'
    },
    {
      type: 'Obiekt',
      code: '<Card config={{ width: 100, height: 50 }} />',
      value: '{ width: 100, height: 50 }'
    },
    {
      type: 'Tablica',
      code: '<Post tags={["react", "js"]} />',
      value: '["react", "js"]'
    },
    {
      type: 'Funkcja',
      code: '<Button onClick={handleClick} />',
      value: 'function reference'
    }
  ];

  const [selectedType, setSelectedType] = useState(0);

  return (
    <div style={s.container}>
      <header style={s.header}>
        <h1>Lekcja: Props — konfigurowanie komponentów</h1>
        <p>Interaktywna demonstracja przekazywania danych do komponentów</p>
      </header>

      <nav style={s.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            style={{
              ...s.tabBtn,
              ...(activeTab === tab.id ? s.tabBtnActive : {})
            }}
            onClick={() => {
              setActiveTab(tab.id);
              setShowCode(false);
              setSelectedType(0);
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div style={s.content}>
        {/* TAB 1: Problem bez propsów vs z propsami */}
        {activeTab === 0 && (
          <div>
            <h2 style={s.sectionTitle}>Sekcja 1 — Problem: komponent bez parametrów</h2>
            <p style={s.text}>
              Bez propsów wszystkie komponenty wyświetlają identyczne dane. Z propsami możemy je konfigurować:
            </p>

            <div style={s.comparison}>
              <div>
                <h3 style={s.subTitle}>Bez propsów (3 identyczne karty)</h3>
                <div style={s.cardsGrid}>
                  <CardWithoutProps />
                  <CardWithoutProps />
                  <CardWithoutProps />
                </div>
              </div>

              <div>
                <h3 style={s.subTitle}>Z propsami (3 różne karty)</h3>
                <div style={s.cardsGrid}>
                  <CardWithProps name="Klawiatura" price={349} inStock={true} />
                  <CardWithProps name="Mysz" price={159} inStock={false} />
                  <CardWithProps name="Monitor" price={899} inStock={true} />
                </div>
              </div>
            </div>

            <button
              style={{ ...s.codeBtn, ...(showCode ? s.codeBtnActive : {}) }}
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? '▼ Ukryj kod' : '▶ Pokaż kod'}
            </button>

            {showCode && (
              <div style={s.codeBlock}>
                <p style={s.codeLabel}>Bez propsów:</p>
                <pre style={s.code}>{`function CardWithoutProps() {
  return (
    <div>
      <h3>Klawiatura mechaniczna</h3>
      <p>Cena: 349 zł</p>
    </div>
  );
}`}</pre>

                <p style={s.codeLabel}>Z propsami (Sekcja 2):</p>
                <pre style={s.code}>{`function CardWithProps({ name, price, inStock }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Cena: {price} zł</p>
      <span>{inStock ? '✓ Dostępny' : '✗ Brak'}</span>
    </div>
  );
}`}</pre>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Typy propsów */}
        {activeTab === 1 && (
          <div>
            <h2 style={s.sectionTitle}>Sekcja 2 — Różne typy propsów (Sekcja 5)</h2>
            <p style={s.text}>Kliknij na typ aby zobaczyć przykład:</p>

            <div style={s.typeGrid}>
              {typeExamples.map((ex, idx) => (
                <button
                  key={idx}
                  style={{
                    ...s.typeBtn,
                    ...(selectedType === idx ? s.typeBtnActive : {})
                  }}
                  onClick={() => setSelectedType(idx)}
                >
                  {ex.type}
                </button>
              ))}
            </div>

            <div style={s.typeDetails}>
              <div style={s.typeInfo}>
                <h3>Typ: {typeExamples[selectedType].type}</h3>
                <p style={s.text}>Przykład użycia:</p>
                <pre style={s.code}>{typeExamples[selectedType].code}</pre>
                <p style={s.text}>Wartość prop:</p>
                <div style={s.value}>{typeExamples[selectedType].value}</div>
              </div>
            </div>

            <div style={s.infoBox}>
              <strong>Reguła:</strong> Strings mogą być w cudzysłowach, ale liczby, obiekty,
              tablice i funkcje muszą być w klamrach: <code>{'{}'}</code>
            </div>
          </div>
        )}

        {/* TAB 3: Destructuring i domyślne */}
        {activeTab === 2 && (
          <div>
            <h2 style={s.sectionTitle}>Sekcja 3 — Destructuring i domyślne wartości (Sekcja 4)</h2>
            <p style={s.text}>
              Destructuring wyciąga zmienne bezpośrednio z props. Domyślne wartości oszczędzają kod:
            </p>

            <button
              style={{ ...s.codeBtn, ...(toggleDefault ? s.codeBtnActive : {}) }}
              onClick={() => setToggleDefault(!toggleDefault)}
            >
              {toggleDefault ? '▼ Pokaż domyślne wartości' : '▶ Ukryj domyślne'}
            </button>

            <div style={s.comparison}>
              <div>
                <h3 style={s.subTitle}>Bez destructuringu</h3>
                <pre style={s.code}>{`function Card(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.price} zł</p>
    </div>
  );
}`}</pre>
              </div>

              <div>
                <h3 style={s.subTitle}>Z destructuringiem</h3>
                <pre style={s.code}>{`function Card({ name, price }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{price} zł</p>
    </div>
  );
}`}</pre>
              </div>
            </div>

            {toggleDefault && (
              <div>
                <h3 style={s.subTitle}>Z domyślnymi wartościami</h3>
                <pre style={s.code}>{`function Card({
  name,
  price,
  currency = 'zł',
  inStock = true
}) {
  // Sekcja 4
  return (
    <div>
      <h2>{name}</h2>
      <p>Cena: {price} {currency}</p>
    </div>
  );
}`}</pre>

                <p style={s.text}>Demonstracja z domyślnymi wartościami:</p>
                <div style={s.cardsGrid}>
                  <CardWithDefaults name="Klawiatura" price={349} />
                  <CardWithDefaults name="Mysz" price={159} currency="EUR" inStock={false} />
                  <CardWithDefaults name="Monitor" price={899} inStock={true} />
                </div>
              </div>
            )}

            <div style={s.infoBox}>
              <strong>Zaleta:</strong> Domyślne wartości w destructuringgu zmniejszają kod i robią komponenty
              bardziej elastycznymi.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  container: {
    background: '#f0f2f5',
    minHeight: '100vh',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  header: {
    background: 'white',
    padding: '30px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    background: 'white',
    padding: '10px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  tabBtn: {
    padding: '10px 16px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  tabBtnActive: {
    background: '#0d6efd',
    color: 'white',
  },
  content: {
    background: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    color: '#0d6efd',
    marginBottom: '15px',
    fontSize: '20px',
  },
  subTitle: {
    fontSize: '16px',
    marginBottom: '10px',
    color: '#333',
  },
  text: {
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '15px',
  },
  card: {
    background: 'white',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '15px',
    textAlign: 'center',
    minWidth: '150px',
  },
  btn: {
    background: '#0d6efd',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
  },
  comparison: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '20px',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },
  codeBtn: {
    background: '#198754',
    color: 'white',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '15px',
  },
  codeBtnActive: {
    background: '#0d6efd',
  },
  codeBlock: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '4px',
    padding: '15px',
    marginBottom: '15px',
  },
  code: {
    background: '#2d3748',
    color: '#a0aec0',
    padding: '12px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '12px',
    lineHeight: '1.5',
  },
  codeLabel: {
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#333',
  },
  typeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
    gap: '10px',
    marginBottom: '20px',
  },
  typeBtn: {
    padding: '10px',
    border: '2px solid #ddd',
    background: 'white',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  typeBtnActive: {
    borderColor: '#0d6efd',
    background: '#0d6efd',
    color: 'white',
  },
  typeDetails: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '6px',
    padding: '20px',
    marginBottom: '20px',
  },
  typeInfo: {
    marginBottom: '10px',
  },
  value: {
    background: '#e7f3ff',
    border: '1px solid #0d6efd',
    color: '#0c5aa0',
    padding: '10px',
    borderRadius: '4px',
    fontFamily: 'monospace',
    fontSize: '13px',
  },
  infoBox: {
    background: '#f0f7ff',
    border: '1px solid #0d6efd',
    color: '#0c5aa0',
    padding: '15px',
    borderRadius: '6px',
    fontSize: '14px',
    lineHeight: '1.6',
  },
};
