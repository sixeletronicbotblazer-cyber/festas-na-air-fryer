import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

const BUYERS = [
  { name: 'Juliana Ferreira', city: 'São Paulo/SP' },
  { name: 'Mariana Alves', city: 'Belo Horizonte/MG' },
  { name: 'Fernanda Lima', city: 'Rio de Janeiro/RJ' },
  { name: 'Camila Duarte', city: 'Curitiba/PR' },
  { name: 'Patrícia Sousa', city: 'Salvador/BA' },
  { name: 'Luciana Barbosa', city: 'Recife/PE' },
  { name: 'Adriana Nogueira', city: 'Fortaleza/CE' },
  { name: 'Renata Campos', city: 'Porto Alegre/RS' },
  { name: 'Simone Vasconcelos', city: 'Manaus/AM' },
  { name: 'Tatiane Moraes', city: 'Goiânia/GO' },
  { name: 'Rosana Pereira', city: 'Ribeirão Preto/SP' },
  { name: 'Elaine Cristina dos Santos', city: 'Uberlândia/MG' },
  { name: 'Vanessa Ribeiro', city: 'Blumenau/SC' },
  { name: 'Kátia Regina Almeida', city: 'Campina Grande/PB' },
  { name: 'Denise Fonseca', city: 'Sorriso/MT' },
];

const FIRST_DELAY_MS = 6000;
const VISIBLE_MS = 6000;
const HIDDEN_MIN_MS = 9000;
const HIDDEN_MAX_MS = 18000;
const MINUTES_MIN = 2;
const MINUTES_MAX = 15;

export default function PurchaseToasts() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let timer = null;
    let index = Math.floor(Math.random() * BUYERS.length);

    const loop = (delay, showing) => {
      timer = setTimeout(() => {
        if (cancelled) return;
        if (showing) {
          setToast(null);
          loop(HIDDEN_MIN_MS + Math.random() * (HIDDEN_MAX_MS - HIDDEN_MIN_MS), false);
        } else {
          index = (index + 1 + Math.floor(Math.random() * (BUYERS.length - 1))) % BUYERS.length;
          const minutes = MINUTES_MIN + Math.floor(Math.random() * (MINUTES_MAX - MINUTES_MIN));
          setToast({ buyer: BUYERS[index], minutes });
          loop(VISIBLE_MS, true);
        }
      }, delay);
    };

    loop(FIRST_DELAY_MS, false);
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  if (!toast) return null;

  return (
    <div className="purchase-toast" role="status" aria-live="polite">
      <span className="purchase-toast__icon" aria-hidden="true"><ShoppingBag size={18} /></span>
      <div>
        <strong>{toast.buyer.name}</strong>
        <p>{toast.buyer.city} · comprou há {toast.minutes} minutos</p>
      </div>
    </div>
  );
}
