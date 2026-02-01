interface Props {
    children: React.ReactNode;
}

function ButtonContainer({ children }: Props) {
    return <section className='button-container'>{children}</section>;
}

export default ButtonContainer;
