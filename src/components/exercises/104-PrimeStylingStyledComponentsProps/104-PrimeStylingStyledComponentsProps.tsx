import styled from 'styled-components';

const Button = styled.button<{ primary?: boolean }>`
  background: ${(props) => (props.primary ? 'blue' : 'gray')};
  color: white;
`;

function PrimeStylingStyledComponentsProps() {
  return (
    <div>
      <Button primary>Primary</Button>
      <Button>Secondary</Button>
    </div>
  );
}
export default PrimeStylingStyledComponentsProps;
