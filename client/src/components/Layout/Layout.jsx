import {Link, useLocation} from 'react-router-dom';
import {FileText, BookOpen, HelpCircle, Sparkles} from 'lucide-react';

function Header(){
    const location = useLocation();

    const navLinks =[
        {path: '/', label: 'Beranda', icon: Sparkles},
        {path: '/generator', label: 'Generator', icon: FileText},
       {path: '/tutorial', label: 'Tutorial', icon:BookOpen},
       {path:'/about',label: 'Tentang', icon: HelpCircle},
    ];

    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            <nav className="container-custom py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                    <div className="bg-blue-600 text-white p-2 rounded-lg">
                        <FileText size={20}/>
                    </div>
                    <span className="font-bold text-xl text-gray-800">Skripsi<span className="text-blue-600">Assist</span></span>
                    </Link>

                    {/* Navigation Links*/}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map(({path, label, icon:Icon})=>(
                            <Link key={path}
                            to={path}
                            className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition ${location.pathname === path ? 'text-blue-600 bg-blue-50':'text-gray-600 hover:text-blue-600 hover:bg-gray-50'}`}>
                                <Icon size={18}/>
                                <span>{label}</span>
                                </Link>
                        ))}
                    </div>
                    {/* CTA Button */}
                    <Link to="/generator"
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2">
                        <Sparkles size={18}/>
                        <span>Mulai Generate</span>
                    </Link>
                </div>
            </nav>
        </header>
    );
}

function Footer(){
    return (
        <footer className="bg-white border-t border-gray-200 mt-20">
            <div className="container-custom py-8">
                <div className="text-center text-gray-500 text-sm">
                    <p>© 2026 SkripsiAssist - Membantu riset skripsi, bukan menggantikan kerja kerasmu</p>
                    <p className="mt-2 text-xs">Hasil Generate adalah draf awal. Selalu konsultasi dengan dosen pembimbing.</p>
                </div>
            </div>
        </footer>
    );
}

export function Layout({children}){
    return (
        <div className = "min-h-screen flex flex-col">
            <Header/>
            <main className="flex-grow">
                {children}
            </main>
            <Footer/>   
        </div>
    );
}