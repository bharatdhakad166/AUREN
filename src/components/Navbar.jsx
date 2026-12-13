import HamburgerButton from './HamburgerButton'
import Button from './Button'
import logo from '../assets/logo.png'
import { useState } from 'react'

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="w-full bg-white border-b border-gray-100">

            <div className="max-w-7xl mx-auto pr-2 flex items-center justify-between">

                {/* Logo */}
                <div>
                    <img src={logo} alt="AUREN Logo" className="h-14 cursor-pointer" />
                </div>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8">

                    <a href="#home" className="text-gray-700 hover:text-black transition">
                        Home
                    </a>

                    <a href="#features" className="text-gray-700 hover:text-black transition">
                        Features
                    </a>

                    <a href="#roadmap" className="text-gray-700 hover:text-black transition">
                        Roadmap
                    </a>

                    <a href="#about" className="text-gray-700 hover:text-black transition">
                        About
                    </a>

                </div>

                {/* Buttons */}
                <div className="flex items-center gap-3">
                    <Button text="Login" variant="secondary" />
                    <Button text="Get Started" variant="primary" />

                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden">
                    <HamburgerButton className="h-4 w-4"/>
                    </button>
                </div>

            </div>

        </nav>
    )
}

export default Navbar;