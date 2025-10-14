function Paisaje({name, imageUrl}) {
    return (
        <div>
            <h1>{name}</h1>
            <img src={imageUrl} alt={name} />
        </div>
    );
}

export default Paisaje;