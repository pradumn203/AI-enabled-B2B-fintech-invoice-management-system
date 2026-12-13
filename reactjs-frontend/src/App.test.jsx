import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  // The app loads invoices from the Java backend on mount; no backend runs during tests.
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ json: () => Promise.resolve([]) })));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('renders the invoice list page and requests invoices from the backend', async () => {
  render(<App />);
  expect(screen.getByText(/invoice list/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /analytics view/i })).toBeInTheDocument();
  await waitFor(() =>
    expect(fetch).toHaveBeenCalledWith('http://localhost:8081/backend/DisplayServlet')
  );
});
