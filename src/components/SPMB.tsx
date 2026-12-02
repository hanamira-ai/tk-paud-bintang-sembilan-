import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, CheckCircle2, Download, AlertCircle, PhoneCall, HelpCircle, FileText, Send } from 'lucide-react';
import { SPMB_STEPS, SCHOOL_NAME } from '../data';

const SHOW_TUITION_FEE = false; // ubah ke true untuk menampilkan rincian biaya

export default function SPMB() {
  const [formData, setFormData] = useState({
    childName: '',
    childDob: '',
    parentName: '',
    phone: '',
    selectedClass: 'TKA',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [regNumber, setRegNumber] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.childName.trim()) errors.childName = 'Nama calon siswa wajib diisi';
    if (!formData.childDob) errors.childDob = 'Tanggal lahir wajib dipilih';
    if (!formData.parentName.trim()) errors.parentName = 'Nama orang tua/wali wajib diisi';
    if (!formData.phone.trim()) {
      errors.phone = 'Nomor WhatsApp aktif wajib diisi';
    } else if (!/^[0-9+ ]{8,15}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      errors.phone = 'Format nomor WhatsApp tidak valid';
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Simulate database write & success state
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setRegNumber(`REG/BS/2026/${randomNum}`);
    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setFormData({
      childName: '',
      childDob: '',
      parentName: '',
      phone: '',
      selectedClass: 'TKA',
      notes: ''
    });
    setIsSubmitted(false);
    setRegNumber('');
  };

  return (
    <section id="spmb" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="spmb-header">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full">
            Penerimaan Murid Baru
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Sistem Penerimaan Murid Baru (SPMB)
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Proses pendaftaran yang mudah, transparan, dan teratur. Temukan panduan tata cara pendaftaran, formulir online, serta rincian biaya resmi di bawah ini.
          </p>
        </div>

        {/* Steps to Enroll - Horizontal Timeline */}
        <div className="relative mb-20" id="spmb-timeline-container">
          {/* Connector Line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-primary-soft -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SPMB_STEPS.map((stepItem, idx) => (
              <motion.div
                key={stepItem.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-neutral-light border border-gray-100 p-6 rounded-3xl relative flex flex-col items-center text-center card-shadow group hover:bg-primary-soft/10 transition-all duration-300"
                id={`spmb-step-card-${stepItem.step}`}
              >
                {/* Number bullet with active color & glow */}
                <div className="w-12 h-12 rounded-full bg-primary text-white font-black text-base flex items-center justify-center shadow-md border-4 border-white group-hover:scale-110 transition-transform mb-4">
                  0{stepItem.step}
                </div>
                
                <h3 className="text-base font-bold text-primary-dark tracking-tight mb-2">
                  {stepItem.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {stepItem.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Jadwal Penting & Syarat Pendaftaran */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20" id="spmb-info-grid">
          {/* Column 1: Syarat Pendaftaran */}
          <div className="bg-neutral-light border border-gray-100 rounded-3xl p-6 sm:p-8 card-shadow space-y-6">
            <div className="flex items-center space-x-3">
              <span className="w-10 h-10 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-primary-dark">Syarat Pendaftaran</h3>
                <p className="text-xs text-gray-500">Berkas dokumen yang perlu disiapkan</p>
              </div>
            </div>
            
            <ul className="space-y-3 text-xs text-gray-600">
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Fotokopi Akta Kelahiran Anak (2 lembar)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Fotokopi Kartu Keluarga (KK) (2 lembar)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Fotokopi KTP kedua Orang Tua / Wali (1 lembar)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Pas Foto berwarna calon siswa ukuran 3x4 (3 lembar)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Mengisi formulir pendaftaran secara online atau datang langsung</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Jadwal Penting */}
          <div className="bg-neutral-light border border-gray-100 rounded-3xl p-6 sm:p-8 card-shadow space-y-6">
            <div className="flex items-center space-x-3">
              <span className="w-10 h-10 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-primary-dark">Jadwal Penting</h3>
                <p className="text-xs text-gray-500">Agenda pendaftaran dan awal sekolah</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3 border-l-2 border-primary/30 pl-4 py-0.5">
                <div className="text-xs">
                  <p className="font-extrabold text-primary-dark">Gelombang I (Reguler)</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">1 Maret - 30 April 2026</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 border-l-2 border-primary/30 pl-4 py-0.5">
                <div className="text-xs">
                  <p className="font-extrabold text-primary-dark">Gelombang II (Bila Kuota Tersedia)</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">1 Mei - 30 Juni 2026</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 border-l-2 border-primary/30 pl-4 py-0.5">
                <div className="text-xs">
                  <p className="font-extrabold text-primary-dark">Wawancara & Observasi Anak</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">Setiap hari Sabtu (Pukul 08.00 - 11.00 WIB)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 border-l-2 border-primary/30 pl-4 py-0.5">
                <div className="text-xs">
                  <p className="font-extrabold text-primary-dark">Masa Pengenalan Lingkungan Sekolah (MPLS)</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">13 Juli 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="spmb-main-split">
          
          {/* Left Side: Form Online */}
          <div className="lg:col-span-7 bg-neutral-light border border-gray-100 rounded-3xl p-6 sm:p-8 card-shadow relative" id="spmb-form-side">
            <div className="mb-6 space-y-1">
              <h3 className="text-xl font-extrabold text-primary-dark">Formulir Pendaftaran Online</h3>
              <p className="text-xs text-gray-500">
                Silakan lengkapi formulir pendaftaran awal di bawah ini dengan data yang valid.
              </p>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-6 rounded-2xl border border-primary-soft shadow-md text-center space-y-6"
                id="spmb-success-message"
              >
                <div className="w-14 h-14 bg-primary-soft rounded-full flex items-center justify-center mx-auto text-primary">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-black tracking-widest text-primary bg-primary-soft px-2.5 py-1 rounded-md">
                    Pendaftaran Awal Berhasil
                  </span>
                  <h4 className="text-lg font-extrabold text-primary-dark">Terima Kasih, Formulir Terkirim!</h4>
                  <p className="text-xs text-gray-600 leading-relaxed max-w-md mx-auto">
                    Data Ananda <strong className="text-primary-dark">{formData.childName}</strong> telah kami terima di sistem pendaftaran awal TK/PAUD Bintang Sembilan.
                  </p>
                </div>

                <div className="p-4 bg-neutral-light rounded-xl border border-gray-200 inline-block space-y-1 text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">No. Registrasi Sementara</p>
                  <p className="text-base font-black text-primary-dark font-mono tracking-wide">{regNumber}</p>
                </div>

                <div className="text-xs text-gray-600 bg-primary/5 p-4 rounded-xl border border-primary/10 max-w-md mx-auto leading-relaxed">
                  💡 <strong>Langkah Selanjutnya:</strong> Hubungi panitia SPMB kami di nomor WhatsApp dengan menyertakan No. Registrasi di atas untuk jadwal wawancara, observasi fisik anak, serta pengukuran seragam.
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={handleResetForm}
                    className="px-5 py-2.5 text-xs font-semibold text-gray-500 hover:text-gray-700 rounded-full cursor-pointer"
                  >
                    Kirim Formulir Lain
                  </button>
                  <a
                    href="https://wa.me/6281234567890?text=Assalamualaikum%20Ustadzah%20saya%20sudah%20mengisi%20form%20online%20dengan%20nomor%20registrasi%20"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-primary hover:bg-primary-dark text-white text-xs font-extrabold px-6 py-2.5 rounded-full flex items-center space-x-1.5 transition-all shadow-xs"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Konfirmasi via WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="spmb-enrollment-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Child's Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-primary-dark">Nama Lengkap Anak</label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleInputChange}
                      placeholder="Contoh: Muhammad Fatih"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden transition-all ${
                        formErrors.childName
                          ? 'border-red-400 focus:border-red-500 bg-red-50/20'
                          : 'border-gray-200 focus:border-primary bg-white'
                      }`}
                    />
                    {formErrors.childName && (
                      <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{formErrors.childName}</span>
                      </p>
                    )}
                  </div>

                  {/* Child's Date of Birth */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-primary-dark">Tanggal Lahir Anak</label>
                    <input
                      type="date"
                      name="childDob"
                      value={formData.childDob}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden transition-all ${
                        formErrors.childDob
                          ? 'border-red-400 focus:border-red-500 bg-red-50/20'
                          : 'border-gray-200 focus:border-primary bg-white'
                      }`}
                    />
                    {formErrors.childDob && (
                      <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{formErrors.childDob}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Parent's Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-primary-dark">Nama Orang Tua / Wali</label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      placeholder="Contoh: Ahmad Fauzi"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden transition-all ${
                        formErrors.parentName
                          ? 'border-red-400 focus:border-red-500 bg-red-50/20'
                          : 'border-gray-200 focus:border-primary bg-white'
                      }`}
                    />
                    {formErrors.parentName && (
                      <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{formErrors.parentName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone / Whatsapp */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-primary-dark">No. WhatsApp Aktif</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Contoh: 081234567890"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden transition-all ${
                        formErrors.phone
                          ? 'border-red-400 focus:border-red-500 bg-red-50/20'
                          : 'border-gray-200 focus:border-primary bg-white'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{formErrors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Class Selected */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-primary-dark">Pilihan Program Jenjang</label>
                  <select
                    name="selectedClass"
                    value={formData.selectedClass}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary bg-white text-sm focus:outline-hidden transition-all"
                  >
                    <option value="KB">PAUD / Kelompok Bermain (Usia 3 - 4 Tahun)</option>
                    <option value="TKA">TK Kelompok A (Usia 4 - 5 Tahun)</option>
                    <option value="TKB">TK Kelompok B (Usia 5 - 6 Tahun)</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-primary-dark">Catatan Khusus (Opsional)</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Contoh: Riwayat alergi anak, catatan kesiapan toilet training, dll."
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary bg-white text-sm focus:outline-hidden transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold py-3 px-4 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-2 text-sm cursor-pointer"
                  id="enroll-form-submit-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Formulir Pendaftaran</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Fees Information Cards (Institutional Trust) */}
          <div className="lg:col-span-5 space-y-6" id="spmb-fees-side">
            
            {/* Fee Card / Visiblity Toggle Block */}
            {SHOW_TUITION_FEE ? (
              <div className="bg-primary-dark text-white rounded-3xl p-6 sm:p-8 card-shadow border border-primary-dark/60 space-y-6 animate-fadeIn" id="spmb-fees-card">
                <div className="space-y-2">
                  <span className="text-[10px] bg-accent-gold text-primary-dark font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Rincian Investasi Pendidikan
                  </span>
                  <h3 className="text-xl font-extrabold">Biaya Pendidikan TA 2026/2027</h3>
                  <p className="text-primary-soft/80 text-xs leading-relaxed">
                    Rincian biaya pendidikan awal yang transparan untuk menunjang kenyamanan belajar putra-putri tercinta.
                  </p>
                </div>

                {/* Fee Items list */}
                <div className="space-y-3.5 text-xs text-primary-soft border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                    <span>Biaya Pendaftaran (Formulir & Map)</span>
                    <strong className="text-white font-mono text-sm">Rp 150.000</strong>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                    <span>Uang Pangkal / Sarana Pembelajaran</span>
                    <strong className="text-white font-mono text-sm">Rp 1.500.000</strong>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                    <span>Buku Kegiatan & Modul Belajar (1 Thn)</span>
                    <strong className="text-white font-mono text-sm">Rp 450.000</strong>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                    <span>Paket Seragam Sekolah (4 Setel)</span>
                    <strong className="text-white font-mono text-sm">Rp 600.000</strong>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span>Syahriah / SPP Bulanan</span>
                    <strong className="text-accent-gold font-mono text-sm">Rp 200.000 / bln</strong>
                  </div>
                </div>

                {/* Note / Download Brochure */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => alert('Brosur PDF sedang diunduh...')}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-4 rounded-full border border-white/20 text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-accent-gold" />
                    <span>Unduh Brosur PDF</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-primary-dark text-white rounded-3xl p-6 sm:p-8 card-shadow border border-primary-dark/60 space-y-6 text-center animate-fadeIn" id="spmb-fees-card-hidden">
                <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto text-accent-gold">
                  <HelpCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] bg-accent-gold text-primary-dark font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Investasi Pendidikan
                  </span>
                  <h3 className="text-xl font-extrabold">Informasi Biaya Pendidikan</h3>
                  <p className="text-primary-soft/85 text-xs leading-relaxed max-w-sm mx-auto">
                    Informasi rincian biaya pendidikan lengkap dapat ditanyakan langsung kepada panitia kami.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href="https://wa.me/6281234567890?text=Assalamualaikum%20Ustadzah%20saya%20ingin%20bertanya%20mengenai%20rincian%20biaya%20pendidikan%20di%20TK%20Bintang%20Sembilan"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3 px-4 rounded-full flex items-center justify-center space-x-2 transition-all cursor-pointer text-xs uppercase tracking-wide shadow-md hover:shadow-lg"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Hubungi via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* Assistance Card */}
            <div className="bg-neutral-light border border-gray-100 p-6 rounded-3xl space-y-4" id="spmb-faq-cta">
              <h4 className="text-sm font-extrabold text-primary-dark">Butuh Bantuan Pendaftaran?</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Ada kesulitan dalam mengisi formulir pendaftaran online atau membutuhkan penjelasan detail biaya? Hubungi Humas Sekolah:
              </p>
              <div className="flex items-center space-x-3 text-primary">
                <PhoneCall className="w-5 h-5" />
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold leading-none uppercase">Kontak Ustadzah Admin</p>
                  <p className="text-xs font-black text-gray-800 mt-1">Ustadzah Halimah (0812-3456-7890)</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
