import styled from 'styled-components';

const Base = styled.div`
  padding: 10px;
`;

const Extended = styled(Base)`
  background: yellow;
`;

function PrimeStylingStyledComponentsExtending() {
  return <Extended>Расширенный стиль</Extended>;
}
export default PrimeStylingStyledComponentsExtending;
