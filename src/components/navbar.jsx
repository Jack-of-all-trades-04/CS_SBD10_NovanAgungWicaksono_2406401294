const Navbar = () => {
    return (
      <nav className="flex justify-between items-center px-8 py-4 bg-blue-700 text-white shadow-lg">
        <div className="text-xl font-bold tracking-tight">Novan Agung</div>
        <ul className="flex space-x-6 font-medium">
          <li className="hover:text-blue-200 cursor-pointer transition">Home</li>
          <li className="hover:text-blue-200 cursor-pointer transition">Projects</li>
          <li className="hover:text-blue-200 cursor-pointer transition">About Me</li>
        </ul>
      </nav>
    );
  };
  
  export default Navbar;