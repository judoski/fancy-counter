import { useEffect, useState } from 'react';
import ButtonContainer from './ButtonContainer';
import Count from './Count';
import CountButton from './CountButton';
import ResetButton from './ResetButton';
import Title from './Title';

function Container() {
    const [count, setCount] = useState(0);
    const locked = count === 5;

    useEffect(() => {
        const handleClick = (event: KeyboardEvent) => {
            if (event.code === 'Space') {
                if (!locked) {
                    setCount(prev => prev + 1);
                }
            }
        };

        window.addEventListener('keydown', handleClick);

        return () => {
            window.removeEventListener('keydown', handleClick);
        };
    }, [count, locked]);

    return (
        <div className={`card ${locked && 'card--limit'}`}>
            <Title locked={locked} />
            <Count count={count} />
            <ResetButton setCount={setCount} />
            <ButtonContainer>
                <CountButton
                    setCount={setCount}
                    type='decrement'
                    locked={locked}
                />
                <CountButton
                    setCount={setCount}
                    type='increment'
                    locked={locked}
                />
            </ButtonContainer>
        </div>
    );
}

export default Container;
