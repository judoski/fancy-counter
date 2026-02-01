import { render, screen } from '@testing-library/react';
import Count from '../../src/components/Count';

describe('Count', () => {
    it('should display the correct count', () => {
        render(<Count count={0} />);

        expect(screen.getByText(0)).toBeInTheDocument();
    });
});
