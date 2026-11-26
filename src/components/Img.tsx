import { useState } from 'react';
// Imagens ficam em public/images/<arquivo>. Se o arquivo não existir, mostra um espaço reservado elegante.
export default function Img({ file, alt, className = '' }: { file: string; alt: string; className?: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return <div className={'ph ' + className} role="img" aria-label={alt}><span>Foto de referência<br />{file}</span></div>;
  return <img className={className} src={`${import.meta.env.BASE_URL}images/${file}`} alt={alt} loading="lazy" onError={() => setOk(false)} />;
}
