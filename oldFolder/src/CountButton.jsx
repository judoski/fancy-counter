import { MinusIcon, PlusIcon } from '@radix-ui/react-icons';

function CountButton({ setCount, type, locked }) {
    const handleclick = event => {
        event.currentTarget.blur();

        if (type === 'decrement')
            setCount(prev => {
                if (prev <= 0) return prev; // Prevent negative count
                return prev - 1;
            });
        if (type === 'increment')
            setCount(prev => {
                if (prev >= 5) return prev;
                return prev + 1;
            });
    };

    return (
        <button className='count-btn' onClick={handleclick} disabled={locked}>
            {type === 'decrement' ? (
                <MinusIcon className='count-btn-icon' />
            ) : (
                <PlusIcon className='count-btn-icon' />
            )}
        </button>
    );
}

export default CountButton;
