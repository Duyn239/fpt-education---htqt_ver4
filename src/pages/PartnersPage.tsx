import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import GlobeComponent from '../components/GlobeComponent';
import { VisitingFormPopup } from '../components/VisitingFormPopup';

export function PartnersPage() {
  const [isVisitorFormOpen, setIsVisitorFormOpen] = useState(false);

  return (
    <>
      <div className="pt-24 pb-12 md:pb-20 bg-[#fafafa] min-h-screen overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:items-start items-center">
            
            {/* Left Content */}
            <div className="w-full lg:w-1/2 flex flex-col items-start relative z-10 lg:pt-10">
              {/* Tag */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-12 bg-[#f37021]"></div>
                <span className="text-[#f37021] font-bold tracking-widest uppercase text-xs">
                  FPT University
                </span>
                <div className="h-[2px] w-12 bg-[#f37021]"></div>
              </div>

              {/* Slogan */}
              <h1 className="text-5xl md:text-6xl lg:text-[76px] font-black leading-[1.1] mb-6">
                <span className="text-[#004c91] block mb-2 tracking-tight">Kết sức mạnh,</span>
                <span className="text-[#f37021] block tracking-tight">Nối tầm nhìn</span>
              </h1>

              {/* Subtitle */}
              <p className="text-gray-500 text-[14px] md:text-[15px] font-medium mb-8 max-w-[480px] leading-relaxed">
                Cộng hưởng giá trị tri thức toàn cầu — Bệ phóng cho những ý tưởng đổi mới và khởi nghiệp thành công.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button 
                  onClick={() => setIsVisitorFormOpen(true)}
                  className="flex justify-center items-center gap-2 px-8 py-3.5 bg-[#f37021] text-white font-bold rounded-lg shadow-[0_8px_25px_rgba(243,112,33,0.35)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(243,112,33,0.45)] transition-all duration-300 group text-[15px]"
                >
                  Đăng ký ghé thăm
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="flex justify-center items-center px-8 py-3.5 bg-white text-gray-600 font-bold border-[1.5px] border-gray-200 rounded-lg hover:text-white hover:bg-[#004c91] hover:border-[#004c91] hover:shadow-lg transition-all duration-300 text-[15px]">
                  Khám phá trực tuyến
                </button>
              </div>

              {/* Statistics */}
              <div className="w-full mt-12 pt-8 border-t border-gray-200/80">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200/80">
                  {/* Stat 1 */}
                  <div className="flex flex-col items-center px-2 py-4 md:py-0">
                    <span className="text-[40px] leading-tight font-black text-[#f37021] mb-2 tracking-tight">180+</span>
                    <span className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                      <strong>Đối tác chiến lược:</strong> Mạng lưới các tập đoàn lớn (Nvidia, Microsoft, AWS...) khẳng định uy tín toàn cầu.
                    </span>
                  </div>
                  {/* Stat 2 */}
                  <div className="flex flex-col items-center px-2 py-4 md:py-0">
                    <span className="text-[40px] leading-tight font-black text-[#f37021] mb-2 tracking-tight">200+</span>
                    <span className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                      <strong>Tổ chức giáo dục:</strong> Mở rộng hợp tác, mang đến môi trường học thuật và cơ hội trao đổi quốc tế đa dạng.
                    </span>
                  </div>
                  {/* Stat 3 */}
                  <div className="flex flex-col items-center px-2 py-4 md:py-0">
                    <span className="text-[40px] leading-tight font-black text-[#f37021] mb-2 tracking-tight">40+</span>
                    <span className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                      <strong>Quốc gia & Vùng lãnh thổ:</strong> Dấu ấn toàn cầu, đón hơn 2.000 sinh viên quốc tế đến Việt Nam mỗi năm.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Globe */}
            <div className="w-full lg:w-1/2 h-[450px] sm:h-[550px] lg:h-[700px] flex items-start justify-center relative mt-10 lg:mt-0 lg:-mr-32">
              {/* Soft glow behind the globe */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-100/50 blur-[100px] rounded-full z-0"></div>
              
              <GlobeComponent />
              
            </div>
          </div>
        </div>
      </div>
      <VisitingFormPopup isOpen={isVisitorFormOpen} onClose={() => setIsVisitorFormOpen(false)} />
    </>
  );
}
