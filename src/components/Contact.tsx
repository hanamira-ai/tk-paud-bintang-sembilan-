import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Instagram, Facebook, Youtube } from 'lucide-react';
import { SCHOOL_NAME } from '../data';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    subject: 'informasi',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Nama lengkap wajib diisi';
    if (!form.contact.trim()) errs.contact = 'Nomor WhatsApp atau Email wajib diisi';
    if (!form.message.trim()) errs.message = 'Pesan wajib ditulis';
    return errs;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Simulate sending message
    setIsSent(true);
    setTimeout(() => {
      // Auto-reset state after some time
    }, 8000);
  };

  const handleResetForm = () => {
    setForm({
      name: '',
      contact: '',
      subject: 'informasi',
      message: ''
    });
    setIsSent(false);
  };

  return (
    <section id="kontak" className="py-24 bg-neutral-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="contact-header">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full">
            Hubungi Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Hubungi Sekolah & Sekretariat
          </h2>
          <p className="text-gray-600 text-sm">
            Kami siap menyambut kehadiran Bapak/Ibu dan memberikan informasi terbaik untuk masa depan pendidikan buah hati Anda.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="contact-card-box">
          
          {/* Left Block: Message Form (White Clean Background) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 card-shadow space-y-6" id="contact-form-block">
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-primary-dark">Kirim Pesan Langsung</h3>
              <p className="text-xs text-gray-500">Apakah Anda memiliki pertanyaan atau saran untuk yayasan kami? Kirimkan pesan di bawah ini.</p>
            </div>

            {isSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-primary-soft/40 border border-primary/20 p-8 rounded-2xl text-center space-y-4"
                id="contact-success"
              >
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-base font-black text-primary-dark">Pesan Anda Berhasil Terkirim!</h4>
                  <p className="text-xs text-gray-600 leading-relaxed max-w-sm mx-auto">
                    Terima kasih telah menghubungi kami. Tim administrasi atau ustadzah kami akan membalas pesan Anda sesegera mungkin via WhatsApp atau Email.
                  </p>
                </div>
                <button
                  onClick={handleResetForm}
                  className="pill-button bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-2 transition-colors cursor-pointer"
                >
                  Kirim Pesan Baru
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSend} className="space-y-4" id="contact-message-form">
                
                {/* Sender Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700">Nama Lengkap Anda</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="Contoh: Ibu Rina Amalia"
                    className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden text-gray-800 transition-all ${
                      errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-primary bg-white'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Sender contact */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700">Nomor WhatsApp / Email Aktif</label>
                  <input
                    type="text"
                    name="contact"
                    value={form.contact}
                    onChange={handleInputChange}
                    placeholder="Contoh: 0812xxxxxxxx atau rina@mail.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden text-gray-800 transition-all ${
                      errors.contact ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-primary bg-white'
                    }`}
                  />
                  {errors.contact && (
                    <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>

                {/* Subject Selection */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700">Kategori Pertanyaan</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-800 focus:outline-hidden focus:border-primary transition-all"
                  >
                    <option value="informasi">Informasi Umum & KBM</option>
                    <option value="pendaftaran">Pendaftaran (SPMB)</option>
                    <option value="biaya">Rincian Biaya & Subsidi</option>
                    <option value="kunjungan">Jadwal Kunjungan Sekolah</option>
                  </select>
                </div>

                {/* Message Content */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700">Isi Pesan Anda</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleInputChange}
                    placeholder="Tuliskan pertanyaan, saran, atau jadwal kunjungan sekolah yang ingin ditanyakan secara detail..."
                    rows={4}
                    className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden text-gray-800 transition-all resize-none ${
                      errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-primary bg-white'
                    }`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-[11px] text-red-500 font-medium flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Pill Shape Submit Button */}
                <button
                  type="submit"
                  className="pill-button bg-primary hover:bg-primary-dark text-white font-black px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 text-xs uppercase tracking-wider cursor-pointer"
                  id="contact-form-submit-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            )}

          </div>

          {/* Right Block: Info Channels (Solid Green Background) */}
          <div className="lg:col-span-5 bg-primary-dark text-white p-8 sm:p-12 rounded-3xl flex flex-col justify-between space-y-10 card-shadow" id="contact-info-block">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-accent-gold">{SCHOOL_NAME}</h3>
                <p className="text-xs text-primary-soft/80 mt-1 uppercase tracking-wider font-semibold">Yayasan Swasta Ma'arif NU</p>
              </div>

              <div className="space-y-6 pt-4">
                {/* Channel: Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0 mt-1 bg-white/5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary-soft uppercase tracking-wider leading-none">Alamat Kampus</h4>
                    <p className="text-sm text-white/90 mt-1.5 leading-relaxed">
                      Jl. K.H. Hasyim Asy'ari No. 99, Bubutan, Kota Surabaya, Jawa Timur 60174
                    </p>
                  </div>
                </div>

                {/* Channel: WhatsApp & Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0 mt-1 bg-white/5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary-soft uppercase tracking-wider leading-none">Telepon & WhatsApp</h4>
                    <p className="text-sm text-white/90 mt-1.5 leading-none">Office: (031) 5678-900</p>
                    <p className="text-sm text-accent-gold font-bold mt-1.5 leading-none">WhatsApp: 0812-3456-7890</p>
                  </div>
                </div>

                {/* Channel: Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0 mt-1 bg-white/5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary-soft uppercase tracking-wider leading-none">Email Resmi</h4>
                    <p className="text-sm text-white/90 mt-1.5 leading-none">info@tkbintangsembilan.sch.id</p>
                  </div>
                </div>

                {/* Channel: Jam Operasional */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0 mt-1 bg-white/5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary-soft uppercase tracking-wider leading-none">Jam Operasional</h4>
                    <p className="text-sm text-white/90 mt-1.5 leading-none">Senin - Jumat: 07.00 - 12.00 WIB</p>
                    <p className="text-xs text-white/60 mt-1 leading-none">Sabtu (Sekretariat): 08.00 - 11.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Medias */}
            <div className="space-y-3 border-t border-white/10 pt-6">
              <h4 className="text-xs font-bold text-primary-soft uppercase tracking-wider">Ikuti Media Sosial</h4>
              <div className="flex items-center space-x-4">
                <a href="#facebook" className="text-white hover:text-accent-gold transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full" aria-label="Facebook">
                  <Facebook className="w-4.5 h-4.5" />
                </a>
                <a href="#instagram" className="text-white hover:text-accent-gold transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full" aria-label="Instagram">
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a href="#youtube" className="text-white hover:text-accent-gold transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full" aria-label="Youtube">
                  <Youtube className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Real Google Maps Embed underneath */}
        <div className="mt-12 rounded-3xl overflow-hidden border border-gray-100 card-shadow relative h-[380px] bg-gray-50" id="contact-map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.9424847372764!2d112.7302482!3d-7.2473489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd240d42129fbef%3A0xc6cb5a62fb08a54c!2sBubutan%252C%2520Surabaya%2520City%252C%2520East%2520Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
            className="w-full h-full border-0" 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi TK PAUD Bintang Sembilan"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
