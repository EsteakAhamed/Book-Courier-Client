import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Import your images
import crime from '../../../assets/banner/crime-and-punishment.jpg';
import eden from '../../../assets/banner/east-of-eden.jpg';
import dove from '../../../assets/banner/lonesome-dove.jpg';
import mock from '../../../assets/banner/to-kill-a-mockingbird.jpg';

const books = [
    { title: "Crime and Punishment", desc: "A psychological masterpiece exploring redemption and guilt.", img: crime },
    { title: "East of Eden", desc: "An epic family saga set in the Salinas Valley.", img: eden },
    { title: "Lonesome Dove", desc: "A gripping tale of the American West.", img: dove },
    { title: "To Kill a Mockingbird", desc: "A profound look at justice and compassion.", img: mock },
];

const Banner = () => {
    return (
        <div className="container mx-auto py-10 px-4">
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper rounded-2xl h-[500px]"
            >
                {books.map((book, idx) => (
                    <SwiperSlide key={idx} className="relative">
                        <img src={book.img} alt={book.title} className="w-full h-full object-cover" />
                        {/* Overlay for readability */}
                        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white p-6 text-center">
                            <h1 className="text-4xl md:text-6xl font-bold mb-4">{book.title}</h1>
                            <p className="text-lg md:text-xl mb-6 max-w-lg">{book.desc}</p>
                            <Link to="/books" className="btn btn-primary px-8">View All Books</Link>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Banner;