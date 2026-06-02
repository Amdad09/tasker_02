import Footer from './Footer';
import Header from './header';
import Hero from './Hero';
import TaskBoard from './task/TaskBoard';

function App() {
    return (
        <div className="bg-[#191D26] font-[Inter] text-white">
            <Header />
            <div className='flex flex-col justify-center items-center'>
                <Hero />
                <TaskBoard />
            </div>

            <Footer />
        </div>
    );
}

export default App;
