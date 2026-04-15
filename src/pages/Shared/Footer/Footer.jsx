import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { RiTwitterXFill } from 'react-icons/ri';

const Footer = () => {
    return (
        // bg-base-200/300 instead of gray-900 to support light/dark modes
        <footer className="bg-base-200 text-base-content py-10 border-t border-base-300">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="/" className="hover:text-primary transition">Home</a></li>
                            <li><a href="/books" className="hover:text-primary transition">All Books</a></li>
                            <li><a href="/dashboard" className="hover:text-primary transition">Dashboard</a></li>
                            <li><a href="/login" className="hover:text-primary transition">Join Us</a></li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Contact Details</h3>
                        <p className="mb-2 opacity-80">123 Library Lane, Dhaka</p>
                        <p className="mb-2 opacity-80">Email: support@bookcourier.com</p>
                        <p className="opacity-80">Phone: +880</p>
                    </div>

                    {/* Social Icons */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Follow Us</h3>
                        <div className="flex justify-center md:justify-start gap-5 text-2xl">
                            <a href="#" className="hover:text-primary transition"><FaFacebook /></a>
                            <a href="#" className="hover:text-primary transition"><RiTwitterXFill /></a>
                            <a href="#" className="hover:text-primary transition"><FaInstagram /></a>
                            <a href="#" className="hover:text-primary transition"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>

                <hr className="my-8 border-base-300" />

                <div className="text-center text-sm opacity-70">
                    <p>&copy; {new Date().getFullYear()} BookCourier. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;