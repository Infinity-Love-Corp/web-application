import { render, screen } from '@testing-library/react';
import Home from '@/pages/index';

describe('Homepage', () => {
  it('should render welcome message', () => {
    render(<Home />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/Welcome to Your New Project/i);
  });

  it('should render get started button', () => {
    render(<Home />);
    
    const button = screen.getByRole('button', { name: /get started/i });
    expect(button).toBeInTheDocument();
  });
});

