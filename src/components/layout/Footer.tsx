import Link from "next/link";
import { Globe } from "lucide-react";
import ELOKLogo from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="bg-[#0B3B60] text-white">
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
        <div>
          <div className="flex items-center gap-2 mb-4"><ELOKLogo /><span className="text-xs text-slate-200">e-Learning: Open for Knowledge Sharing</span></div>
          <p className="text-sm text-slate-200 leading-relaxed">Universitas Gadjah Mada berkontribusi melalui eLOK.</p>
          <div className="flex gap-3 mt-4">
            <a href="#" aria-label="Facebook" className="text-slate-200 hover:text-white"><Globe className="h-5 w-5" /></a>
            <a href="#" aria-label="Twitter" className="text-slate-200 hover:text-white"><Globe className="h-5 w-5" /></a>
            <a href="#" aria-label="YouTube" className="text-slate-200 hover:text-white"><Globe className="h-5 w-5" /></a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Tentang eLOK</h3>
          <ul className="space-y-2 text-sm text-slate-200">
            {["Keunggulan","Pendaftaran","Credit Earning","FAQ"].map(x => <li key={x}><Link href="#" className="hover:text-white">{x}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Navigasi</h3>
          <ul className="space-y-2 text-sm text-slate-200">
            {["Kategori Kursus","Panduan Pengguna","SSO UGM"].map(x => <li key={x}><Link href="#" className="hover:text-white">{x}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Hubungi Kami</h3>
          <div className="text-sm text-slate-200 space-y-1">
            <p>Kantor Pusat UGM, Sayap Selatan, Lantai 3, Ruang S3-03, Bulaksumur 55281</p>
            <p>+62 274 649 2612</p>
            <p>elok@ugm.ac.id</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-sm text-slate-200 py-4">© 2026 Universitas Gadjah Mada</div>
    </footer>
  );
}
