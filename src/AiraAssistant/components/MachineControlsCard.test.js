import { fireEvent, render, screen } from '@testing-library/react';
import { MachineControlsCard } from './MachineControlsCard';

test('requests confirmation once for the final temperature and selected machine', () => {
  const onAction = jest.fn();
  render(<MachineControlsCard lang="en" onAction={onAction} machine={{
    id: 'unit', service_item_id: '42', service_item_name: 'Lobby',
    set_temperature: 27, power: true, fan_speed: 'High', mode: 'Auto',
  }} />);
  const apply = screen.getByRole('button', { name: 'Set Temperature' });
  expect(apply).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Decrease temperature' }));
  fireEvent.click(screen.getByRole('button', { name: 'Decrease temperature' }));
  expect(screen.getByText('25°C')).toBeInTheDocument();
  expect(onAction).not.toHaveBeenCalled();
  fireEvent.click(apply);
  expect(onAction).toHaveBeenCalledTimes(1);
  expect(onAction).toHaveBeenCalledWith(expect.objectContaining({
    type: 'setControl', serviceItemId: '42', setting: 'temperature', value: 25,
  }));
});
