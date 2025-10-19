import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Card, Image, Text, Group } from '@mantine/core';
import { Launch } from '../types/launch';

interface LaunchModalProps {
  launch: Launch | null;
  opened: boolean;
  onClose: () => void;
}

export function LaunchModal({ launch, opened, onClose }: LaunchModalProps) {
  useEffect(() => {
    if (opened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [opened]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && opened) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [opened, onClose]);

  if (!opened || !launch) return null;

  return createPortal(
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <Card
        shadow="lg"
        padding="xl"
        radius="md"
        withBorder
        style={{
          maxWidth: 500,
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Group
          mb="md"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          <div>
            <Text fw={600} size="md">
              {launch.mission_name}
            </Text>
          </div>

          {launch.links?.mission_patch && (
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                marginTop: 'var(--mantine-spacing-md)',
              }}
            >
              <Image
                src={launch.links.mission_patch}
                alt={launch.mission_name}
                width={200}
                height={200}
                fit="contain"
              />
            </div>
          )}
        </Group>

        <div>
          <Text fw={600} mb="0">
            {'Mission name:'}
          </Text>
          <Text mb="xl"> {launch.mission_name}</Text>

          <Text fw={600} mb="0">
            {'Rocket name:'}
          </Text>
          <Text mb="xl"> {launch.rocket?.rocket_name}</Text>

          <Text fw={600} mb="0">
            {'Details:'}
          </Text>
          <Text> {launch.details || 'No details available.'}</Text>
        </div>
      </Card>
    </div>,
    document.body
  );
}
