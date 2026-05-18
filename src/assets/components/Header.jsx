// import 'boxicons/css/boxicons.min.css'

import { useNavigate } from 'react-router';

const Header = () => {

  const navigate = useNavigate();

  const navigateToSignIn = () => {
    navigate('/signin');
  }

  const toggleMobileMenu = () => {
    const mobileMenu = document.getElementById('mobileMenu')

    if (mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
    }

  }

  return (


    <header className="flex justify-between items-center py-4 px-4 lg:px-20 w-full">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-light m-0">
        JOANNA ANDREWS
      </h2>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-12">
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" onClick={() => navigate("/")}>
          ABOUT ME
        </a>
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" onClick={() => navigate("/experience")}>
          EXPERIENCE
        </a>
        <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" onClick={() => navigate("/projects")}>
          ALL PROJECTS
        </a>
        {/* <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" href="#">
          DOCS
        </a> */}
      </nav>

      {/* <button onClick={navigateToSignIn} className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">
        SIGN IN
      </button> */}

      {/* Mobile menu button */}
      <button onClick={toggleMobileMenu} className='md:hidden text-3xl p-2 z-50'>
        < i className='bx  bx-menu'  ></i>
      </button>

      {/* Mobile Menu - hidden by default */}
      <div id='mobileMenu' className='hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur-md'>

        <nav className='flex flex-col gap-6 items-center'>

          <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" onClick={() => navigate("/")}>
            ABOUT ME
          </a>
          <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" onClick={() => navigate("/experience")}>
            EXPERIENCE
          </a>
          <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" onClick={() => navigate("/projects")}>
            ALL PROJECTS
          </a>
          {/* <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-30" href="#">
            DOCS
          </a> */}

        </nav>

      </div>


    </header>
  )

}

export default Header

