import { useState } from 'react';

function Preferensi({ preferences, setPreferences }) {
    const [tanggal, setTanggal] = useState(preferences.tanggalGajian);
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setPreferences({
            ...preferences,
            tanggalGajian: Number(tanggal)
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="af-page">
            <div className="af-topbar">
                <div>
                    <h5 className="af-topbar-title">
                        <i className="bi bi-gear-fill af-topbar-icon"></i>
                        Preferensi
                    </h5>
                    <small className="af-topbar-subtitle">Atur preferensi aplikasi Anda</small>
                </div>
            </div>

            <div className="container-fluid px-4 mt-4 pb-5">
                <div className="row">
                    <div className="col-md-6">
                        <div className="card af-table-card">
                            <div className="card-body">
                                <h6 className="card-title mb-4"><i className="bi bi-calendar2-check-fill me-2"></i>Pengaturan Bulan Berjalan</h6>
                                <form onSubmit={handleSave}>
                                    <div className="mb-3">
                                        <label htmlFor="tanggalGajian" className="form-label fw-bold">Tanggal Gajian (Tanggal Awal Bulanan)</label>
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            id="tanggalGajian" 
                                            value={tanggal}
                                            onChange={(e) => setTanggal(e.target.value)}
                                            min="1"
                                            max="31"
                                            required
                                        />
                                        <div className="form-text">
                                            Masukkan angka tanggal gajian (misalnya 25). Ini digunakan untuk memfilter daftar transaksi bulan berjalan dari tanggal {tanggal} ke tanggal {tanggal-1} di bulan berikutnya.
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary fw-bold px-4 py-2" style={{ borderRadius: '8px' }}>Simpan Preferensi</button>
                                    {saved && <span className="ms-3 text-success fw-bold"><i className="bi bi-check-circle-fill me-1"></i>Tersimpan!</span>}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Preferensi;
