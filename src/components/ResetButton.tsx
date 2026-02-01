import { ResetIcon } from '@radix-ui/react-icons';

interface Props {
    setCount: (count: number) => void;
}

function ResetButton({ setCount }: Props) {
    const handleCick = (
        event: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
        event.currentTarget.blur();
        setCount(0);
    };

    return (
        <button className='reset-btn' onClick={handleCick}>
            <ResetIcon className='reset-btn-icon' aria-label='reset' />
        </button>
    );
}

export default ResetButton;
