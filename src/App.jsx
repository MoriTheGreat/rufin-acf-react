import { Routes, Route } from 'react-router-dom';
import AciFinance from './pages/AciFinance';
import SidebarFinance from './components/AciFinance/SidebarFinance.jsx';

// Layout khusus untuk halaman AciFinance
function AciFinanceLayout() {
    return (
        <div className="d-flex" style={{ minHeight: '100vh', background: '#f0f4f8' }}>
            <SidebarFinance />
            <div className="flex-grow-1 overflow-auto">
                <AciFinance />
            </div>
        </div>
    );
}

function App() {
    return (
        <Routes>
            {/* Hanya ada rute AciFinance di microservice ini */}
            <Route path="/" element={<AciFinanceLayout />} />
            {/* Dukung juga path /acifinance agar link lama tetap bekerja jika diarahkan ke port ini */}
            <Route path="/acifinance" element={<AciFinanceLayout />} />
        </Routes>
    );
}

export default App;
