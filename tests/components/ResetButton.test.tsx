import { render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import ResetButton from '../../src/components/ResetButton';
import Title from '../../src/components/Title';

describe('Reset Button', () => {
    let setCount: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        // Reset the mock before each test so tests are independent
        setCount = vi.fn();
    });

    const renderComponent = (isLocked: boolean) => {
        render(
            <>
                <Title locked={isLocked} />
                <ResetButton setCount={setCount} />
            </>
        );

        return {
            // Get the button by its role
            button: screen.getByRole('button', { name: /reset/i }),

            user: userEvent.setup(),
        };
    };

    it('should render correct heading', () => {
        renderComponent(false);

        const heading = screen.getByRole('heading', { name: /fancy/i });
        expect(heading).toBeInTheDocument();
    });

    it('should call setCount with 0 when clicked', async () => {
        const { button, user } = renderComponent(true);

        await user.click(button);

        expect(setCount).toHaveBeenCalledTimes(1);
        expect(setCount).toHaveBeenCalledWith(0);
    });

    it('should remove focus from the button after click', async () => {
        const { button, user } = renderComponent(false);

        button.focus();
        expect(button).toHaveFocus();

        await user.click(button);

        expect(button).not.toHaveFocus();
    });
});
