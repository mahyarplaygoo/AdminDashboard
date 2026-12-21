import { Settings, Download, Save } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
    title: string;
    description: string;
    systemConfiguration: string;
    exportText: string;
    saveText: string;
    savingText: string;
    saving: boolean;
    onExport: () => void;
    onSave: () => void;
}

export default function SettingsHeader({
    title,
    description,
    systemConfiguration,
    exportText,
    saveText,
    savingText,
    saving,
    onExport,
    onSave,
}: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center"
        >
            <div>
                <div className="mb-3 flex items-center gap-2 text-indigo-500">
                    <Settings size={18} />
                    <span className="text-xs font-bold tracking-widest">
                        {systemConfiguration}
                    </span>
                </div>

                <h1 className="text-2xl font-black theme-text lg:text-3xl">
                    {title}
                </h1>

                <p className="mt-2 text-sm theme-text-secondary">
                    {description}
                </p>
            </div>

            <div className="flex flex-wrap gap-3">
                <button
                    onClick={onExport}
                    className="flex items-center gap-2 rounded-xl border theme-border theme-card px-4 py-3 text-sm theme-text-secondary transition hover:opacity-80"
                >
                    <Download size={17} />
                    {exportText}
                </button>

                <button
                    onClick={onSave}
                    disabled={saving}
                    className="flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 disabled:opacity-60"
                >
                    {saving ? (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                        <Save size={17} />
                    )}

                    {saving ? savingText : saveText}
                </button>
            </div>
        </motion.div>
    );
}