import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MantineProvider } from '@mantine/core';
import { LaunchModal } from '../components/LaunchModal';
import { Launch } from '../types/launch';

const mockLaunch: Launch = {
  flight_number: 1,
  mission_name: 'Test Mission',
  launch_year: '2020',
  rocket: {
    rocket_name: 'Falcon 9',
  },
  links: {
    mission_patch: 'https://example.com/patch.png ',
  },
  details: 'Test mission details',
};

describe('LaunchModal', () => {
  it('renders null when not opened', () => {
    render(
      <MantineProvider>
        <LaunchModal launch={mockLaunch} opened={false} onClose={vi.fn()} />
      </MantineProvider>
    );

    expect(screen.queryByText('Mission name:')).not.toBeInTheDocument();
  });

  it('renders launch details when opened', () => {
    render(
      <MantineProvider>
        <LaunchModal launch={mockLaunch} opened={true} onClose={vi.fn()} />
      </MantineProvider>
    );

    expect(screen.getAllByText('Test Mission').length).toBeGreaterThan(0);
    expect(screen.getByText('Falcon 9')).toBeInTheDocument();
    expect(screen.getByText('Mission name:')).toBeInTheDocument();
    expect(screen.getByText('Rocket name:')).toBeInTheDocument();
    expect(screen.getByText('Details:')).toBeInTheDocument();
    expect(screen.getByText('Test mission details')).toBeInTheDocument();
  });

  it('calls onClose when overlay is clicked', () => {
    const mockOnClose = vi.fn();

    render(
      <MantineProvider>
        <LaunchModal launch={mockLaunch} opened={true} onClose={mockOnClose} />
      </MantineProvider>
    );

    const overlay = document.body.querySelector('[style*="position: fixed"]');

    if (overlay) {
      fireEvent.click(overlay);
    }

    expect(mockOnClose).toHaveBeenCalled();
  });
});
