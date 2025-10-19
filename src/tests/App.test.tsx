import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MantineProvider } from '@mantine/core';
import App from '../App';

const mockLaunches = [
  {
    flight_number: 1,
    mission_name: 'Starlink 2',
    launch_year: '2020',
    rocket: {
      rocket_name: 'Falcon 9',
    },
    links: {
      mission_patch_small: 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png ',
      mission_patch: 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png ',
    },
    details: 'Test mission details',
  },
  {
    flight_number: 2,
    mission_name: 'Crew Dragon',
    launch_year: '2020',
    rocket: {
      rocket_name: 'Falcon 9',
    },
    links: {
      mission_patch_small: 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png ',
      mission_patch: 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png ',
    },
    details: 'Another test mission',
  },
];

global.fetch = vi.fn();

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially', () => {
    vi.mocked(fetch).mockImplementation(() => new Promise(() => {}));

    render(
      <MantineProvider>
        <App />
      </MantineProvider>
    );

    expect(screen.getByText('SpaceX Launches 2020')).toBeInTheDocument();
  });

  it('renders launches after successful fetch', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => mockLaunches,
    } as Response);

    render(
      <MantineProvider>
        <App />
      </MantineProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Starlink 2')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Crew Dragon')).toBeInTheDocument();
    });
  });

  it('opens modal when "See more" button is clicked', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => mockLaunches,
    } as Response);

    render(
      <MantineProvider>
        <App />
      </MantineProvider>
    );

    const seeMoreButtons = await screen.findAllByText('See more');

    fireEvent.click(seeMoreButtons[0]);

    await waitFor(() => {
      expect(screen.getByText('Mission name:')).toBeInTheDocument();
      expect(screen.getByText('Rocket name:')).toBeInTheDocument();
      expect(screen.getByText('Details:')).toBeInTheDocument();
    });
  });

  it('displays error message when fetch fails', async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error('Network error'));

    render(
      <MantineProvider>
        <App />
      </MantineProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });
});
