import { useEffect, useState } from 'react';

const BODA = new Date('2027-10-23T12:00:00+02:00').getTime();

export function useCuentaAtras() {
  const [ahora, setAhora] = useState(Date.now);

  useEffect(() => {
    const reloj = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(reloj);
  }, []);

  const resto = Math.max(0, Math.floor((BODA - ahora) / 1000));
  return {
    terminada: resto === 0,
    dias: Math.floor(resto / 86400),
    horas: Math.floor(resto / 3600) % 24,
    minutos: Math.floor(resto / 60) % 60,
    segundos: resto % 60,
  };
}
