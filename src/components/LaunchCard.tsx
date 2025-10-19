import { Card, Image, Text, Button, Group } from '@mantine/core';
import { Launch } from '../types/launch';

interface LaunchCardProps {
  launch: Launch;
  onSeeMore: (launch: Launch) => void;
}

export function LaunchCard({ launch, onSeeMore }: LaunchCardProps) {
  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Group>
        {' '}
        {launch.links?.mission_patch_small && (
          <Image
            src={launch.links.mission_patch_small}
            alt={launch.mission_name}
            width={50}
            height={50}
          />
        )}
        <div style={{ flex: 1 }}>
          <Text fw={500} size="lg" mb={5}>
            {launch.mission_name}
          </Text>

          <Text c="dimmed" size="sm">
            {launch.rocket?.rocket_name}
          </Text>
        </div>
      </Group>

      <Button
        variant="dark"
        color="blue"
        fullWidth
        mt="md"
        onClick={() => onSeeMore(launch)}
      >
        See more
      </Button>
    </Card>
  );
}
