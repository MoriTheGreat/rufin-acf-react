// src/pages/AciFinance.jsx
import { useState, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../components/AciFinance/acifinance.css';

const DrillDownDatePicker = ({ selected, onChange, placeholderText, selectsStart, selectsEnd, startDate, endDate, minDate }) => {
    const [view, setView] = useState('date');
    const datePickerRef = useRef(null);

    const handleDateChange = (date) => {
        if (!date) {
            onChange(null);
            setView('date');
            return;
        }

        if (view === 'year') {
            const newDate = selected ? new Date(selected) : new Date();
            newDate.setFullYear(date.getFullYear());
            onChange(newDate);
            setView('month');
        } else if (view === 'month') {
            const newDate = selected ? new Date(selected) : new Date();
            newDate.setFullYear(date.getFullYear());
            newDate.setMonth(date.getMonth());
            onChange(newDate);
            setView('date');
        } else {
            onChange(date);
        }
    };

    const renderCustomHeader = ({ date, changeYear, decreaseMonth, increaseMonth }) => {
        let title = '';
        let onTitleClick = null;
        let onDecrease = null;
        let onIncrease = null;

        if (view === 'date') {
            title = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            onTitleClick = () => setView('month');
            onDecrease = decreaseMonth;
            onIncrease = increaseMonth;
        } else if (view === 'month') {
            title = date.getFullYear().toString();
            onTitleClick = () => setView('year');
            onDecrease = () => changeYear(date.getFullYear() - 1);
            onIncrease = () => changeYear(date.getFullYear() + 1);
        } else if (view === 'year') {
            title = "Select Year";
            onTitleClick = null;
            onDecrease = () => changeYear(date.getFullYear() - 12);
            onIncrease = () => changeYear(date.getFullYear() + 12);
        }

        return (
            <div className="d-flex justify-content-between align-items-center px-2 py-1">
                <button type="button" onClick={onDecrease} className="btn btn-sm" style={{ background: 'transparent', outline: 'none', border: 'none' }}>
                    <i className="bi bi-chevron-left fw-bold text-muted"></i>
                </button>
                <div className="fw-bold" onClick={onTitleClick} style={{ cursor: onTitleClick ? 'pointer' : 'default', fontSize: '1.05rem', color: '#333' }}>
                    {title}
                </div>
                <button type="button" onClick={onIncrease} className="btn btn-sm" style={{ background: 'transparent', outline: 'none', border: 'none' }}>
                    <i className="bi bi-chevron-right fw-bold text-muted"></i>
                </button>
            </div>
        );
    };

    return (
        <DatePicker
            ref={datePickerRef}
            selected={selected}
            onChange={handleDateChange}
            showYearPicker={view === 'year'}
            showMonthYearPicker={view === 'month'}
            shouldCloseOnSelect={view === 'date'}
            selectsStart={selectsStart}
            selectsEnd={selectsEnd}
            startDate={startDate}
            endDate={endDate}
            minDate={minDate}
            placeholderText={placeholderText}
            className="form-control af-input-modern w-100"
            dateFormat="dd MMM yyyy"
            renderCustomHeader={renderCustomHeader}
            onInputClick={() => setView('date')}
            onClickOutside={() => setView('date')}
        >
            <div className="af-datepicker-footer">
                <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary fw-bold rounded-pill px-3"
                    onClick={() => {
                        onChange(null);
                        setView('date');
                        datePickerRef.current?.setOpen(false);
                    }}
                >
                    Clear
                </button>
                <button
                    type="button"
                    className="btn btn-sm af-btn-primary fw-bold rounded-pill px-3 py-1"
                    onClick={() => {
                        onChange(new Date());
                        setView('date');
                        datePickerRef.current?.setOpen(false);
                    }}
                >
                    Today
                </button>
            </div>
        </DatePicker>
    );
};

const TIPE_TRANSAKSI = {
    PEMASUKAN: 'pemasukan',
    PENGELUARAN: 'pengeluaran'
};

function AciFinance({ transaksi, setTransaksi, wallets }) {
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

    // --- STATE FILTER ---
    const defaultFilter = {
        startDate: null,
        endDate: null,
        keyword: '',
        sumber: '',
        tujuan: '',
        tipeTransaksi: ''
    };
    const [isFiltered, setIsFiltered] = useState(false);
    const [filterExpanded, setFilterExpanded] = useState(true);
    const [filterForm, setFilterForm] = useState(defaultFilter);
    const [appliedFilter, setAppliedFilter] = useState(defaultFilter);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilterForm(prev => ({ ...prev, [name]: value }));
    };

    const handleApplyFilter = (e) => {
        e.preventDefault();
        setAppliedFilter(filterForm);
        setIsFiltered(true);
        setFilterExpanded(false);
    };

    const handleResetFilter = () => {
        setIsFiltered(false);
        setFilterExpanded(true);
        setFilterForm(defaultFilter);
        setAppliedFilter(defaultFilter);
    };

    // --- FILTER & DATA AKTIF ---
    const activeTransaksi = isFiltered ? transaksi.filter(item => {
        if (appliedFilter.startDate) {
            const itemDate = new Date(item.createdAt);
            const start = new Date(appliedFilter.startDate);
            start.setHours(0, 0, 0, 0);
            if (itemDate < start) return false;
        }
        if (appliedFilter.endDate) {
            const itemDate = new Date(item.createdAt);
            const end = new Date(appliedFilter.endDate);
            end.setHours(23, 59, 59, 999);
            if (itemDate > end) return false;
        }
        if (appliedFilter.keyword) {
            const kw = appliedFilter.keyword.toLowerCase();
            const ket = (item.keterangan || '').toLowerCase();
            const kom = (item.komentar || '').toLowerCase();
            if (!ket.includes(kw) && !kom.includes(kw)) return false;
        }
        if (appliedFilter.sumber && item.sumber !== appliedFilter.sumber) return false;
        if (appliedFilter.tujuan && item.tujuan !== appliedFilter.tujuan) return false;
        if (appliedFilter.tipeTransaksi && item.tipeTransaksi !== appliedFilter.tipeTransaksi) return false;

        return true;
    }) : [];

    // --- HITUNG SALDO ---
    const totalPemasukan = activeTransaksi
        .filter(item => item.tipeTransaksi === TIPE_TRANSAKSI.PEMASUKAN)
        .reduce((acc, curr) => acc + curr.nominal, 0);

    const totalPengeluaran = activeTransaksi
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
                        <i className="bi bi-clock-history af-topbar-icon"></i>
                        Riwayat Semua Transaksi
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

                {/* FILTER FORM */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className={`af-filter-card card ${!filterExpanded ? 'collapsed' : ''}`}>
                            <div className="card-header bg-white d-flex justify-content-between align-items-center" style={{ cursor: 'pointer', borderBottom: filterExpanded ? '1px solid #e9ecef' : 'none' }} onClick={() => setFilterExpanded(!filterExpanded)}>
                                <h6 className="mb-0 fw-bold"><i className="bi bi-funnel-fill me-2 text-primary"></i>Filter Transaksi</h6>
                                <button type="button" className="btn btn-sm btn-link text-muted">
                                    <i className={`bi bi-chevron-${filterExpanded ? 'up' : 'down'}`}></i>
                                </button>
                            </div>

                            {filterExpanded && (
                                <div className="card-body">
                                    <form onSubmit={handleApplyFilter}>
                                        <div className="row g-4">
                                            <div className="col-md-4">
                                                <label className="form-label small fw-semibold text-muted mb-1">Rentang Tanggal</label>
                                                <div className="d-flex align-items-center gap-2">
                                                    <DrillDownDatePicker
                                                        selected={filterForm.startDate}
                                                        onChange={(date) => setFilterForm(prev => ({ ...prev, startDate: date }))}
                                                        selectsStart
                                                        startDate={filterForm.startDate}
                                                        endDate={filterForm.endDate}
                                                        placeholderText="Tanggal Mulai"
                                                    />
                                                    <span className="text-secondary fw-bold">-</span>
                                                    <DrillDownDatePicker
                                                        selected={filterForm.endDate}
                                                        onChange={(date) => setFilterForm(prev => ({ ...prev, endDate: date }))}
                                                        selectsEnd
                                                        startDate={filterForm.startDate}
                                                        endDate={filterForm.endDate}
                                                        minDate={filterForm.startDate}
                                                        placeholderText="Tanggal Akhir"
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label small fw-semibold text-muted mb-1">Kata Kunci</label>
                                                <input type="text" className="form-control af-input-modern" placeholder="Cari keterangan / komentar..." name="keyword" value={filterForm.keyword} onChange={handleFilterChange} />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label small fw-semibold text-muted mb-1">Tipe Transaksi</label>
                                                <select className="form-select af-input-modern" name="tipeTransaksi" value={filterForm.tipeTransaksi} onChange={handleFilterChange}>
                                                    <option value="">Semua Tipe</option>
                                                    <option value={TIPE_TRANSAKSI.PEMASUKAN}>Pemasukan</option>
                                                    <option value={TIPE_TRANSAKSI.PENGELUARAN}>Pengeluaran</option>
                                                </select>
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label small fw-semibold text-muted mb-1">Sumber</label>
                                                <select className="form-select af-input-modern" name="sumber" value={filterForm.sumber} onChange={handleFilterChange}>
                                                    <option value="">Semua Sumber</option>
                                                    {wallets && wallets.map(w => <option key={w.id} value={w.nama}>{w.nama}</option>)}
                                                </select>
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label small fw-semibold text-muted mb-1">Tujuan</label>
                                                <select className="form-select af-input-modern" name="tujuan" value={filterForm.tujuan} onChange={handleFilterChange}>
                                                    <option value="">Semua Tujuan</option>
                                                    {wallets && wallets.map(w => <option key={w.id} value={w.nama}>{w.nama}</option>)}
                                                </select>
                                            </div>
                                            <div className="col-md-4 d-flex align-items-end justify-content-end gap-2 mt-4">
                                                {isFiltered && (
                                                    <button type="button" className="btn af-btn-outline" onClick={handleResetFilter}>
                                                        <i className="bi bi-arrow-counterclockwise me-1"></i>Reset
                                                    </button>
                                                )}
                                                <button type="submit" className="btn af-btn-primary px-4 fw-semibold">
                                                    <i className="bi bi-search me-1"></i>Terapkan Filter
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* TABEL RIWAYAT (HANYA DITAMPILKAN JIKA DIFILTER) */}
                {isFiltered && (
                    <div className="row">
                        <div className="col-12">
                            <div className="af-table-card card">
                                <div className="af-table-header">
                                    <span><i className="bi bi-clock-history me-2 text-muted"></i>Daftar Transaksi</span>
                                    <span className="badge bg-secondary">{activeTransaksi.length} Transaksi</span>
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
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[...activeTransaksi].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((item, index) => (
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
                                                    </tr>
                                                ))}
                                                {activeTransaksi.length === 0 && (
                                                    <tr>
                                                        <td colSpan="10" className="text-center py-5 text-muted">
                                                            <i className="bi bi-search fs-1 d-block mb-2"></i>
                                                            <h6>Data tidak ditemukan</h6>
                                                            <p className="small mb-0">Atur ulang filter atau ubah kata kunci Anda.</p>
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
                )}

            </div>

            {/* FAB dan MODALS dihapus karena mode read-only */}

        </div>
    );
}

export default AciFinance;
