import { useEffect } from 'react';
import { Container, Grid, LoadingOverlay, Text, Title } from '@mantine/core';
import { useLaunchesReducer } from './hooks/useLaunchesReducer';
import { LaunchCard } from './components/LaunchCard';
import { LaunchModal } from './components/LaunchModal';
import { Launch } from './types/launch';

export default function App() {
  const { state, dispatch } = useLaunchesReducer();

  const fetchLaunches = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      const response = await fetch(
        'https://api.spacexdata.com/v3/launches?launch_year=2020'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch launches');
      }

      const data: Launch[] = await response.json();

      dispatch({ type: 'SET_LAUNCHES', payload: data });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error instanceof Error ? error.message : 'An error occurred',
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  useEffect(() => {
    fetchLaunches();
  }, []);

  const handleSeeMore = (launch: Launch) => {
    dispatch({ type: 'SELECT_LAUNCH', payload: launch });
    dispatch({ type: 'OPEN_MODAL' });
  };

  const handleCloseModal = () => {
    dispatch({ type: 'CLOSE_MODAL' });
  };

  return (
    <Container py="xl">
      <LoadingOverlay visible={state.loading} zIndex={1000} />

      <Title ta="center" mb="xl">
        SpaceX Launches 2020
      </Title>

      {state.error && (
        <Text c="red" ta="center" mb="md">
          Error:{state.error}
        </Text>
      )}

      <Grid>
        {state.launches.map((launch) => (
          <Grid.Col
            key={launch.flight_number}
            span={{ base: 12, sm: 6, md: 4 }}
          >
            <LaunchCard launch={launch} onSeeMore={handleSeeMore} />
          </Grid.Col>
        ))}
      </Grid>

      <LaunchModal
        launch={state.selectedLaunch}
        opened={state.modalOpen}
        onClose={handleCloseModal}
      />
    </Container>
  );
}
