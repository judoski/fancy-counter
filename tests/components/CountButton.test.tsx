import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CountButton from '../../src/components/CountButton';
import Title from '../../src/components/Title';

describe('count button', () => {
    let setCount: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        // Reset the mock before each test so tests are independent
        setCount = vi.fn();
    });

    const renderComponent = (
        buttonType: 'increment' | 'decrement',
        isLocked: boolean
    ) => {
        render(
            <>
                <Title locked={isLocked} />
                <CountButton
                    setCount={setCount}
                    type={buttonType}
                    locked={isLocked}
                />
            </>
        );

        return {
            // Get the button by its accessible name (aria-label)
            button: screen.getByRole('button', {
                name: new RegExp(buttonType, 'i'),
            }),

            user: userEvent.setup(),
        };
    };

    it('should display the correct number when button is incremented', async () => {
        const { button, user } = renderComponent('increment', false);

        await user.click(button);

        // Grab the updater function passed to setCount
        const [updater] = setCount.mock.lastCall!;

        expect(updater(0)).toBe(1);
        expect(updater(5)).toBe(5); // max cap, cannot go above 5
    });

    it('should display the correct number when button is decremented', async () => {
        const { button, user } = renderComponent('decrement', false);

        await user.click(button);

        // Grab the updater function passed to setCount
        const [updater] = setCount.mock.lastCall!;

        expect(updater(2)).toBe(1);
        expect(updater(0)).toBe(0); // min cap, cannot go below 0
    });

    it('should not call setCount when locked', async () => {
        const { button, user } = renderComponent('decrement', true);

        expect(button).toBeDisabled();

        await user.click(button);

        const heading = screen.getByRole('heading', { name: /limit/i });

        expect(setCount).not.toHaveBeenCalled();
        expect(heading).toBeInTheDocument();
    });
});
