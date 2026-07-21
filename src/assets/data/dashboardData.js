import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Dashboard() {
    return (
        <div className="bg-white rounded-xl shadow-lg flex overflow-hidden">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-8">

                    Dashboard Content

                </div>

            </div>

        </div>
    );
}