import { useState } from 'react';
import '../components/AciFinance/acifinance.css';
import ModalTambahTransaksi from '../components/AciFinance/ModalTambahTransaksi';
import ModalEditTransaksi from '../components/AciFinance/ModalEditTransaksi';

const TIPE_TRANSAKSI = {
    PEMASUKAN: 'pemasukan',
    PENGELUARAN: 'pengeluaran'
};

function RiwayatBulanBerjalan({ transaksi, setTransaksi, wallets, preferences }) {
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(angka);
    };

    const formatDate = (isoString) => {
        if (!isoString) return '-';
        const date = new Date(isoString);
        return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    const formatSimpleDate = (dateObj) => {
        return dateObj.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    // ---- STATE MODAL TAMBAH ----
    const [showInsertTrxModal, setShowInsertTrxModal] = useState(false);

    // ---- STATE MODAL EDIT ----
    const [showEditModal, setShowEditModal] = useState(false);
    const [editTarget, setEditTarget] = useState(null);

    // ---- STATE MODAL HAPUS ----
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // --- HITUNG RENTANG BULAN BERJALAN ---
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const gajian = preferences?.tanggalGajian || 25;

    let startPeriod, endPeriod;

    if (today.getDate() >= gajian) {
        startPeriod = new Date(currentYear, currentMonth, gajian, 0, 0, 0, 0);
        // Tanggal gajian - 1 di bulan depannya
        endPeriod = new Date(currentYear, currentMonth + 1, gajian - 1, 23, 59, 59, 999);
    } else {
        startPeriod = new Date(currentYear, currentMonth - 1, gajian, 0, 0, 0, 0);
        // Tanggal gajian - 1 di bulan ini
        endPeriod = new Date(currentYear, currentMonth, gajian - 1, 23, 59, 59, 999);
    }

    // Filter transaksi hanya dalam rentang waktu bulan berjalan
    // dan urutkan dari yang terbaru ke terlama
    const filteredTransaksi = transaksi.filter(item => {
        const itemDate = new Date(item.createdAt);
        return itemDate >= startPeriod && itemDate <= endPeriod;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // --- HITUNG SALDO ---
    const totalPemasukan = filteredTransaksi
        .filter(item => item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN)
        .reduce((acc, curr) => acc + curr.nominal, 0);

    const totalPengeluaran = filteredTransaksi
        .filter(item => item.tipeTransaksi === TIPE_TRANSAKSI.PENGELUARAN)
        .reduce((acc, curr) => acc + curr.nominal, 0);

    const saldoAkhir = totalPemasukan - totalPengeluaran;

    // --- HANDLER EDIT ---
    const handleOpenEdit = (item) => {
        setEditTarget(item);
        setShowEditModal(true);
    };

    const handleCloseEditModal = () => {
        setShowEditModal(false);
        setEditTarget(null);
    };

    // --- HANDLER HAPUS ---
    const handleOpenDelete = (item) => {
        setDeleteTarget(item);
        setShowDeleteModal(true);
    };

    const handleConfirmDelete = () => {
        setTransaksi(transaksi.filter(t => t.id !== deleteTarget.id));
        setShowDeleteModal(false);
        setDeleteTarget(null);
    };

    const handleCloseDeleteModal = () => {
        setShowDeleteModal(false);
        setDeleteTarget(null);
    };

    // --- VIEW ---
    return (
        <div className="af-page">

            {/* Top Bar */}
            <div className="af-topbar">
                <div>
                    <h5 className="af-topbar-title">
                        <i className="bi bi-calendar2-check-fill af-topbar-icon"></i>
                        Riwayat Transaksi Bulan Berjalan
                    </h5>
                    <small className="af-topbar-subtitle">Periode: {formatSimpleDate(startPeriod)} - {formatSimpleDate(endPeriod)}</small>
                </div>
                <div className="af-topbar-date">
                    <i className="bi bi-calendar3 me-1"></i>
                    {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* Konten Utama */}
            <div className="container-fluid px-4 mt-4 pb-5">

                {/* INFO CARDS */}
                <div className="row mb-4">
                    <div className="col-md-4 mb-3">
                        <div className="af-info-card af-info-card-pemasukan">
                            <p className="af-info-card-label">
                                <i className="bi bi-arrow-up-circle-fill me-2"></i>Total Pemasukan (Bulan Berjalan)
                            </p>
                            <h3 className="af-info-card-value">{formatRupiah(totalPemasukan)}</h3>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="af-info-card af-info-card-pengeluaran">
                            <p className="af-info-card-label">
                                <i className="bi bi-arrow-down-circle-fill me-2"></i>Total Pengeluaran (Bulan Berjalan)
                            </p>
                            <h3 className="af-info-card-value">{formatRupiah(totalPengeluaran)}</h3>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="af-info-card af-info-card-saldo">
                            <p className="af-info-card-label">
                                <i className="bi bi-wallet-fill me-2"></i>Status Saldo (Bulan Berjalan)
                            </p>
                            <h3 className="af-info-card-value">{formatRupiah(saldoAkhir)}</h3>
                        </div>
                    </div>
                </div>

                {/* TABEL RIWAYAT */}
                <div className="row">
                    <div className="col-12">
                        <div className="af-table-card card">
                            <div className="af-table-header">
                                <span><i className="bi bi-calendar-event me-2 text-muted"></i>Transaksi Bulan Berjalan</span>
                                <span className="badge bg-secondary">{filteredTransaksi.length} Transaksi</span>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    <table className="table table-hover table-striped mb-0 align-middle">
                                        <thead className="table-light">
                                            <tr>
                                                <th className="px-4 py-3" style={{ width: '5%' }}>No</th>
                                                <th className="py-3">Keterangan</th>
                                                <th className="py-3">Sumber</th>
                                                <th className="py-3">Tujuan</th>
                                                <th className="px-4 py-3 text-start">Nominal</th>
                                                <th className="py-3 text-center">Tipe Transaksi</th>
                                                <th className="py-3">Pembuatan</th>
                                                <th className="py-3">Perubahan</th>
                                                <th className="py-3">Komentar</th>
                                                <th className="py-3 text-center" style={{ width: '110px' }}>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredTransaksi.map((item, index) => (
                                                <tr key={item.id} className="af-table-row">
                                                    <td className="px-4">{index + 1}</td>
                                                    <td className="fw-semibold">{item.keterangan}</td>
                                                    <td>{item.sumber}</td>
                                                    <td>{item.tujuan}</td>
                                                    <td className="px-4 text-start af-nominal-cell">
                                                        <span style={{ color: item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? '#198754' : '#dc3545' }}>
                                                            {formatRupiah(item.nominal)}
                                                            {item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? ' +' : ' -'}
                                                        </span>
                                                    </td>
                                                    <td className="text-center">
                                                        <span className={`badge af-badge-tipe ${item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? 'bg-success' : 'bg-danger'}`}>
                                                            {item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? 'Pemasukan' : 'Pengeluaran'}
                                                        </span>
                                                    </td>
                                                    <td className="text-muted small">{formatDate(item.createdAt)}</td>
                                                    <td className="text-muted small">{formatDate(item.updatedAt)}</td>
                                                    <td className="text-muted af-cell-wrap">{item.komentar || '-'}</td>
                                                    <td className="text-center">
                                                        <div className="af-action-group">
                                                            <button
                                                                className="af-action-btn af-action-edit"
                                                                title="Ubah"
                                                                onClick={() => handleOpenEdit(item)}
                                                            >
                                                                <i className="bi bi-pencil"></i>
                                                            </button>
                                                            <button
                                                                className="af-action-btn af-action-delete"
                                                                title="Hapus"
                                                                onClick={() => handleOpenDelete(item)}
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            {filteredTransaksi.length === 0 && (
                                                <tr>
                                                    <td colSpan="10" className="text-center py-5 text-muted">
                                                        <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                                                        <h6>Belum ada data transaksi di bulan berjalan</h6>
                                                        <p className="small mb-0">Klik tombol <strong>Tambahkan Transaksi</strong> di bawah untuk menambah data.</p>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* ========== FLOATING ACTION BUTTON ========== */}
            <button
                className="af-fab"
                onClick={() => setShowInsertTrxModal(true)}
                title="Tambahkan Transaksi"
            >
                <span className="af-fab-icon">＋</span>
                <span className="af-fab-text">Tambahkan Transaksi</span>
            </button>

            {/* ========== MODALS ========== */}
            <ModalTambahTransaksi 
                show={showInsertTrxModal} 
                handleClose={() => setShowInsertTrxModal(false)}
                transaksi={transaksi}
                setTransaksi={setTransaksi}
                wallets={wallets}
            />

            <ModalEditTransaksi 
                show={showEditModal} 
                handleClose={handleCloseEditModal}
                targetData={editTarget}
                transaksi={transaksi}
                setTransaksi={setTransaksi}
                wallets={wallets}
            />

            {/* ========== MODAL HAPUS TRANSAKSI ========== */}
            {showDeleteModal && (
                <div
                    className="af-modal-overlay"
                    onClick={(e) => { if (e.target === e.currentTarget) handleCloseDeleteModal(); }}
                >
                    <div className="af-modal af-modal-delete">
                        <div className="af-modal-header af-modal-header-delete">
                            <h6 className="af-modal-title">
                                <i className="bi bi-trash-fill me-2"></i>Hapus Transaksi
                            </h6>
                            <button className="af-modal-close" onClick={handleCloseDeleteModal} title="Tutup">
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="af-modal-body af-modal-body-delete">
                            <p className="af-delete-text">
                                Apakah Anda yakin ingin menghapus transaksi ini?
                            </p>
                            <div className="d-flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary w-50 py-2"
                                    onClick={handleCloseDeleteModal}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className="af-btn-delete w-50 py-2 fw-bold"
                                    onClick={handleConfirmDelete}
                                >
                                    <i className="bi bi-trash-fill me-1"></i>Hapus
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default RiwayatBulanBerjalan;
