const Characteristics = ({children}) => {
    const charArr = Object.entries(children);
    return (

        <div className='text-2xl leading-loose text-justify ml-20'>
            {charArr.map(([key, value]) => (
                <p><span className='display-3'>{key}:</span> {value}</p>
            ))}
        </div>

    )
}



export default Characteristics;