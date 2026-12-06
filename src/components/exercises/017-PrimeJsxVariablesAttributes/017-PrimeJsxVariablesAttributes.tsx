function PrimeJsxVariablesAttributes() {
  const imageUrl = 'https://via.placeholder.com/120';
  const altText = 'Логотип';
  const linkUrl = 'https://code.mu';
  const className = 'link';
  return (
    <div>
      <div>017. PrimeJsxVariablesAttributes</div>
      <img src={imageUrl} alt={altText} />
      <a href={linkUrl} className={className}>
        Ссылка на code.mu
      </a>
    </div>
  );
}
export default PrimeJsxVariablesAttributes;
