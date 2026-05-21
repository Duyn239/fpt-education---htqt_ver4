import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export function CalendarSection() {
  const [selectedDay, setSelectedDay] = useState(12);

  const days = [
    { day: 26, currentMonth: false }, { day: 27, currentMonth: false }, { day: 28, currentMonth: false }, { day: 29, currentMonth: false }, { day: 30, currentMonth: false }, { day: 1, currentMonth: true }, { day: 2, currentMonth: true },
    { day: 3, currentMonth: true }, { day: 4, currentMonth: true }, { day: 5, currentMonth: true }, { day: 6, currentMonth: true }, { day: 7, currentMonth: true }, { day: 8, currentMonth: true }, { day: 9, currentMonth: true },
    { day: 10, currentMonth: true }, { day: 11, currentMonth: true, isToday: true, hasEvent: true }, { day: 12, currentMonth: true, hasEvent: true }, { day: 13, currentMonth: true }, { day: 14, currentMonth: true }, { day: 15, currentMonth: true }, { day: 16, currentMonth: true },
    { day: 17, currentMonth: true }, { day: 18, currentMonth: true, hasEvent: true }, { day: 19, currentMonth: true }, { day: 20, currentMonth: true }, { day: 21, currentMonth: true }, { day: 22, currentMonth: true }, { day: 23, currentMonth: true },
    { day: 24, currentMonth: true }, { day: 25, currentMonth: true, hasEvent: true }, { day: 26, currentMonth: true }, { day: 27, currentMonth: true }, { day: 28, currentMonth: true }, { day: 29, currentMonth: true }, { day: 30, currentMonth: true },
    { day: 31, currentMonth: true }, { day: 1, currentMonth: false }, { day: 2, currentMonth: false }, { day: 3, currentMonth: false }, { day: 4, currentMonth: false }, { day: 5, currentMonth: false }, { day: 6, currentMonth: false }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 border-b border-gray-100 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fpt-orange/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-fpt-navy/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#004C91 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl font-bold text-fpt-navy">Lịch Hoạt Động & Sự Kiện</h2>
            <div className="w-16 h-1 bg-fpt-orange mt-4 rounded-full"></div>
          </div>
          <a href="#" className="hidden sm:flex items-center gap-2 text-fpt-orange font-medium hover:text-fpt-orange-hover transition-colors mb-2">
            Xem tất cả lịch trình <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-fpt-navy/5 border border-blue-50 flex flex-col lg:flex-row overflow-hidden hover:shadow-2xl hover:border-blue-100 transition-all duration-300">
          
          {/* Left Side: Calendar */}
          <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-100">
            <div className="bg-[#f37021] text-white flex items-center justify-between p-6">
              <button className="w-8 h-8 flex items-center justify-center hover:opacity-75 transition-opacity">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold">Tháng 5 2026</h3>
              <button className="w-8 h-8 flex items-center justify-center hover:opacity-75 transition-opacity">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 pb-10">
              <div className="grid grid-cols-7 gap-y-4 mb-4 text-center text-sm">
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">CN</div>
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">T2</div>
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">T3</div>
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">T4</div>
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">T5</div>
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">T6</div>
                <div className="flex items-center justify-center text-gray-500 font-semibold pb-2">T7</div>

                {days.map((item, idx) => {
                  const isSelected = selectedDay === item.day && item.currentMonth;
                  return (
                    <div key={idx} className="flex justify-center items-center h-12">
                      <button 
                        onClick={() => item.currentMonth && setSelectedDay(item.day)}
                        className={`relative w-11 h-11 rounded-full flex flex-col items-center justify-center text-[15px] font-medium transition-colors
                          ${isSelected ? 'bg-[#f37021] text-white shadow-md' : ''}
                          ${!isSelected && item.isToday ? 'text-[#f37021] font-bold' : ''}
                          ${!isSelected && item.currentMonth && !item.isToday ? 'text-gray-800 hover:bg-[#fce5d8] hover:text-[#f37021]' : ''}
                          ${!item.currentMonth ? 'text-gray-200 cursor-default' : ''}
                        `}
                      >
                        <span className={item.hasEvent && item.isToday && !isSelected ? '-mt-1' : ''}>{item.day}</span>
                        {item.hasEvent && item.currentMonth && (
                          <div className={`absolute bottom-2 w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-[#f37021]'}`}></div>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Events */}
          <div className="w-full lg:w-2/3 flex flex-col bg-gray-50/30">
            <div className="bg-[#004c91] text-white flex items-center justify-center p-6 h-[80px]">
              <h3 className="text-xl font-bold text-center">Lịch trình nổi bật: {selectedDay} Tháng 5</h3>
            </div>
            
            <div className="p-8 lg:p-10 flex-grow space-y-6 lg:space-y-4">
              
              {/* Event 1 */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 rounded-xl border border-gray-100 hover:border-fpt-green/30 hover:shadow-lg hover:shadow-fpt-green/5 transition-all bg-white relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-fpt-green group-hover:w-2 transition-all"></div>
                <div className="sm:w-32 text-gray-500 font-medium shrink-0 pt-0.5 group-hover:text-fpt-green transition-colors">
                  09:00 - 11:30
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-fpt-green transition-colors">Đón tiếp đoàn ĐH Swinburne, Úc</h4>
                  <span className="inline-block px-3 py-1 bg-green-50 text-fpt-green rounded-md text-xs font-semibold">Inbound Guest</span>
                </div>
              </div>

              {/* Event 2 */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 rounded-xl border border-gray-100 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all bg-white relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 group-hover:w-2 transition-all"></div>
                <div className="sm:w-32 text-gray-500 font-medium shrink-0 pt-0.5 group-hover:text-blue-500 transition-colors">
                  14:00 - 15:00
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-500 transition-colors">Họp trực tuyến xét duyệt hồ sơ trao đổi</h4>
                  <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-semibold">Meeting</span>
                </div>
              </div>

              {/* Event 3 */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 rounded-xl border border-gray-100 hover:border-fpt-orange/30 hover:shadow-lg hover:shadow-fpt-orange/5 transition-all bg-white relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-fpt-orange group-hover:w-2 transition-all"></div>
                <div className="sm:w-32 text-gray-500 font-medium shrink-0 pt-0.5 group-hover:text-fpt-orange transition-colors">
                  15:30 - 17:00
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-fpt-orange transition-colors">Campus Tour cho trường THPT Quốc tế</h4>
                  <span className="inline-block px-3 py-1 bg-orange-50 text-fpt-orange rounded-md text-xs font-semibold">Campus Visit</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
