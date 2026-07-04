import { motion } from "framer-motion";

const ChartCard = ({ title, subtitle, icon: Icon, children, footer }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45 }}
    className="glass rounded-card border p-5 shadow-soft"
  >
    <div className="mb-4 flex items-center gap-2.5">
      {Icon && (
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
          <Icon className="h-4 w-4" />
        </div>
      )}
      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>
    </div>
    <div className="h-64">{children}</div>
    {footer && <div className="mt-3">{footer}</div>}
  </motion.div>
);

export default ChartCard;
