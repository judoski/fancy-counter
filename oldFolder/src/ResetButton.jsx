import { ResetIcon } from '@radix-ui/react-icons';

function ResetButton({ setCount }) {
    const handleClick = event => {
        event.currentTarget.blur();
        setCount(0);
    };

    return (
        <button className='reset-btn'>
            <ResetIcon className='reset-btn-icon' onClick={handleClick} />
        </button>
    );
}

export default ResetButton;
