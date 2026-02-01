interface Props {
    count: number;
}

function Count({ count }: Props) {
    return <p className='count'>{count}</p>;
}

export default Count;
