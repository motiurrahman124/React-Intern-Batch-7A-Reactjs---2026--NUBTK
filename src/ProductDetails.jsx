import { useParams } from "react-router"
import Footer from "./common/Footer"
import Header from "./common/Header"
import { useEffect, useState } from "react";

function ProductDetails() {
    const [product, setProduct] = useState({})
    console.log("🚀 ~ ProductDetails ~ product:", product)
    const params = useParams();
    console.log(params.id);

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${params.id}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [params.id])

    return (
        <div>
            <h1>This is product details page</h1>
            <p>The id is: {product.id}</p>
            <h1>Product name: {product.title}</h1>
        </div>
    )
}

export default ProductDetails