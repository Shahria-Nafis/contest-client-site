import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';
import { 
  FaHome, 
  FaTrophy, 
  FaUser, 
  FaPlus, 
  FaList, 
  FaTasks, 
  FaUsers, 
  FaClipboardList,
  FaChevronDown,
  FaChevronRight,
  FaBars,
  FaTimes,
  FaChartLine
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout = () => {
  const { userRole } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({
    user: true,
    creator: true,
    admin: true
  });

  const toggleMenu = (menu) => {
    setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  const MenuItem = ({ to, icon: Icon, label, onClick }) => (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
          isActive
            ? 'bg-accent text-white font-semibold shadow-md'
            : 'hover:bg-base-300'
        }`
      }
    >
      <Icon className={`text-lg ${isCollapsed ? 'mx-auto' : ''}`} />
      {!isCollapsed && <span className="text-sm">{label}</span>}
    </NavLink>
  );

  const MenuSection = ({ title, isOpen, onToggle, children, icon: Icon }) => (
    <div className="mb-2">
      {!isCollapsed && (
        <button
          onClick={onToggle}
          className="flex items-center justify-between w-full px-4 py-2 opacity-60 hover:text-accent transition-colors text-xs uppercase tracking-wider font-semibold"
        >
          <span className="flex items-center gap-2">
            {Icon && <Icon className="text-sm" />}
            {title}
          </span>
          {isOpen ? <FaChevronDown className="text-xs" /> : <FaChevronRight className="text-xs" />}
        </button>
      )}
      <AnimatePresence>
        {(isOpen || isCollapsed) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-1 overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-base-300">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#7d39e8] flex items-center justify-center">
              <span className="text-white font-black text-lg">C</span>
            </div>
            <span className="font-bold text-lg">Contest Hub</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg bg-base-300 hover:bg-base-content/10 transition-colors"
        >
          {isCollapsed ? <FaChevronRight /> : <FaBars />}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
        {/* Home Link */}
        <MenuItem to="/" icon={FaHome} label="Back to Home" />
        <MenuItem to="/dashboard" icon={FaChartLine} label="Overview" />

        <div className="border-t border-base-300 pt-4"></div>

        {/* User Section */}
        {userRole === 'user' && (
          <MenuSection
            title="My Dashboard"
            isOpen={openMenus.user}
            onToggle={() => toggleMenu('user')}
            icon={FaUser}
          >
            <MenuItem to="/dashboard/user/participated" icon={FaList} label="Participated" />
            <MenuItem to="/dashboard/user/winning" icon={FaTrophy} label="Wins" />
            <MenuItem to="/dashboard/user/profile" icon={FaUser} label="Profile" />
          </MenuSection>
        )}

        {/* Creator Section */}
        {userRole === 'creator' && (
          <MenuSection
            title="Creator Tools"
            isOpen={openMenus.creator}
            onToggle={() => toggleMenu('creator')}
            icon={FaPlus}
          >
            <MenuItem to="/dashboard/creator/add-contest" icon={FaPlus} label="Add Contest" />
            <MenuItem to="/dashboard/creator/my-contests" icon={FaList} label="My Contests" />
            <MenuItem to="/dashboard/creator/submissions" icon={FaTasks} label="Submissions" />
          </MenuSection>
        )}

        {/* Admin Section */}
        {userRole === 'admin' && (
          <MenuSection
            title="Admin Panel"
            isOpen={openMenus.admin}
            onToggle={() => toggleMenu('admin')}
            icon={FaClipboardList}
          >
            <MenuItem to="/dashboard/admin/users" icon={FaUsers} label="Manage Users" />
            <MenuItem to="/dashboard/admin/contests" icon={FaClipboardList} label="Manage Contests" />
          </MenuSection>
        )}
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-base-300">
          <div className="text-xs opacity-60 text-center">
            © 2024 Contest Hub
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-base-100">
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? '80px' : '280px' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col bg-base-200 border-r border-base-300 shadow-lg"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-base-200 shadow-2xl z-50 lg:hidden flex flex-col"
            >
              <div className="flex justify-end p-4">
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="w-8 h-8 rounded-lg bg-base-300 hover:bg-base-content/10 flex items-center justify-center transition-colors"
                >
                  <FaTimes />
                </button>
              </div>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-base-200 border-b border-base-300">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="w-10 h-10 rounded-xl bg-base-300 hover:bg-base-content/10 flex items-center justify-center transition-colors"
          >
            <FaBars />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#7d39e8] flex items-center justify-center">
              <span className="text-white font-black">C</span>
            </div>
            <span className="font-bold">Contest Hub</span>
          </div>
          <div className="w-10"></div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-base-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
