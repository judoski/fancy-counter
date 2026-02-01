import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Container from '../../src/components/Container';

describe('Container component', () => {
    it('should increment button when keyboard is pressed', async () => {
        render(<Container />);

        const user = userEvent.setup();
        await user.keyboard('[Space]');

        const result = screen.getByText('1');

        expect(result).toBeInTheDocument();

        await user.keyboard('[Space]');
        await user.keyboard('[Space]');

        expect(screen.getByText('3')).toBeInTheDocument();
    });
});
