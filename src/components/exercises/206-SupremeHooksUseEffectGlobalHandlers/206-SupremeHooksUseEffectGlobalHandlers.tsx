import { useEffect, useState } from 'react';

function SupremeHooksUseEffectGlobalHandlers() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return <p>Ширина окна: {width}</p>;
}
export default SupremeHooksUseEffectGlobalHandlers;
