// src/pages/AciFinance.jsx
import { useState } from 'react';
import '../components/AciFinance/acifinance.css';

const TIPE_TRANSAKSI = {
    PEMASUKAN: 'pemasukan',
    PENGELUARAN: 'pengeluaran'
};

function AciFinance() {
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(angka);
    };

    const [transaksi, setTransaksi] = useState([
        { id: 1, keterangan: 'Gaji Bulanan', tujuan: 'Tabungan Pribadi', sumber: 'Kantor', nominal: 5000000, tipeTransaksi: TIPE_TRANSAKSI.PEMASUKAN },
        { id: 2, keterangan: 'Bayar Kost', tujuan: 'Ibu Kost', sumber: 'ATM BCA', nominal: 800000, tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN },
        { id: 3, keterangan: 'Makan Siang', tujuan: 'Warteg', sumber: 'Cash', nominal: 25000, tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN },
    ]);

    // ---- STATE MODAL TAMBAH ----
    const [showInsertTrxModal, setShowInsertTrxModal] = useState(false);
    const [input, setInput] = useState({
        keterangan: '',
        tujuan: '',
        sumber: '',
        nominal: '',
        tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN
    });
    const [errors, setErrors] = useState({});

    // ---- STATE MODAL EDIT ----
    const [showEditModal, setShowEditModal] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [editInput, setEditInput] = useState({
        keterangan: '',
        tujuan: '',
        sumber: '',
        nominal: '',
        tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN
    });
    const [editErrors, setEditErrors] = useState({});

    // ---- STATE MODAL HAPUS ----
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // --- HANDLER TAMBAH ---
    const handleKeteranganChange = (e) => {
        setInput({ ...input, keterangan: e.target.value });
        if (errors.keterangan) setErrors({ ...errors, keterangan: null });
    };
    const handleTujuanChange = (e) => {
        setInput({ ...input, tujuan: e.target.value });
        if (errors.tujuan) setErrors({ ...errors, tujuan: null });
    };
    const handleSumberChange = (e) => {
        setInput({ ...input, sumber: e.target.value });
        if (errors.sumber) setErrors({ ...errors, sumber: null });
    };
    const handleNominalChange = (e) => {
        const value = e.target.value;
        const cleanValue = value.replace(/\D/g, '');
        let formattedValue = '';
        if (cleanValue !== '') {
            formattedValue = new Intl.NumberFormat('id-ID').format(cleanValue);
        }
        setInput({ ...input, nominal: formattedValue });
        if (errors.nominal) setErrors({ ...errors, nominal: null });
    };
    const handleTipeChange = (e) => {
        setInput({ ...input, tipeTransaksi: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!input.keterangan.trim()) newErrors.keterangan = 'Keterangan wajib diisi!';
        if (!input.tujuan.trim()) newErrors.tujuan = 'Tujuan wajib diisi!';
        if (!input.sumber.trim()) newErrors.sumber = 'Sumber dana wajib diisi!';
        if (!input.nominal) newErrors.nominal = 'Nominal tidak boleh 0!';
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

        const nominalBersih = parseInt(input.nominal.replace(/\./g, ''));
        const dataBaru = {
            id: Date.now(),
            keterangan: input.keterangan,
            tujuan: input.tujuan,
            sumber: input.sumber,
            nominal: nominalBersih,
            tipeTransaksi: input.tipeTransaksi
        };
        setTransaksi([...transaksi, dataBaru]);
        setInput({ keterangan: '', tujuan: '', sumber: '', nominal: '', tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN });
        setErrors({});
        setShowInsertTrxModal(false);
    };

    const handleCloseModal = () => {
        setShowInsertTrxModal(false);
        setErrors({});
    };

    // --- HANDLER EDIT ---
    const handleOpenEdit = (item) => {
        setEditTarget(item);
        setEditInput({
            keterangan: item.keterangan,
            tujuan: item.tujuan,
            sumber: item.sumber,
            nominal: new Intl.NumberFormat('id-ID').format(item.nominal),
            tipeTransaksi: item.tipeTransaksi
        });
        setEditErrors({});
        setShowEditModal(true);
    };

    const handleEditNominalChange = (e) => {
        const value = e.target.value;
        const cleanValue = value.replace(/\D/g, '');
        let formattedValue = '';
        if (cleanValue !== '') {
            formattedValue = new Intl.NumberFormat('id-ID').format(cleanValue);
        }
        setEditInput({ ...editInput, nominal: formattedValue });
        if (editErrors.nominal) setEditErrors({ ...editErrors, nominal: null });
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!editInput.keterangan.trim()) newErrors.keterangan = 'Keterangan wajib diisi!';
        if (!editInput.tujuan.trim()) newErrors.tujuan = 'Tujuan wajib diisi!';
        if (!editInput.sumber.trim()) newErrors.sumber = 'Sumber dana wajib diisi!';
        if (!editInput.nominal) newErrors.nominal = 'Nominal tidak boleh 0!';
        if (Object.keys(newErrors).length > 0) { setEditErrors(newErrors); return; }

        const nominalBersih = parseInt(editInput.nominal.replace(/\./g, ''));
        setTransaksi(transaksi.map(t =>
            t.id === editTarget.id
                ? { ...t, keterangan: editInput.keterangan, tujuan: editInput.tujuan, sumber: editInput.sumber, nominal: nominalBersih, tipeTransaksi: editInput.tipeTransaksi }
                : t
        ));
        setShowEditModal(false);
        setEditTarget(null);
    };

    const handleCloseEditModal = () => {
        setShowEditModal(false);
        setEditTarget(null);
        setEditErrors({});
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

    // --- HITUNG SALDO ---
    const totalPemasukan = transaksi
        .filter(item => item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN)
        .reduce((acc, curr) => acc + curr.nominal, 0);

    const totalPengeluaran = transaksi
        .filter(item => item.tipeTransaksi === TIPE_TRANSAKSI.PENGELUARAN)
        .reduce((acc, curr) => acc + curr.nominal, 0);

    const saldoAkhir = totalPemasukan - totalPengeluaran;

    // --- VIEW ---
    return (
        <div className="af-page">

            {/* Top Bar */}
            <div className="af-topbar">
                <div>
                    <h5 className="af-topbar-title">
                        <i className="bi bi-bar-chart-fill af-topbar-icon"></i>
                        Dashboard Keuangan
                    </h5>
                    <small className="af-topbar-subtitle">Kelola pemasukan &amp; pengeluaran Anda</small>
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
                                <i className="bi bi-arrow-up-circle-fill me-2"></i>Total Pemasukan
                            </p>
                            <h3 className="af-info-card-value">{formatRupiah(totalPemasukan)}</h3>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="af-info-card af-info-card-pengeluaran">
                            <p className="af-info-card-label">
                                <i className="bi bi-arrow-down-circle-fill me-2"></i>Total Pengeluaran
                            </p>
                            <h3 className="af-info-card-value">{formatRupiah(totalPengeluaran)}</h3>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="af-info-card af-info-card-saldo">
                            <p className="af-info-card-label">
                                <i className="bi bi-wallet-fill me-2"></i>Sisa Saldo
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
                                <span><i className="bi bi-clock-history me-2 text-muted"></i>Riwayat Transaksi</span>
                                <span className="badge bg-secondary">{transaksi.length} Transaksi</span>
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
                                                <th className="py-3 text-center">Tipe Transaksi</th>
                                                <th className="px-4 py-3 text-start">Nominal</th>
                                                <th className="py-3 text-center" style={{ width: '110px' }}>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {transaksi.map((item, index) => (
                                                <tr key={item.id} className="af-table-row">
                                                    <td className="px-4">{index + 1}</td>
                                                    <td className="fw-semibold">{item.keterangan}</td>
                                                    <td>{item.sumber}</td>
                                                    <td>{item.tujuan}</td>
                                                    <td className="text-center">
                                                        <span className={`badge af-badge-tipe ${item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? 'bg-success' : 'bg-danger'}`}>
                                                            {item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? 'Pemasukan' : 'Pengeluaran'}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 text-start af-nominal-cell">
                                                        <span style={{ color: item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? '#198754' : '#dc3545' }}>
                                                            {formatRupiah(item.nominal)}
                                                            {item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN ? ' +' : ' -'}
                                                        </span>
                                                    </td>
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
                                        </tbody>
                                    </table>

                                    {transaksi.length === 0 && (
                                        <div className="text-center py-5 text-muted">
                                            <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                                            <h6>Belum ada data transaksi</h6>
                                            <p className="small mb-0">Klik tombol <strong>Tambahkan Transaksi</strong> di bawah untuk menambah data.</p>
                                        </div>
                                    )}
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

            {/* ========== MODAL TAMBAH TRANSAKSI ========== */}
            {showInsertTrxModal && (
                <div
                    className="af-modal-overlay"
                    onClick={(e) => { if (e.target === e.currentTarget) handleCloseModal(); }}
                >
                    <div className="af-modal">
                        <div className="af-modal-header">
                            <h6 className="af-modal-title">
                                <i className="bi bi-plus-circle me-2"></i>Tambah Transaksi
                            </h6>
                            <button className="af-modal-close" onClick={handleCloseModal} title="Tutup">
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="af-modal-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Keterangan</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.keterangan ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Beli Kopi"
                                        value={input.keterangan}
                                        onChange={handleKeteranganChange}
                                    />
                                    {errors.keterangan && <div className="invalid-feedback d-block">{errors.keterangan}</div>}
                                </div>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Tujuan</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.tujuan ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Warteg, Toko"
                                        value={input.tujuan}
                                        onChange={handleTujuanChange}
                                    />
                                    {errors.tujuan && <div className="invalid-feedback d-block">{errors.tujuan}</div>}
                                </div>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Sumber / Wallet</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.sumber ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Dompet, ATM BCA"
                                        value={input.sumber}
                                        onChange={handleSumberChange}
                                    />
                                    {errors.sumber && <div className="invalid-feedback d-block">{errors.sumber}</div>}
                                </div>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Nominal (Rp)</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.nominal ? 'is-invalid' : ''}`}
                                        placeholder="0"
                                        value={input.nominal}
                                        onChange={handleNominalChange}
                                    />
                                    {errors.nominal && <div className="invalid-feedback d-block">{errors.nominal}</div>}
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold">Tipe Transaksi</label>
                                    <select className="form-select" value={input.tipeTransaksi} onChange={handleTipeChange}>
                                        <option value={TIPE_TRANSAKSI.PENGELUARAN}>Pengeluaran (Outcome)</option>
                                        <option value={TIPE_TRANSAKSI.PEMASUKAN}>Pemasukan (Income)</option>
                                    </select>
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-outline-secondary w-50 py-2" onClick={handleCloseModal}>
                                        Batal
                                    </button>
                                    <button type="submit" className="btn btn-success w-50 py-2 fw-bold">
                                        <i className="bi bi-check-circle me-1"></i>Simpan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* ========== MODAL EDIT TRANSAKSI ========== */}
            {showEditModal && (
                <div
                    className="af-modal-overlay"
                    onClick={(e) => { if (e.target === e.currentTarget) handleCloseEditModal(); }}
                >
                    <div className="af-modal">
                        <div className="af-modal-header af-modal-header-edit">
                            <h6 className="af-modal-title">
                                <i className="bi bi-pencil-fill me-2"></i>Edit Transaksi
                            </h6>
                            <button className="af-modal-close af-modal-close-edit" onClick={handleCloseEditModal} title="Tutup">
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="af-modal-body">
                            <form onSubmit={handleEditSubmit}>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Keterangan</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editErrors.keterangan ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Beli Kopi"
                                        value={editInput.keterangan}
                                        onChange={(e) => {
                                            setEditInput({ ...editInput, keterangan: e.target.value });
                                            if (editErrors.keterangan) setEditErrors({ ...editErrors, keterangan: null });
                                        }}
                                    />
                                    {editErrors.keterangan && <div className="invalid-feedback d-block">{editErrors.keterangan}</div>}
                                </div>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Tujuan</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editErrors.tujuan ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Warteg, Tabungan"
                                        value={editInput.tujuan}
                                        onChange={(e) => {
                                            setEditInput({ ...editInput, tujuan: e.target.value });
                                            if (editErrors.tujuan) setEditErrors({ ...editErrors, tujuan: null });
                                        }}
                                    />
                                    {editErrors.tujuan && <div className="invalid-feedback d-block">{editErrors.tujuan}</div>}
                                </div>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Sumber / Wallet</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editErrors.sumber ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Dompet, ATM BCA"
                                        value={editInput.sumber}
                                        onChange={(e) => {
                                            setEditInput({ ...editInput, sumber: e.target.value });
                                            if (editErrors.sumber) setEditErrors({ ...editErrors, sumber: null });
                                        }}
                                    />
                                    {editErrors.sumber && <div className="invalid-feedback d-block">{editErrors.sumber}</div>}
                                </div>
                                <div className="mb-3 position-relative">
                                    <label className="form-label fw-bold">Nominal (Rp)</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editErrors.nominal ? 'is-invalid' : ''}`}
                                        placeholder="0"
                                        value={editInput.nominal}
                                        onChange={handleEditNominalChange}
                                    />
                                    {editErrors.nominal && <div className="invalid-feedback d-block">{editErrors.nominal}</div>}
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold">Tipe Transaksi</label>
                                    <select
                                        className="form-select"
                                        value={editInput.tipeTransaksi}
                                        onChange={(e) => setEditInput({ ...editInput, tipeTransaksi: e.target.value })}
                                    >
                                        <option value={TIPE_TRANSAKSI.PENGELUARAN}>Pengeluaran (Outcome)</option>
                                        <option value={TIPE_TRANSAKSI.PEMASUKAN}>Pemasukan (Income)</option>
                                    </select>
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-outline-secondary w-50 py-2" onClick={handleCloseEditModal}>
                                        Batal
                                    </button>
                                    <button type="submit" className="af-btn-edit w-50 py-2 fw-bold">
                                        <i className="bi bi-pencil-fill me-1"></i>Edit
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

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

export default AciFinance;
