import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
    const [allBooks, setAllBooks] = useState([])

    return (
        <div>
            <h1 className='text-3xl text-center p-6'>Books</h1>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 '>
                    {
                        data.map((singleBook) => <Book singleBook={singleBook} key={singleBook.bookId}></Book>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;