import { useEffect, useState } from 'react';
import { getAvailableOffers, type Offer } from '../services/offers.service';

export const OffersSection = () => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const data = await getAvailableOffers();
        setOffers(data);
      } catch {
        setError('No se pudieron cargar los cupones disponibles.');
      }
    };

    fetchOffers();
  }, []);

  return (
    <section style={{ marginTop: '2rem', padding: '1rem' }}>
      <h2>Cupones disponibles</h2>

      {error && <p>{error}</p>}

      {!error && offers.length === 0 && <p>No hay cupones disponibles</p>}

      {!error && offers.length > 0 && (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {offers.map((offer) => (
            <div
              key={offer.id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '8px',
                padding: '1rem',
                minWidth: '200px',
              }}
            >
              <h3>{offer.name}</h3>
              <p>Código: <strong>{offer.code}</strong></p>
              <p>Descuento: {offer.discountPercentage}%</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};