import { MinusIcon, PlusIcon } from '@radix-ui/react-icons';

interface Props {
    setCount: React.Dispatch<React.SetStateAction<number>>;
    type: 'increment' | 'decrement';
    locked: boolean;
}

function CountButton({ setCount, type, locked }: Props) {
    const handleClick = (
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
        e.currentTarget.blur();

        if (type === 'increment')
            setCount(prev => {
                if (prev === 5) return prev;
                return prev + 1;
            });

        if (type === 'decrement')
            setCount(prev => {
                if (prev === 0) return prev;
                return prev - 1;
            });
    };

    return (
        <button className='count-btn' onClick={handleClick} disabled={locked}>
            {type === 'decrement' && (
                <MinusIcon className='count-btn-icon' aria-label='decrement' />
            )}
            {type === 'increment' && (
                <PlusIcon className='count-btn-icon' aria-label='increment' />
            )}
        </button>
    );
}

export default CountButton;
