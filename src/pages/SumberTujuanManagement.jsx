// src/pages/SumberTujuanManagement.jsx
import { useState } from 'react';
import '../components/AciFinance/acifinance.css';

function SumberTujuanManagement({ wallets, setWallets }) {
    const [showModal, setShowModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState(null);
    const [input, setInput] = useState({
        nama: '',
        jenis: 'Rekening',
        keterangan: '',
        komentar: '',
        nomorRekening: '',
        isOwned: true
    });
    const [errors, setErrors] = useState({});

    // ---- STATE MODAL HAPUS ----
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const formatDate = (isoString) => {
        if (!isoString) return '-';
        const date = new Date(isoString);
        return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    const handleOpenAdd = () => {
        setIsEdit(false);
        setEditId(null);
        setInput({ nama: '', jenis: 'Rekening', keterangan: '', komentar: '', nomorRekening: '', isOwned: true });
        setErrors({});
        setShowModal(true);
    };

    const handleOpenEdit = (wallet) => {
        setIsEdit(true);
        setEditId(wallet.id);
        setInput({
            nama: wallet.nama,
            jenis: wallet.jenis,
            keterangan: wallet.keterangan || '',
            komentar: wallet.komentar || '',
            nomorRekening: wallet.nomorRekening || '',
            isOwned: wallet.isOwned !== undefined ? wallet.isOwned : true
        });
        setErrors({});
        setShowModal(true);
    };

    const handleOpenDelete = (wallet) => {
        setDeleteTarget(wallet);
        setShowDeleteModal(true);
    };

    const handleConfirmDelete = () => {
        setWallets(wallets.filter(w => w.id !== deleteTarget.id));
        setShowDeleteModal(false);
        setDeleteTarget(null);
    };

    const handleCloseDeleteModal = () => {
        setShowDeleteModal(false);
        setDeleteTarget(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!input.nama.trim()) newErrors.nama = 'Nama wallet wajib diisi!';
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (isEdit) {
            setWallets(wallets.map(w => w.id === editId ? { ...w, ...input, updatedAt: new Date().toISOString() } : w));
        } else {
            setWallets([...wallets, { id: Date.now(), ...input, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }]);
        }
        setShowModal(false);
    };

    return (
        <div className="af-page">
            {/* Top Bar */}
            <div className="af-topbar">
                <div>
                    <h5 className="af-topbar-title">
                        <i className="bi bi-wallet-fill af-topbar-icon"></i>
                        Manajemen Sumber & Tujuan
                    </h5>
                    <small className="af-topbar-subtitle">Kelola daftar rekening, dompet, dan sumber dana lainnya</small>
                </div>
                <div className="af-topbar-date">
                    <i className="bi bi-calendar3 me-1"></i>
                    {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            <div className="container-fluid px-4 mt-4 pb-5">
                <div className="row">
                    <div className="col-12">
                        <div className="af-table-card card">
                            <div className="af-table-header">
                                <span><i className="bi bi-list-ul me-2 text-muted"></i>Daftar Wallet Terdaftar</span>
                                <span className="badge bg-secondary">{wallets.length} Wallet</span>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    <table className="table table-hover table-striped mb-0 align-middle">
                                        <thead className="table-light">
                                            <tr>
                                                <th className="px-4 py-3" style={{ width: '5%' }}>No</th>
                                                <th className="py-3">Nama Wallet / Rekening</th>
                                                <th className="py-3">No. Rekening</th>
                                                <th className="py-3">Keterangan</th>
                                                <th className="py-3">Jenis</th>
                                                <th className="py-3">Tanggal Dibuat</th>
                                                <th className="py-3">Tanggal Diupdate</th>
                                                <th className="py-3">Komentar</th>
                                                <th className="py-3 text-center" style={{ width: '110px' }}>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {wallets.map((item, index) => (
                                                <tr key={item.id} className="af-table-row">
                                                    <td className="px-4">{index + 1}</td>
                                                    <td className="fw-bold">{item.nama}</td>
                                                    <td className="text-muted">{item.nomorRekening || '-'}</td>

                                                    <td className="text-muted">{item.keterangan || '-'}</td>
                                                    <td>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <span className={`badge ${item.jenis === 'Rekening' ? 'bg-info' : item.jenis === 'Dompet' ? 'bg-success' : 'bg-secondary'}`}>
                                                                {item.jenis}
                                                            </span>
                                                            {item.isOwned && (
                                                                <span className="badge bg-primary">Punya Sendiri</span>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="text-muted small">{formatDate(item.createdAt)}</td>
                                                    <td className="text-muted small">{formatDate(item.updatedAt)}</td>
                                                    <td className="text-muted af-cell-wrap">{item.komentar || '-'}</td>
                                                    <td className="text-center">
                                                        <div className="af-action-group">
                                                            <button className="af-action-btn af-action-edit" title="Ubah" onClick={() => handleOpenEdit(item)}>
                                                                <i className="bi bi-pencil"></i>
                                                            </button>
                                                            <button className="af-action-btn af-action-delete" title="Hapus" onClick={() => handleOpenDelete(item)}>
                                                                <i className="bi bi-trash"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            {wallets.length === 0 && (
                                                <tr>
                                                    <td colSpan="9" className="text-center py-5 text-muted">
                                                        <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                                                        <h6>Belum ada data wallet</h6>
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
                onClick={handleOpenAdd}
                title="Tambah Wallet"
            >
                <span className="af-fab-icon">＋</span>
                <span className="af-fab-text">Tambahkan Wallet</span>
            </button>

            {/* Modal Tambah/Edit */}
            {showModal && (
                <div className="af-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}>
                    <div className="af-modal">
                        <div className={`af-modal-header ${isEdit ? 'af-modal-header-edit' : ''}`}>
                            <h6 className="af-modal-title">
                                <i className={`bi ${isEdit ? 'bi-pencil-fill' : 'bi-plus-circle'} me-2`}></i>
                                {isEdit ? 'Edit Wallet' : 'Tambah Wallet'}
                            </h6>
                            <button className={`af-modal-close ${isEdit ? 'af-modal-close-edit' : ''}`} onClick={() => setShowModal(false)}>
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="af-modal-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama Wallet / Tujuan</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.nama ? 'is-invalid' : ''}`}
                                        placeholder="Contoh: Dompet Utama, Rekening BCA"
                                        value={input.nama}
                                        onChange={(e) => setInput({ ...input, nama: e.target.value })}
                                    />
                                    {errors.nama && <div className="invalid-feedback d-block">{errors.nama}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nomor Rekening / Wallet (Opsional)</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Contoh: 1234567890"
                                        value={input.nomorRekening}
                                        onChange={(e) => setInput({ ...input, nomorRekening: e.target.value })}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Jenis</label>
                                    <select
                                        className="form-select"
                                        value={input.jenis}
                                        onChange={(e) => setInput({ ...input, jenis: e.target.value })}
                                    >
                                        <option value="Rekening">Rekening Bank</option>
                                        <option value="Dompet">Dompet Digital</option>
                                        <option value="Cash">Cash</option>
                                        <option value="Lainnya">Lainnya (Pengeluaran Makan dll)</option>
                                    </select>
                                </div>
                                <div className="mb-3 form-check">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="isOwnedCheck"
                                        checked={input.isOwned}
                                        onChange={(e) => setInput({ ...input, isOwned: e.target.checked })}
                                    />
                                    <label className="form-check-label fw-bold" htmlFor="isOwnedCheck">
                                        Punya Sendiri?
                                    </label>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Keterangan (Opsional)</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Catatan keterangan"
                                        value={input.keterangan}
                                        onChange={(e) => setInput({ ...input, keterangan: e.target.value })}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold">Komentar (Opsional)</label>
                                    <textarea
                                        className="form-control"
                                        placeholder="Tambahkan komentar Anda di sini..."
                                        rows="2"
                                        maxLength="250"
                                        value={input.komentar}
                                        onChange={(e) => setInput({ ...input, komentar: e.target.value })}
                                    ></textarea>
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-outline-secondary w-50 py-2" onClick={() => setShowModal(false)}>Batal</button>
                                    <button type="submit" className={`${isEdit ? 'af-btn-edit' : 'btn btn-success'} w-50 py-2 fw-bold`}>
                                        <i className={`bi ${isEdit ? 'bi-pencil-fill' : 'bi-check-circle'} me-1`}></i> {isEdit ? 'Edit' : 'Simpan'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* ========== MODAL HAPUS WALLET ========== */}
            {showDeleteModal && (
                <div
                    className="af-modal-overlay"
                    onClick={(e) => { if (e.target === e.currentTarget) handleCloseDeleteModal(); }}
                >
                    <div className="af-modal af-modal-delete">
                        <div className="af-modal-header af-modal-header-delete">
                            <h6 className="af-modal-title">
                                <i className="bi bi-trash-fill me-2"></i>Hapus Wallet
                            </h6>
                            <button className="af-modal-close" onClick={handleCloseDeleteModal} title="Tutup">
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <div className="af-modal-body af-modal-body-delete">
                            <p className="af-delete-text">
                                Apakah Anda yakin ingin menghapus wallet ini?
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

export default SumberTujuanManagement;
