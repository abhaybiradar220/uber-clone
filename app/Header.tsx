//app/components/Header.jsx or src/components/Header.jsx
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-bold text-gray-800">Uber</div>
        <nav className="space-x-6 text-gray-600">
          <a href="#" className="hover:text-black">Ride</a>
          <a href="#" className="hover:text-black">Earn</a>
          <a href="#" className="hover:text-black">Business</a>
          <a href="#" className="hover:text-black">About</a>
        </nav>
        <div className="space-x-3">
           <Link href="/login">
          <button className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-100">Log in</button>
          </Link>
          <Link href="register">
          <button className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">Sign up</button>
          </Link>
          
        </div>
      </div>
    </header>
  );
}
