import { useEffect, useState } from "react";
import Hero from './assets/hero.png'
import { Link } from "react-router";


function Products() {

    const [totalProducts, setTotalProducts] = useState(0)
    const [products, setProducts] = useState([])
    console.log("🚀 ~ Products ~ products:", products)

    useEffect(() => {   
        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(data => { setTotalProducts(data.total); setProducts(data.products) });
    }, [])

    return (
        <div className="py-20">
            <h1 className="text-center text-4xl border-b pb-5 font-bold">This is products page</h1>

            <h2 className="text-center mt-5 text-2xl">Total Products: {totalProducts}</h2>

            <div className="mt-10 grid grid-cols-4 gap-6 px-10">
                {
                    products.map((product, index) => (
                        <Link to={`/products/${product.id}`} className="border bg-amber-200 p-4 rounded-md">
                            <img src={product.thumbnail} alt="" className="h-[300px] w-full object-cover" />
                            <h1 className="mt-5 text-2xl font-medium mb-2">{product.title}</h1>
                            <p className="text-xl">${product.price}</p>
                        </Link>
                    ))
                }

            </div>
        </div>
    )
}

export default Products