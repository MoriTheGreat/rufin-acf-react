// src/components/AciFinance/ModalTambahTransaksi.jsx
import { useState } from 'react';

const TIPE_TRANSAKSI = {
    PEMASUKAN: 'pemasukan',
    PENGELUARAN: 'pengeluaran'
};

function ModalTambahTransaksi({ show, handleClose, transaksi, setTransaksi, wallets }) {
    const [input, setInput] = useState({
        keterangan: '',
        tujuan: '',
        sumber: '',
        nominal: '',
        tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN,
        komentar: ''
    });
    const [errors, setErrors] = useState({});

    if (!show) return null;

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

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!input.keterangan.trim()) newErrors.keterangan = 'Keterangan wajib diisi!';
        if (!input.tujuan) newErrors.tujuan = 'Tujuan wajib dipilih!';
        if (!input.sumber) newErrors.sumber = 'Sumber dana wajib dipilih!';
        if (!input.nominal) newErrors.nominal = 'Nominal tidak boleh 0!';
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

        const nominalBersih = parseInt(input.nominal.replace(/\./g, ''));
        const dataBaru = {
            id: Date.now(),
            keterangan: input.keterangan,
            tujuan: input.tujuan,
            sumber: input.sumber,
            nominal: nominalBersih,
            tipeTransaksi: input.tipeTransaksi,
            komentar: input.komentar,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        setTransaksi([...transaksi, dataBaru]);
        
        // Reset and close
        setInput({ keterangan: '', tujuan: '', sumber: '', nominal: '', tipeTransaksi: TIPE_TRANSAKSI.PENGELUARAN, komentar: '' });
        setErrors({});
        handleClose();
    };

    const onOverlayClick = (e) => {
        if (e.target === e.currentTarget) handleClose();
    };

    return (
        <div className="af-modal-overlay" onClick={onOverlayClick}>
            <div className="af-modal">
                <div className="af-modal-header">
                    <h6 className="af-modal-title">
                        <i className="bi bi-plus-circle me-2"></i>Tambah Transaksi
                    </h6>
                    <button className="af-modal-close" onClick={handleClose} title="Tutup">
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
                                onChange={(e) => { setInput({ ...input, keterangan: e.target.value }); if (errors.keterangan) setErrors({ ...errors, keterangan: null }); }}
                            />
                            {errors.keterangan && <div className="invalid-feedback d-block">{errors.keterangan}</div>}
                        </div>
                        <div className="mb-3 position-relative">
                            <label className="form-label fw-bold">Sumber / Wallet</label>
                            <select
                                className={`form-select ${errors.sumber ? 'is-invalid' : ''}`}
                                value={input.sumber}
                                onChange={(e) => { setInput({ ...input, sumber: e.target.value }); if (errors.sumber) setErrors({ ...errors, sumber: null }); }}
                            >
                                <option value="" disabled>Pilih Sumber Dana...</option>
                                {wallets.map(w => (
                                    <option key={w.id} value={w.nama}>{w.nama} ({w.jenis})</option>
                                ))}
                            </select>
                            {errors.sumber && <div className="invalid-feedback d-block">{errors.sumber}</div>}
                        </div>
                        <div className="mb-3 position-relative">
                            <label className="form-label fw-bold">Tujuan</label>
                            <select
                                className={`form-select ${errors.tujuan ? 'is-invalid' : ''}`}
                                value={input.tujuan}
                                onChange={(e) => { setInput({ ...input, tujuan: e.target.value }); if (errors.tujuan) setErrors({ ...errors, tujuan: null }); }}
                            >
                                <option value="" disabled>Pilih Tujuan...</option>
                                {wallets.map(w => (
                                    <option key={w.id} value={w.nama}>{w.nama} ({w.jenis})</option>
                                ))}
                            </select>
                            {errors.tujuan && <div className="invalid-feedback d-block">{errors.tujuan}</div>}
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
                            <select className="form-select" value={input.tipeTransaksi} onChange={(e) => setInput({ ...input, tipeTransaksi: e.target.value })}>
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
                                value={input.komentar} 
                                onChange={(e) => setInput({...input, komentar: e.target.value})}
                            ></textarea>
                        </div>
                        <div className="d-flex gap-2">
                            <button type="button" className="btn btn-outline-secondary w-50 py-2" onClick={handleClose}>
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
    );
}

export default ModalTambahTransaksi;
