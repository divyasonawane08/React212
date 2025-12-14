import { render, screen } from '@testing-library/react';
import App from './App';


//case 1
test('renders learn react link', () => {
  render(<App/>);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

//case 2
// test('renders edit', () => {
//   render(<App/>);
//   const linkElement2 = screen.getByText(/edit/i);
//   expect(linkElement2).toBeInTheDocument();
// });