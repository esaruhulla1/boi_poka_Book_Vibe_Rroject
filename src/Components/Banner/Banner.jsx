import React from 'react';
import banner_img from '../../assets/Banner_book.png'

const Banner = () => {
    return (
        <div className='my-10 flex justify-around items-center p-16 rounded-2xl bg-[#f3f3f3]'>
            <div>
                <h1 className='text-[56px] font-bold'>Books to freshen up <br /> your bookshelf</h1>
                <button className='mt-6 p-5 text-white rounded-lg btn bg-[#23be0a]'>View The List</button>
            </div>
            <div>
                <img className='' src={banner_img} alt="" />
            </div>
        </div>
    );
};

export default Banner;