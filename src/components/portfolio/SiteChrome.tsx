import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'

import { navItems } from '../../data/portfolio'
import { LogoMark } from './PortfolioPrimitives'

export function SiteHeader({ navVisible, onOpenMenu }: { navVisible: boolean; onOpenMenu: () => void }) {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: navVisible ? 0 : -120, opacity: 1 }}
      transition={{
        y: { duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.45, delay: 0.12, ease: 'easeOut' },
      }}
    >
      <div className="site-header__inner">
        <button type="button" className="header-menu" onClick={onOpenMenu} aria-label="Open menu">
          <Menu className="size-5" strokeWidth={1.5} />
          <span>Menu</span>
        </button>

        <a href="#top" className="site-logo" aria-label="Sebastian Wagnac home">
          <LogoMark />
        </a>

        <div className="header-tools" aria-label="Utility navigation">
          <button type="button" aria-label="Search"><Search className="size-[18px]" strokeWidth={1.5} /></button>
          <button type="button" aria-label="Notifications"><Bell className="size-[18px]" strokeWidth={1.5} /></button>
          <a href="#contact" aria-label="Contact"><UserRound className="size-[18px]" strokeWidth={1.5} /></a>
          <a href="#catalog" aria-label="Catalog"><ShoppingBag className="size-[18px]" strokeWidth={1.5} /></a>
        </div>
      </div>
    </motion.header>
  )
}

export function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="menu-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="menu-drawer__top">
            <p className="eyebrow">Navigate the studio</p>
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu">
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav className="menu-drawer__links">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
              >
                <span>{item.label}</span>
                <small>0{index + 1}</small>
              </motion.a>
            ))}
          </nav>
          <p className="menu-drawer__footer">Available for commissions + collaborations</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand"><LogoMark /></div>
      <p>Independent styling practice · available for commissions</p>
      <a href="#top">Back to top</a>
    </footer>
  )
}
