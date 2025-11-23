function ButtonComponent( {buttonText = "Button" } ) {

    return (
        <button className='min-w-16 p-2 mt-2 bg-indigo-500 hover:bg-indigo-800 cursor-pointer rounded-md text-white'> {buttonText} </button>
    )
}

export default ButtonComponent;