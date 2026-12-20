import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import Button from '@mui/material/Button';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import toast from "react-hot-toast";
import ProtectedRoute from "../../ProtectedRoute.jsx";

const CartUrl = 'http://localhost:3000/api/cart';

const Store = () => {
    const [cart, setCart] = useState([]);
    const loggeduser = JSON.parse(localStorage.getItem("auth_user")); // Get logged user info
    const userId = loggeduser?._id;
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);


    // useEffect(() => {
    //   axios.get(`http://localhost:3000/cart/${userId}`)
    //     .then(response => setCart(response.data.items))
    //     .catch(error => console.error('Error fetching cart:', error));
    // }, []);

    useEffect(() => {
        axios.get(`http://localhost:3000/api/trainings`)
            .then((responce) => {

                const fetchedProduct = responce.data.map(datum => ({
                    id: datum._id,
                    productName: datum.name,
                    price: datum.price,
                    productImage: datum.photo,
                    duration: datum.duration,
                    description: datum.description,
                    trainer: datum.trainer.map(t => t.name)
                }));

                setProducts(fetchedProduct);
            })
            .catch((error) => console.error('Error fetching products:', error));

        axios.get(`${CartUrl}?user=${userId}`)
            .then(res => {
                setCart(res.data);
                console.log(res.data);
            })
            .catch(err => {
                console.log("Errors : " + err);
            })

    }, []);

    const handleAddToCart = (product) => {

        const obj = {
            user: userId,
            training: [product]
        }

        axios.post('http://localhost:3000/api/cart', obj)
            .then(() => {
                toast.success("Successfully Added to Cart");
            })
            .catch(error => {
                toast.error('Error adding to cart:')
                console.error('Error adding to cart:', error)
            });
    };

    return (
        <div className="dark:bg-black dark:text-white  py-4  px-56">
            <div className="flex justify-between items-center my-4">
                <h1 className="font-bold text-2xl">Lesson Plans</h1>
                <div className="relative cursor-pointer" onClick={() => navigate('/cart')}>
                    {/* <img src={cartIcon} alt="Cart" className="size-8" /> */}
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm border-2 border-blue-400 dark:border-blue-300 shadow-md shadow-blue-500/25 transition-all duration-200"
                    >
                        <ShoppingCartOutlinedIcon fontSize="small" />
                        <span>Go To Cart</span>
                    </button>
                    {cart.length > 0 && (
                        <span
                            className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-xs rounded-full px-2">
              {cart.length}
            </span>
                    )}
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {products.map((product) => (
                    <div key={product.id}
                         className="relative dark:bg-gray-800 dark:text-white bg-white shadow-md rounded-md overflow-hidden flex justify-center items-center flex-col p-4">
                        <img src={`data:image/png;base64,${product.productImage}`}
                             className="w-full h-full object-cover" alt={product.productName}/>

                        <div className="p-4 w-full text-center flex justify-center items-center">
                            <div className="w-full flex flex-col justify-start items-center">
                                <h5 className="font-semibold text-lg">{product.productName}</h5>
                                <p className="text-gray-500">Price: Rs. {product.price}</p>
                            </div>
                            <div className="w-full flex justify-end items-center">
                                {userId ?
                                    <Button onClick={() => handleAddToCart(product.id)} className='h-12'
                                            variant="contained" startIcon={<AddShoppingCartOutlinedIcon/>}>
                                        Add To Cart
                                    </Button>
                                    :
                                    <Button onClick={() => navigate('/login')} className='h-12'
                                            variant="contained" startIcon={<AddShoppingCartOutlinedIcon/>}>
                                        LogIn to Add
                                    </Button>
                                }

                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default Store;
