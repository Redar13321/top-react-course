import styled from 'styled-components';

const Text = styled.p<{ active: boolean }>`
  color: ${(p) => (p.active ? 'green' : 'red')};
`;

function PrimeStylingStyledComponentsConditional() {
  return (
    <div>
      <Text active>Активный</Text>
      <Text active={false}>Неактивный</Text>
    </div>
  );
}
export default PrimeStylingStyledComponentsConditional;
