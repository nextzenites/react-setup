function ParagraphComponent({ paragraphText = "", title = 'Title' }) {

    return (
        <>
            <h1 className="mt-2 font-bold text-2xl text-gray-900 ">{title}</h1>
            <p className="mt-2 font-normal text-xl text-gray-900">

                {paragraphText}
            </p>
        </>
    )
}

export default ParagraphComponent;