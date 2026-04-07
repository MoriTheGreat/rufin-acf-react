// src/components/AciFinance/SidebarFinance.jsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './acifinance.css';

function SidebarFinance() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const menuItems = [
        { path: '/', icon: 'bi-clock-history', label: 'Semua Transaksi' },
        { path: '/current-month', icon: 'bi-calendar2-check-fill', label: 'Bulan Berjalan' },
        { path: '/wallet-management', icon: 'bi-wallet-fill', label: 'Wallet' },
        { path: '/preferences', icon: 'bi-gear-fill', label: 'Preferensi' },
    ];

    return (
        <div
            className="af-sidebar"
            style={{ width: collapsed ? 'var(--af-sidebar-collapsed-width)' : 'var(--af-sidebar-width)' }}
        >
            {/* Logo / Brand */}
            <div className="af-sidebar-brand">
                <div className="d-flex align-items-center gap-2">
                    <div className="af-sidebar-logo-icon">
                        <i className="bi bi-wallet2"></i>
                    </div>
                    {!collapsed && (
                        <span className="af-sidebar-brand-name">AciFinance</span>
                    )}
                </div>

                {/* Toggle Button */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="af-sidebar-toggle"
                    title={collapsed ? 'Perlebar sidebar' : 'Perkecil sidebar'}
                    style={{ marginLeft: collapsed ? 'auto' : '0' }}
                >
                    <i className={`bi ${collapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`}></i>
                </button>
            </div>

            {/* Nav Menu */}
            <nav className="af-nav">
                <ul className="af-menu-list">
                    {menuItems.map((item) => {
                        // Mencegah masalah kalau path '/acifinance' juga harus di-highlight sebagai root dashboard (saat diakses melalui microservice wrapper)
                        const isActive = location.pathname === item.path || (location.pathname === '/acifinance' && item.path === '/');
                        return (
                            <li key={item.path} className="af-menu-item">
                                <Link
                                    to={item.path}
                                    className={`af-menu-link ${isActive ? 'active' : ''}`}
                                    title={collapsed ? item.label : ''}
                                >
                                    <i className={`bi ${item.icon} af-menu-icon`}></i>
                                    {!collapsed && (
                                        <span className="af-menu-label">{item.label}</span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Kembali ke Beranda */}
                <ul className="af-menu-list" style={{ marginTop: '8px' }}>
                    <li className="af-menu-item">
                        <a
                            href="http://localhost:3000/"
                            className="af-menu-link af-menu-back"
                            title={collapsed ? 'Kembali ke Beranda' : ''}
                        >
                            <i className="bi bi-house-door-fill af-menu-icon"></i>
                            {!collapsed && (
                                <span className="af-menu-label">Kembali ke Beranda</span>
                            )}
                        </a>
                    </li>
                </ul>
            </nav>

            {/* Footer kecil di sidebar */}
            {!collapsed && (
                <div className="af-sidebar-footer">
                    © 2026 Rufin · AciFinance
                </div>
            )}
        </div>
    );
}

export default SidebarFinance;
