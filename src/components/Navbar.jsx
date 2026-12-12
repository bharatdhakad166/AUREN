import HamburgerButton from './HamburgerButton'
import Button from './Button'
import logo from '../assets/logo.png'
const Navbar = () => {
    return (
        <nav className="w-full bg-white border-b border-gray-100">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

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
                </div>
                <HamburgerButton/>
            </div>

        </nav>
    )
}

export default Navbar;