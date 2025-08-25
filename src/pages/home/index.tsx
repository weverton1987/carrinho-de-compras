import { BsCartPlus } from "react-icons/bs";
import { useState, useEffect, useContext } from "react";
import { api } from "../../services/api";
import { CartContext } from "../../contexts/CartContext";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export interface ProductProps {
    id: number;
    title: string;
    description: string;
    price: number;
    cover: string;
}

export function Home() {
    const { addItemCart } = useContext(CartContext)
    const [products, setProducts] = useState<ProductProps[]>([])

    useEffect(() => {
        async function getProducts() {
            const response = await api.get('/products')
            setProducts(response.data)
        }
        getProducts()
    }, [])

    function handleAddCartItem(product: ProductProps) {
        toast.success('Produto adicionado no carrinho.', {
            style: {
                borderRadius: 10,
                backgroundColor: '#121212',
                color: '#fff'
            }
        })
        addItemCart(product)
    }

    return (
        <div>
            <main className="w-full max-w-7xl px-4 mx-auto">
                <h1 className="font-bold text-2xl mb-4 mt-10 text-center">Produtos em alta</h1>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
                    {products.map(item => (
                        <section key={item.id} className="w-full">
                            <Link to={`/product/${item.id}`}>
                                <img className="w-full rounded-lg max-h-70 mb-2" src={item.cover} />
                                <p className="font-medium mt-1 mb-2">{item.title}</p>
                            </Link>
                            <div className="flex gap-3 items-center">
                                <strong className="text-zinc-700/90">{item.price.toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'brl'
                                })}</strong>
                                <button onClick={() => handleAddCartItem(item)} className="bg-zinc-900 p-1 rounded">
                                    <BsCartPlus size={20} color="#fff" />
                                </button>
                            </div>
                        </section>
                    ))}
                </div>
            </main>
        </div>
    )
}