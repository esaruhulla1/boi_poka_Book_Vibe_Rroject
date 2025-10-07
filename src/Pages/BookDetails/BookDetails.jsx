import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utility/addToDB';

const BookDetails = () => {
    const { id } = useParams()
    const bookId = parseInt(id)
    const data = useLoaderData()
    const singleBook = data.find(book => book.bookId === bookId)
    const { bookName, image,author,category ,rating , publisher, review ,totalPages ,yearOfPublishing  } = singleBook

    const handleMarkAsRead = id =>{
        addToStoredDB(id)
    }

    return (
        <div className='  mx-auto grid grid-cols-2 gap-5 mt-15 mb-20'>
            <div className=' bg-[#f3f3f3] rounded-2xl py-15 px-20 '>
                <img className='' src={image} alt="" />
            </div>
            <div className='space-y-4'>
                <h1 className='text-4xl font-semibold'>{bookName}</h1>
                <h5 className='font-semibold'>{author}</h5>
                <div className='border-t-1'></div>
                <h4 className='font-semibold'>{category}</h4>
                <div className='border-t-1'></div>
                <div className=''>
                    <p> <span className='font-bold'>Review: </span>{review}</p>
                </div>
                <div className='flex gap-15'>
                    <h4 className='font-black'>Tag</h4>
                    <div className='flex gap-6'>
                        <h4 className='text-[#64d253]'>#Yang Adult</h4>
                        <h4 className='text-[#64d253]'>#identity</h4>
                    </div>
                </div>
                <div className='border-t-1'></div>
                <div className='flex gap-20'>
                    <div className=' space-y-2'>
                        <h3 className='text-gray-500'>Number of Pages:</h3>
                        <h3 className='text-gray-500'>Publisher:</h3>
                        <h3 className='text-gray-500'>Year of Publishing:</h3>
                        <h3 className='text-gray-500'>Rating:</h3>
                    </div>
                    <div className=' space-y-2 font-bold'>
                        <h3 className=''>{totalPages}</h3>
                        <h3 className=''>{publisher}</h3>
                        <h3 className=''>{yearOfPublishing}</h3>
                        <h3 className=''>{rating}</h3>
                    </div>
                </div>
                <button onClick={()=> handleMarkAsRead(id)} className="btn  m-2">Read</button>
                <button className="btn btn-info m-2 text-white">WishList</button>
            </div>

        </div>
    );
};

export default BookDetails;