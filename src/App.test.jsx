import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeAll(() => {
  window.scrollTo = vi.fn();
});

test('renders the requested route', () => {
  window.history.pushState({}, '', '/getting-here');
  render(<App />);
  expect(screen.getByRole('heading', { name: /cross the water/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /open in google maps/i })).toBeInTheDocument();
});

test('general booking links open the Delamore Cove collection', async () => {
  const collectionUrl = 'https://bemyguestwaiheke.co.nz/collections/delamore-cove-estate-and-studios';
  const user = userEvent.setup();
  window.history.pushState({}, '', '/');
  render(<App />);

  const availabilityLinks = screen.getAllByRole('link', { name: /^check availability$/i });
  expect(availabilityLinks).toHaveLength(2);
  for (const link of availabilityLinks) {
    expect(link).toHaveAttribute('href', collectionUrl);
  }
  expect(screen.getByRole('link', { name: /book delamore cove through be my guest waiheke/i }))
    .toHaveAttribute('href', collectionUrl);

  await user.click(screen.getByRole('button', { name: /open navigation/i }));
  const mobileNavigation = screen.getByRole('navigation', { name: /mobile navigation/i });
  const mobileBooking = within(mobileNavigation).getByRole('link', { name: /^check availability$/i });
  expect(mobileBooking).toHaveAttribute('href', collectionUrl);
  expect(within(mobileNavigation).getByRole('link', { name: /^home$/i })).toHaveFocus();
  mobileBooking.focus();
  await user.tab();
  expect(screen.getByRole('button', { name: /close navigation/i })).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(screen.getByRole('button', { name: /open navigation/i })).toHaveFocus();
  expect(mobileNavigation).not.toBeInTheDocument();
});

test('opens a suite as an accessible dialog and returns to its trigger on Back', async () => {
  const user = userEvent.setup();
  window.history.pushState({}, '', '/suites');
  render(<App />);
  const trigger = screen.getByRole('button', { name: /explore kauri/i });
  await user.click(trigger);
  const dialog = screen.getByRole('dialog', { name: /kauri/i });
  expect(within(dialog).getByRole('button', { name: /close suite details/i })).toHaveFocus();
  expect(within(dialog).getByRole('link', { name: /check kauri availability/i }))
    .toHaveAttribute('href', 'https://bemyguestwaiheke.co.nz/listings/delamorecove-kauri-studio');

  window.history.back();
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
  expect(window.location.pathname).toBe('/suites');
  expect(trigger).toHaveFocus();
});
