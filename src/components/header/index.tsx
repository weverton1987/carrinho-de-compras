import { FiShoppingCart } from 'react-icons/fi';
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";

export function Header() {
    const { cartAmount } = useContext(CartContext)

    return (
        <header className='w-full bg-slate-200'>
            <nav className='max-w-7xl w-full flex h-16 justify-between items-center px-5 mx-auto'>
                <Link className='font-bold text-2xl' to='/'>
                    Dev Shop
                </Link>
                <Link className='relative' to='/cart'>
                    <FiShoppingCart size={24} color='#121212' />
                    {cartAmount > 0 && (
                        <span className='absolute px-2.5 bg-sky-500 rounded-full w-6 h-6 flex justify-center items-center text-white text-xs -top-3 -right-3'>
                            {cartAmount}
                        </span>
                    )}
                </Link>
            </nav>
        </header>
    )
}