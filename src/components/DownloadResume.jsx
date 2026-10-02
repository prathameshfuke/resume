import { FileDown } from 'lucide-react'
import { resumeData } from '../data/resumeData'

export default function DownloadResume() {
    return (
        <a
            href={resumeData.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 right-4 z-[100] px-3 py-2 md:px-4 md:py-2 bg-black/80 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest group"
        >
            <FileDown size={14} className="group-hover:-translate-y-0.5 transition-transform duration-200 ease-out" />
            <span>CV</span>
        </a>
    )
}
