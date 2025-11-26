function Product({name, imgSrc, imgAlt, price, className}) {

  return(
    <div className={`border p-4 flex flex-col items-center justify-center gap-2 hover:shadow-lg transition-shadow duration-300 bg-amber-300 hover:bg-amber-400 ${className} rounded-lg shadow-md`}>
      <img className="w-25" src={imgSrc} alt={imgAlt} />
      <h2>{name}</h2>
      <h3>{price} €</h3>
      <button className="bg-red-400 border-2 border-amber-400 hover:bg-red-500 transition duration-300 p-2 w-full">
        Añadir al carrito
        </button>
    </div>
  );

}

export default Product;