import React, { useState, useEffect, useRef } from 'react';
import { 
  CreditCard, 
  User, 
  Banknote, 
  FileText, 
  QrCode, 
  Download, 
  Copy, 
  Check, 
  ChevronDown, 
  Sparkles,
  RefreshCw,
  Share2
} from 'lucide-react';
import { VIETNAM_BANKS, Bank } from './constants';

// --- Helper Functions ---
const formatCurrency = (value: string): string => {
  const number = parseInt(value.replace(/\D/g, ''), 10);
  if (isNaN(number)) return '';
  return number.toLocaleString('vi-VN');
};

const cleanCurrency = (value: string): number => {
  return parseInt(value.replace(/\D/g, ''), 10) || 0;
};

// --- Components ---

// 1. Bank Selector with Dropdown
interface BankSelectProps {
  selectedBank: Bank | null;
  onSelect: (bank: Bank) => void;
}

const BankSelect: React.FC<BankSelectProps> = ({ selectedBank, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredBanks = VIETNAM_BANKS.filter(b => 
    b.name.toLowerCase().includes(search.toLowerCase()) || 
    b.shortName.toLowerCase().includes(search.toLowerCase()) ||
    b.code.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">Ngân hàng thụ hưởng</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full px-4 py-3 bg-white border rounded-xl flex items-center justify-between cursor-pointer transition-all duration-200
          ${isOpen ? 'border-brand-500 ring-2 ring-brand-100' : 'border-gray-200 hover:border-brand-500'}
        `}
      >
        {selectedBank ? (
          <div className="flex items-center gap-3">
            <img src={selectedBank.logo} alt={selectedBank.shortName} className="w-8 h-8 object-contain" />
            <div className="flex flex-col text-left">
              <span className="font-semibold text-gray-900 leading-tight">({selectedBank.code}) {selectedBank.shortName}</span>
              <span className="text-xs text-gray-500 truncate max-w-[200px]">{selectedBank.name}</span>
            </div>
          </div>
        ) : (
          <span className="text-gray-400">Chọn ngân hàng</span>
        )}
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-2xl max-h-80 overflow-hidden flex flex-col animate-fadeIn">
          <div className="p-2 border-b border-gray-100 sticky top-0 bg-white">
            <input
              type="text"
              placeholder="Tìm kiếm ngân hàng..."
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          <div className="overflow-y-auto custom-scrollbar flex-1">
            {filteredBanks.map((bank) => (
              <div
                key={bank.id}
                onClick={() => {
                  onSelect(bank);
                  setIsOpen(false);
                  setSearch('');
                }}
                className="px-4 py-3 hover:bg-brand-50 cursor-pointer flex items-center gap-3 transition-colors border-b border-gray-50 last:border-none"
              >
                <img src={bank.logo} alt={bank.code} className="w-8 h-8 object-contain p-0.5 bg-white rounded-md border border-gray-100" />
                <div className="flex flex-col">
                  <span className="font-medium text-gray-900">{bank.shortName} <span className="text-gray-400 font-normal">({bank.code})</span></span>
                  <span className="text-xs text-gray-500 line-clamp-1">{bank.name}</span>
                </div>
              </div>
            ))}
            {filteredBanks.length === 0 && (
              <div className="p-4 text-center text-gray-500 text-sm">Không tìm thấy ngân hàng</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// 2. Main App Component
const App: React.FC = () => {
  // Form State
  const [bank, setBank] = useState<Bank | null>(null);
  const [accountNo, setAccountNo] = useState('');
  const [accountName, setAccountName] = useState('');
  const [amount, setAmount] = useState('');
  const [content, setContent] = useState('');
  
  // UI State
  const [generatedUrl, setGeneratedUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Auto-fill test data for demo (optional)
  useEffect(() => {
    // Uncomment below to pre-fill for development
    /*
    setBank(VIETNAM_BANKS[0]);
    setAccountNo('1018686868');
    setAccountName('NGUYEN VAN A');
    */
  }, []);

  const handleCreateQR = () => {
    if (!bank || !accountNo || !accountName) return;

    setIsLoading(true);
    
    // Construct VietQR QuickLink (Standard)
    // Format: https://img.vietqr.io/image/<BANK_ID>-<ACCOUNT_NO>-<TEMPLATE>.png
    // Template: 'print' looks very professional like a card
    const bankId = bank.bin; // Using BIN is robust
    const cleanAmount = cleanCurrency(amount);
    const template = "print"; 

    let url = `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?accountName=${encodeURIComponent(accountName.toUpperCase())}`;
    
    if (cleanAmount > 0) {
      url += `&amount=${cleanAmount}`;
    }
    if (content) {
      url += `&addInfo=${encodeURIComponent(content)}`;
    }

    // Simulate loading for better UX feeling
    setTimeout(() => {
      setGeneratedUrl(url);
      setIsLoading(false);
    }, 600);
  };

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(accountNo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!generatedUrl) return;
    try {
      const response = await fetch(generatedUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // Meaningful filename
      link.download = `VietQR-${bank?.shortName}-${accountNo}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed', error);
      alert("Không thể tải ảnh. Vui lòng thử lại.");
    }
  };

  const isFormValid = bank && accountNo.length > 0 && accountName.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans text-gray-800">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-4">
          <QrCode className="w-8 h-8 text-brand-600 mr-2" />
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-700 to-brand-500">
            VietQR Pro Generator
          </h1>
        </div>
        <p className="text-gray-500 text-sm sm:text-base max-w-lg mx-auto">
          Tạo mã QR chuyển khoản ngân hàng chuẩn Napas 247. Nhanh chóng, chính xác và chuyên nghiệp.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Input Form */}
        <div className="bg-white rounded-3xl shadow-xl shadow-brand-900/5 p-6 sm:p-8 border border-white">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-brand-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Thông tin tài khoản</h2>
          </div>

          <div className="space-y-6">
            
            {/* Bank Select */}
            <BankSelect selectedBank={bank} onSelect={setBank} />

            {/* Account Number */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Số tài khoản</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CreditCard className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text" // Number type sometimes shows spinners
                  inputMode="numeric"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value.replace(/[^0-9a-zA-Z]/g, ''))}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium text-gray-900 placeholder-gray-300"
                  placeholder="Nhập số tài khoản"
                />
              </div>
            </div>

            {/* Account Name */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Chủ tài khoản (In hoa, không dấu)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value.toUpperCase())}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium text-gray-900 placeholder-gray-300 uppercase"
                  placeholder="NGUYEN VAN A"
                />
              </div>
            </div>

            <div className="h-px bg-gray-100 my-6"></div>

            {/* Amount */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Số tiền <span className="text-gray-400 font-normal">(Tùy chọn)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Banknote className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) setAmount('');
                      else setAmount(formatCurrency(val));
                    }}
                    className="block w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all font-medium text-gray-900 placeholder-gray-300"
                    placeholder="0"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm font-semibold">VND</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nội dung <span className="text-gray-400 font-normal">(Tùy chọn)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all text-gray-900 placeholder-gray-300"
                    placeholder="Chuyen tien"
                    maxLength={50}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleCreateQR}
              disabled={!isFormValid || isLoading}
              className={`
                w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]
                ${!isFormValid 
                  ? 'bg-gray-300 cursor-not-allowed shadow-none' 
                  : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600'}
              `}
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Đang tạo mã...
                </>
              ) : (
                <>
                  <QrCode className="w-5 h-5" />
                  Tạo Mã QR Ngay
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="flex flex-col gap-6">
           {/* Preview Card */}
           <div className={`bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-white overflow-hidden transition-all duration-500 ${generatedUrl ? 'opacity-100 translate-y-0' : 'opacity-80 translate-y-4'}`}>
              
              <div className="bg-gradient-to-r from-brand-600 to-brand-800 p-6 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-brand-500 to-transparent"></div>
                <h3 className="text-lg font-bold relative z-10">Quét mã để thanh toán</h3>
                <p className="text-brand-100 text-sm relative z-10">Sử dụng App Ngân hàng hoặc Ví điện tử</p>
              </div>

              <div className="p-8 flex flex-col items-center justify-center bg-white min-h-[300px]">
                {generatedUrl ? (
                  <div className="animate-fadeIn w-full flex flex-col items-center">
                    <div className="p-2 border-2 border-dashed border-brand-200 rounded-2xl bg-brand-50/50 mb-6">
                      <img 
                        src={generatedUrl} 
                        alt="VietQR Code" 
                        className="w-full max-w-[280px] h-auto rounded-lg shadow-sm"
                        onLoad={() => setIsLoading(false)}
                      />
                    </div>
                    
                    <div className="w-full space-y-5 text-center px-2">
                       {/* Account Name */}
                       <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Chủ tài khoản</p>
                          <p className="text-xl font-bold text-gray-800 uppercase tracking-tight">{accountName}</p>
                       </div>
                       
                       {/* Info Box */}
                       <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-3">
                          {/* Account Number */}
                          <div className="flex items-center justify-between group">
                            <span className="text-sm text-gray-500 font-medium">Số tài khoản</span>
                            <div className="flex items-center gap-2">
                               <span className="font-mono font-bold text-gray-900 text-lg tracking-wide">{accountNo}</span>
                               <button 
                                  onClick={handleCopyAccount}
                                  className="p-1.5 rounded hover:bg-gray-200 text-gray-400 hover:text-brand-600 transition-colors relative"
                                  title="Sao chép"
                               >
                                  {copied ? <Check size={16} className="text-green-500"/> : <Copy size={16}/>}
                               </button>
                            </div>
                          </div>
                          
                          <div className="border-t border-gray-200 border-dashed"></div>

                          {/* Bank */}
                          <div className="flex items-center justify-between">
                             <span className="text-sm text-gray-500 font-medium">Ngân hàng thụ hưởng</span>
                             <div className="flex items-center gap-2 bg-white px-2 py-1 rounded border border-gray-100 shadow-sm">
                                {bank?.logo && <img src={bank.logo} className="h-5 w-auto object-contain" alt={bank.code} />}
                                <span className="font-bold text-gray-800 text-sm">{bank?.shortName}</span>
                             </div>
                          </div>
                       </div>

                       {/* Amount & Content */}
                       {(amount || content) && (
                         <div className="pt-2">
                           {amount && <p className="text-3xl font-bold text-brand-600">{amount} <span className="text-sm font-medium text-gray-500 align-top">VND</span></p>}
                           {content && <p className="text-sm text-gray-500 mt-1 italic">"{content}"</p>}
                         </div>
                       )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-400 space-y-4 py-10">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                      <QrCode className="w-10 h-10 text-gray-300" />
                    </div>
                    <p>Nhập thông tin và bấm "Tạo mã QR"<br/>để xem trước kết quả</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              {generatedUrl && (
                <div className="p-6 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-4">
                  <button 
                    onClick={handleDownload}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20"
                  >
                    <Download className="w-4 h-4" />
                    Tải xuống
                  </button>
                  <button 
                     onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: 'VietQR Transfer',
                            text: `Chuyển khoản cho ${accountName} - ${bank?.shortName}`,
                            url: generatedUrl
                          }).catch(console.error);
                        } else {
                          handleCopyAccount();
                        }
                     }}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Chia sẻ
                  </button>
                </div>
              )}
           </div>

           {/* Tips / Info */}
           <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
             <h4 className="font-semibold text-brand-800 mb-2 flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-brand-500"></div>
               Lưu ý
             </h4>
             <ul className="space-y-2 text-sm text-brand-900/70">
               <li>• Mã QR được tạo theo chuẩn VietQR/Napas.</li>
               <li>• Hỗ trợ quét bởi 40+ ngân hàng và ví điện tử (Momo, ZaloPay, ViettelPay...).</li>
               <li>• Kiểm tra kỹ thông tin trước khi chuyển khoản.</li>
             </ul>
           </div>
        </div>

      </div>

      <div className="text-center mt-12 text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} VietQR Pro Generator. All rights reserved.</p>
      </div>
    </div>
  );
};

export default App;