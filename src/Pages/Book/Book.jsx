import React from 'react';
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
    // console.log(singleBook);

    const { bookName, author,bookId , image, rating, category, tags, yearOfPublishing, publisher } = singleBook

    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm border p-6 ">
                <figure className='p-5 bg-gray-100 w-2/2 mx-auto rounded-2xl'>
                    <img
                        className='h-[200px] '
                        src={image}
                        alt="" />
                </figure>
                <div className="card-body space-y-2">
                    <div className='flex justify-center gap-10'>
                        {
                            tags.map(tag => <button>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge bg-[#92eb9f]">{yearOfPublishing
                        }</div>
                    </h2>
                    <p>By: {publisher}</p>
                    <div className='border-t-1 border-dashed'></div>
                    <div className="card-actions  justify-between">
                        <div className="badge badge-outline">{category}</div>
                        <div className="badge badge-outline">{rating}<FaStarHalfAlt /></div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;