import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AciFinance from './pages/AciFinance';
import SumberTujuanManagement from './pages/SumberTujuanManagement';
import Preferensi from './pages/Preferensi';
import RiwayatBulanBerjalan from './pages/RiwayatBulanBerjalan';
import SidebarFinance from './components/AciFinance/SidebarFinance.jsx';

// Layout khusus untuk halaman AciFinance
function AciFinanceLayout({ children }) {
    return (
        <div className="d-flex" style={{ minHeight: '100vh', background: '#f0f4f8' }}>
            <SidebarFinance />
            <div className="flex-grow-1 overflow-auto">
                {children}
            </div>
        </div>
    );
}

function App() {
    // ---- STATE GLOBAL (Direset saat refresh) ----
    const [preferences, setPreferences] = useState({
        tanggalGajian: 25
    });

    const [transaksi, setTransaksi] = useState([
        { id: 1, keterangan: 'Gaji Bulanan', tujuan: 'Tabungan Pribadi', sumber: 'Kantor', nominal: 5000000, tipeTransaksi: 'pemasukan', komentar: 'Gaji bulan ini', createdAt: '2026-04-01T08:00:00.000Z', updatedAt: '2026-04-01T08:00:00.000Z' },
        { id: 2, keterangan: 'Bayar Kost', tujuan: 'Ibu Kost', sumber: 'ATM BCA', nominal: 800000, tipeTransaksi: 'pengeluaran', komentar: '', createdAt: '2026-04-02T09:30:00.000Z', updatedAt: '2026-04-02T09:30:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: 'pengeluaran', komentar: 'Pakai ayam', createdAt: '2026-04-02T12:00:00.000Z', updatedAt: '2026-04-02T12:00:00.000Z' },
    ]);

    const [wallets, setWallets] = useState([
        { id: 1, nama: 'Tabungan Pribadi', jenis: 'Rekening', keterangan: 'BCA', nomorRekening: '1234567890', isOwned: true, komentar: 'Rekening utama', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 2, nama: 'Kantor', jenis: 'Lainnya', keterangan: 'Gaji', nomorRekening: '', isOwned: false, komentar: '', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 3, nama: 'Ibu Kost', jenis: 'Lainnya', keterangan: 'Kost', nomorRekening: '0987654321', isOwned: false, komentar: 'Pembayaran kost', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 4, nama: 'ATM BCA', jenis: 'Rekening', keterangan: 'Debit', nomorRekening: '', isOwned: true, komentar: '', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 5, nama: 'Warteg', jenis: 'Lainnya', keterangan: 'Pengeluaran Makan', nomorRekening: '', isOwned: false, komentar: 'Jatah makan siang', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet',  keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
        { id: 6, nama: 'Cash', jenis: 'Dompet', keterangan: 'Uang Fisik Dompet', nomorRekening: '', isOwned: true, komentar: 'Uang tunai', createdAt: '2026-03-31T10:00:00.000Z', updatedAt: '2026-03-31T10:00:00.000Z' },
    ]);

    return (
        <Routes>
            <Route path="/" element={
                <AciFinanceLayout>
                    <AciFinance transaksi={transaksi} setTransaksi={setTransaksi} wallets={wallets} />
                </AciFinanceLayout>
            } />
            <Route path="/acifinance" element={
                <AciFinanceLayout>
                    <AciFinance transaksi={transaksi} setTransaksi={setTransaksi} wallets={wallets} />
                </AciFinanceLayout>
            } />
            <Route path="/wallet-management" element={
                <AciFinanceLayout>
                    <SumberTujuanManagement wallets={wallets} setWallets={setWallets} />
                </AciFinanceLayout>
            } />
            <Route path="/current-month" element={
                <AciFinanceLayout>
                    <RiwayatBulanBerjalan transaksi={transaksi} setTransaksi={setTransaksi} wallets={wallets} preferences={preferences} />
                </AciFinanceLayout>
            } />
            <Route path="/preferences" element={
                <AciFinanceLayout>
                    <Preferensi preferences={preferences} setPreferences={setPreferences} />
                </AciFinanceLayout>
            } />
        </Routes>
    );
}

export default App;
