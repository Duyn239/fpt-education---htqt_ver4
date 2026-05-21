import React from 'react';
import { ArrowUp, MapPin, Phone, Mail, Facebook, Youtube, Globe as GlobeIcon } from 'lucide-react';
import footerLogo from '../assets/images/2021-FPTU-Eng.png';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-fpt-footer text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Info (Spans 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <img src={footerLogo} alt="FPT Education" className="h-20 object-contain mb-6 bg-white p-3 rounded-xl" />
            
            <h3 className="text-white font-bold tracking-wide uppercase text-lg mt-8 mb-4">Phòng Hợp Tác Quốc Tế</h3>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-sm">Khu Công nghệ cao Hòa Lạc, Hà Nội</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400 shrink-0" />
                <span className="text-sm">024 6680 5912</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400 shrink-0" />
                <a href="mailto:international.fptu@fpt.edu.vn" className="text-sm hover:text-fpt-orange transition-colors">international.fptu@fpt.edu.vn</a>
              </li>
            </ul>
          </div>

          {/* Column 2: System (Spans 4 cols) */}
          <div className="lg:col-span-4">
            <h3 className="text-fpt-orange font-bold tracking-wide uppercase text-lg mb-6">Hệ Thống Đào Tạo</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                 <MapPin className="w-4 h-4 text-gray-500" />
                 Hà Nội: Khu CNC Hòa Lạc
              </li>
              <li className="flex items-center gap-2">
                 <MapPin className="w-4 h-4 text-gray-500" />
                 Đà Nẵng: KĐT FPT City
              </li>
              <li className="flex items-center gap-2">
                 <MapPin className="w-4 h-4 text-gray-500" />
                 TP. HCM: Khu CNC, Thủ Đức
              </li>
              <li className="flex items-center gap-2">
                 <MapPin className="w-4 h-4 text-gray-500" />
                 Cần Thơ: Số 600, đường Nguyễn Văn Cừ
              </li>
              <li className="flex items-center gap-2">
                 <MapPin className="w-4 h-4 text-gray-500" />
                 Quy Nhơn: Khu Đô Thị An Phú Thịnh
              </li>
            </ul>
          </div>

          {/* Column 3: Connect (Spans 3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-fpt-orange font-bold tracking-wide uppercase text-lg mb-6">Kết Nối Với Chúng Tôi</h3>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-fpt-orange hover:border-fpt-orange transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-fpt-orange hover:border-fpt-orange transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-fpt-orange hover:border-fpt-orange transition-colors">
                <GlobeIcon className="w-4 h-4" />
              </a>
            </div>
            
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col items-center justify-center gap-6 relative">
          <div className="text-center text-sm text-gray-400 space-y-1">
            <p>© 2026 Hệ thống quản lý tiếp khách và hợp tác quốc tế</p>
            <p>BẢN QUYỀN THUỘC VỀ TRƯỜNG ĐẠI HỌC FPT</p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="md:absolute right-0 -top-16 bg-white text-fpt-footer w-12 h-12 rounded-full flex justify-center items-center hover:bg-gray-100 shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            aria-label="Trở lại đầu trang"
          >
            <ArrowUp className="w-5 h-5 group-hover:text-fpt-orange transition-colors" />
          </button>
        </div>
      </div>
    </footer>
  );
}
