import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MantineProvider } from '@mantine/core';
import { LaunchCard } from '../components/LaunchCard';
import { Launch } from '../types/launch';

const mockLaunch: Launch = {
  flight_number: 1,
  mission_name: 'Test Mission',
  launch_year: '2020',
  rocket: {
    rocket_name: 'Falcon 9',
  },
  links: {
    mission_patch_small: 'https://example.com/patch.png',
  },
  details: 'Test details',
};

describe('LaunchCard', () => {
  it('renders mission name and rocket name', () => {
    const mockOnSeeMore = vi.fn();

    render(
      <MantineProvider>
        <LaunchCard launch={mockLaunch} onSeeMore={mockOnSeeMore} />
      </MantineProvider>
    );

    expect(screen.getByText('Test Mission')).toBeInTheDocument();
    expect(screen.getByText('Falcon 9')).toBeInTheDocument();
  });

  it('calls onSeeMore when button is clicked', () => {
    const mockOnSeeMore = vi.fn();

    render(
      <MantineProvider>
        <LaunchCard launch={mockLaunch} onSeeMore={mockOnSeeMore} />
      </MantineProvider>
    );

    const seeMoreButton = screen.getByText('See more');
    fireEvent.click(seeMoreButton);

    expect(mockOnSeeMore).toHaveBeenCalledWith(mockLaunch);
  });
});
