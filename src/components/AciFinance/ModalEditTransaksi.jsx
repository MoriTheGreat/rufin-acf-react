// src/components/AciFinance/ModalEditTransaksi.jsx
import { useState, useEffect } from 'react';

const TIPE_TRANSAKSI = {
    PEMASUKAN: 'pemasukan',
    PENGELUARAN: 'pengeluaran'
};

function ModalEditTransaksi({ show, handleClose, targetData, transaksi, setTransaksi, wallets }) {
    const [editInput, setEditInput] = useState({
        keterangan: '',
        tujuan: '',
        sumber: '',
        nominal: '',
        tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN,
        komentar: ''
    });
    const [editErrors, setEditErrors] = useState({});

    // Kapanpun targetData berubah, set form
    useEffect(() => {
        if (targetData) {
            setEditInput({
                keterangan: targetData.keterangan,
                tujuan: targetData.tujuan,
                sumber: targetData.sumber,
                nominal: new Intl.NumberFormat('id-ID').format(targetData.nominal),
                tipeTransaksi: targetData.tipeTransaksi,
                komentar: targetData.komentar || ''
            });
            setEditErrors({});
        }
    }, [targetData]);

    if (!show || !targetData) return null;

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
        if (!editInput.tujuan) newErrors.tujuan = 'Tujuan wajib dipilih!';
        if (!editInput.sumber) newErrors.sumber = 'Sumber dana wajib dipilih!';
        if (!editInput.nominal) newErrors.nominal = 'Nominal tidak boleh 0!';
        if (Object.keys(newErrors).length > 0) { setEditErrors(newErrors); return; }

        const nominalBersih = parseInt(editInput.nominal.replace(/\./g, ''));
        
        const updatedTransaksi = transaksi.map(t =>
            t.id === targetData.id
                ? { 
                    ...t, 
                    keterangan: editInput.keterangan, 
                    tujuan: editInput.tujuan, 
                    sumber: editInput.sumber, 
                    nominal: nominalBersih, 
                    tipeTransaksi: editInput.tipeTransaksi,
                    komentar: editInput.komentar,
                    updatedAt: new Date().toISOString()
                  }
                : t
        );
        
        setTransaksi(updatedTransaksi);
        handleClose();
    };

    const onOverlayClick = (e) => {
        if (e.target === e.currentTarget) handleClose();
    };

    return (
        <div className="af-modal-overlay" onClick={onOverlayClick}>
            <div className="af-modal">
                <div className="af-modal-header af-modal-header-edit">
                    <h6 className="af-modal-title">
                        <i className="bi bi-pencil-fill me-2"></i>Edit Transaksi
                    </h6>
                    <button className="af-modal-close af-modal-close-edit" onClick={handleClose} title="Tutup">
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
                            <label className="form-label fw-bold">Sumber / Wallet</label>
                            <select
                                className={`form-select ${editErrors.sumber ? 'is-invalid' : ''}`}
                                value={editInput.sumber}
                                onChange={(e) => {
                                    setEditInput({ ...editInput, sumber: e.target.value });
                                    if (editErrors.sumber) setEditErrors({ ...editErrors, sumber: null });
                                }}
                            >
                                <option value="" disabled>Pilih Sumber Dana...</option>
                                {wallets.map(w => (
                                    <option key={w.id} value={w.nama}>{w.nama} ({w.jenis})</option>
                                ))}
                            </select>
                            {editErrors.sumber && <div className="invalid-feedback d-block">{editErrors.sumber}</div>}
                        </div>
                        <div className="mb-3 position-relative">
                            <label className="form-label fw-bold">Tujuan</label>
                            <select
                                className={`form-select ${editErrors.tujuan ? 'is-invalid' : ''}`}
                                value={editInput.tujuan}
                                onChange={(e) => {
                                    setEditInput({ ...editInput, tujuan: e.target.value });
                                    if (editErrors.tujuan) setEditErrors({ ...editErrors, tujuan: null });
                                }}
                            >
                                <option value="" disabled>Pilih Tujuan...</option>
                                {wallets.map(w => (
                                    <option key={w.id} value={w.nama}>{w.nama} ({w.jenis})</option>
                                ))}
                            </select>
                            {editErrors.tujuan && <div className="invalid-feedback d-block">{editErrors.tujuan}</div>}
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
                        <div className="mb-4">
                            <label className="form-label fw-bold">Komentar (Opsional)</label>
                            <textarea 
                                className="form-control" 
                                placeholder="Tambahkan komentar Anda di sini..."
                                rows="2"
                                maxLength="250"
                                value={editInput.komentar} 
                                onChange={(e) => setEditInput({...editInput, komentar: e.target.value})}
                            ></textarea>
                        </div>
                        <div className="d-flex gap-2">
                            <button type="button" className="btn btn-outline-secondary w-50 py-2" onClick={handleClose}>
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
    );
}

export default ModalEditTransaksi;
