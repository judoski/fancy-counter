interface Props {
    locked: boolean;
}

function Title({ locked }: Props) {
    const title = 'Fancy Counter';

    const limit = (
        <span>
            Limit! Buy <b>Pro</b> for &gt;5
        </span>
    );

    return <h1 className='title'>{locked ? limit : title}</h1>;
}

export default Title;
