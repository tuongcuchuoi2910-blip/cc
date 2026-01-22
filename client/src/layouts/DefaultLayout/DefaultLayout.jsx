import { Users, UserPlus, MessageCircle, Search, LogOut, Sun, Moon } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import styles from "./DefaultLayout.module.css";
import config from "../../config";
import { logout } from "../../services/userServices";
import useToastActions from "../../hooks/useToastActions";
import { useState } from "react";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import constants from "../../constants";
import { useTheme } from "../../hooks/useTheme";

function DefaultLayout({ children }) {
    const navigate = useNavigate();
    const toast = useToastActions();
    const { isDark, toggleTheme } = useTheme();

    const [showLogoutDialog, setShowLogoutDialog] = useState(false);

    const handleLogout = async () => {
        try {
            const response = await logout();
            toast.success(
                response.message || "Đăng xuất thành công",
                "Thông báo",
                {
                    duration: 6000,
                }
            );
            navigate(config.routes.login);
        } catch (err) {
            toast.error(
                err.message || "Đăng xuất không thành công",
                "Lỗi hệ thống",
                {
                    duration: 6000,
                }
            );
        }
    };

    return (
        <div className={styles.container}>
            <nav className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h2 className={styles.title}>{constants.APP_NAME}</h2>
                    <div className={styles.themeToggle}>
                        <Sun className={styles.themeIcon} size={18} />
                        <button
                            className={`${styles.toggleSwitch} ${isDark ? styles.dark : ""}`}
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            title={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
                        >
                            <span className={styles.toggleThumb}></span>
                        </button>
                        <Moon className={styles.themeIcon} size={18} />
                    </div>
                </div>

                <ul className={styles.navList}>
                    <li className={styles.navItem}>
                        <NavLink
                            to={config.routes.chat}
                            className={({ isActive }) =>
                                isActive
                                    ? `${styles.navLink} ${styles.active}`
                                    : styles.navLink
                            }
                        >
                            <MessageCircle className={styles.icon} />
                            <span>Nhắn tin</span>
                        </NavLink>
                    </li>
                    <li className={styles.navItem}>
                        <NavLink
                            to={config.routes.search}
                            className={({ isActive }) =>
                                isActive
                                    ? `${styles.navLink} ${styles.active}`
                                    : styles.navLink
                            }
                        >
                            <Search className={styles.icon} />
                            <span>Tìm kiếm</span>
                        </NavLink>
                    </li>
                    <li className={styles.navItem}>
                        <NavLink
                            to={config.routes.friendRequest}
                            className={({ isActive }) =>
                                isActive
                                    ? `${styles.navLink} ${styles.active}`
                                    : styles.navLink
                            }
                        >
                            <UserPlus className={styles.icon} />
                            <span>Lời mời kết bạn</span>
                        </NavLink>
                    </li>
                    <li className={styles.navItem}>
                        <NavLink
                            to={config.routes.friends}
                            className={({ isActive }) =>
                                isActive
                                    ? `${styles.navLink} ${styles.active}`
                                    : styles.navLink
                            }
                        >
                            <Users className={styles.icon} />
                            <span>Danh sách bạn bè</span>
                        </NavLink>
                    </li>
                    <li className={styles.navItem}>
                        <NavLink
                            onClick={() => {
                                setShowLogoutDialog(true);
                            }}
                            className={styles.navLink}
                        >
                            <LogOut className={styles.icon} />
                            <span>Đăng xuất</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <main className={styles.mainContent}>{children}</main>

            <ConfirmDialog
                isOpen={showLogoutDialog}
                title="Xác nhận đăng xuất"
                message="Bạn có chắc chắn muốn đăng xuất khỏi tài khoản không?"
                confirmText="Đăng xuất"
                cancelText="Hủy"
                variant="info"
                onConfirm={handleLogout}
                onCancel={() => setShowLogoutDialog(false)}
            />
        </div>
    );
}

export default DefaultLayout;
