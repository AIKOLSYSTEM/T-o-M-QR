export interface Bank {
  id: number;
  name: string;
  code: string;
  bin: string;
  shortName: string;
  logo: string;
}

// Full list of supported banks by VietQR
export const VIETNAM_BANKS: Bank[] = [
  { id: 1, name: "Ngân hàng TMCP Công thương Việt Nam", code: "ICB", bin: "970415", shortName: "VietinBank", logo: "https://api.vietqr.io/img/ICB.png" },
  { id: 2, name: "Ngân hàng TMCP Ngoại thương Việt Nam", code: "VCB", bin: "970436", shortName: "Vietcombank", logo: "https://api.vietqr.io/img/VCB.png" },
  { id: 3, name: "Ngân hàng TMCP Đầu tư và Phát triển Việt Nam", code: "BIDV", bin: "970418", shortName: "BIDV", logo: "https://api.vietqr.io/img/BIDV.png" },
  { id: 4, name: "Ngân hàng Nông nghiệp và Phát triển Nông thôn Việt Nam", code: "VBA", bin: "970405", shortName: "Agribank", logo: "https://api.vietqr.io/img/VBA.png" },
  { id: 5, name: "Ngân hàng TMCP Phương Đông", code: "OCB", bin: "970448", shortName: "OCB", logo: "https://api.vietqr.io/img/OCB.png" },
  { id: 6, name: "Ngân hàng TMCP Quân đội", code: "MB", bin: "970422", shortName: "MBBank", logo: "https://api.vietqr.io/img/MB.png" },
  { id: 7, name: "Ngân hàng TMCP Kỹ thương Việt Nam", code: "TCB", bin: "970407", shortName: "Techcombank", logo: "https://api.vietqr.io/img/TCB.png" },
  { id: 8, name: "Ngân hàng TMCP Á Châu", code: "ACB", bin: "970416", shortName: "ACB", logo: "https://api.vietqr.io/img/ACB.png" },
  { id: 9, name: "Ngân hàng TMCP Việt Nam Thịnh Vượng", code: "VPB", bin: "970432", shortName: "VPBank", logo: "https://api.vietqr.io/img/VPB.png" },
  { id: 10, name: "Ngân hàng TMCP Tiên Phong", code: "TPB", bin: "970423", shortName: "TPBank", logo: "https://api.vietqr.io/img/TPB.png" },
  { id: 11, name: "Ngân hàng TMCP Sài Gòn Thương Tín", code: "STB", bin: "970403", shortName: "Sacombank", logo: "https://api.vietqr.io/img/STB.png" },
  { id: 12, name: "Ngân hàng TMCP Phát triển TP.HCM", code: "HDB", bin: "970437", shortName: "HDBank", logo: "https://api.vietqr.io/img/HDB.png" },
  { id: 13, name: "Ngân hàng TMCP Quốc tế Việt Nam", code: "VIB", bin: "970441", shortName: "VIB", logo: "https://api.vietqr.io/img/VIB.png" },
  { id: 14, name: "Ngân hàng TMCP Sài Gòn", code: "SCB", bin: "970429", shortName: "SCB", logo: "https://api.vietqr.io/img/SCB.png" },
  { id: 15, name: "Ngân hàng TMCP Xuất Nhập khẩu Việt Nam", code: "EIB", bin: "970431", shortName: "Eximbank", logo: "https://api.vietqr.io/img/EIB.png" },
  { id: 16, name: "Ngân hàng TMCP Sài Gòn - Hà Nội", code: "SHB", bin: "970443", shortName: "SHB", logo: "https://api.vietqr.io/img/SHB.png" },
  { id: 17, name: "Ngân hàng TMCP Hàng Hải Việt Nam", code: "MSB", bin: "970426", shortName: "MSB", logo: "https://api.vietqr.io/img/MSB.png" },
  { id: 18, name: "Ngân hàng TMCP Nam Á", code: "NAB", bin: "970428", shortName: "Nam A Bank", logo: "https://api.vietqr.io/img/NAB.png" },
  { id: 19, name: "Ngân hàng TMCP Đông Nam Á", code: "SEAB", bin: "970440", shortName: "SeABank", logo: "https://api.vietqr.io/img/SEAB.png" },
  { id: 20, name: "Ngân hàng TMCP Đại Chúng Việt Nam", code: "PVCB", bin: "970412", shortName: "PVcomBank", logo: "https://api.vietqr.io/img/PVCB.png" },
  { id: 21, name: "Ngân hàng TMCP Bưu Điện Liên Việt", code: "LPB", bin: "970449", shortName: "LienVietPostBank", logo: "https://api.vietqr.io/img/LPB.png" },
  { id: 22, name: "Ngân hàng TMCP Bản Việt", code: "BVB", bin: "970454", shortName: "BVBank", logo: "https://api.vietqr.io/img/BVB.png" },
  { id: 23, name: "Ngân hàng TMCP Bắc Á", code: "BAB", bin: "970409", shortName: "Bac A Bank", logo: "https://api.vietqr.io/img/BAB.png" },
  { id: 24, name: "Ngân hàng TMCP An Bình", code: "ABB", bin: "970425", shortName: "ABBank", logo: "https://api.vietqr.io/img/ABB.png" },
  { id: 25, name: "Ngân hàng TMCP Việt Nam Thương Tín", code: "VIETBANK", bin: "970433", shortName: "VietBank", logo: "https://api.vietqr.io/img/VIETBANK.png" },
  { id: 26, name: "Ngân hàng TMCP Bảo Việt", code: "BVBANK", bin: "970438", shortName: "BaoViet Bank", logo: "https://api.vietqr.io/img/BAOVIET.png" },
  { id: 27, name: "Ngân hàng Shinhan Việt Nam", code: "SHBVN", bin: "970424", shortName: "Shinhan Bank", logo: "https://api.vietqr.io/img/SHINHAN.png" },
  { id: 28, name: "Ngân hàng TNHH MTV UOB Việt Nam", code: "UOB", bin: "970458", shortName: "UOB", logo: "https://api.vietqr.io/img/UOB.png" },
  { id: 29, name: "Ngân hàng TNHH MTV Public Việt Nam", code: "PBVN", bin: "970439", shortName: "Public Bank", logo: "https://api.vietqr.io/img/PBVN.png" },
  { id: 30, name: "Ngân hàng TNHH MTV Đại Dương", code: "OJB", bin: "970414", shortName: "OceanBank", logo: "https://api.vietqr.io/img/OJB.png" },
  { id: 31, name: "Ngân hàng TNHH MTV Xây dựng Việt Nam", code: "CBB", bin: "970444", shortName: "CBBank", logo: "https://api.vietqr.io/img/CBB.png" },
  { id: 32, name: "Ngân hàng TMCP Dầu khí Toàn cầu", code: "GPB", bin: "970408", shortName: "GPBank", logo: "https://api.vietqr.io/img/GPB.png" },
  { id: 33, name: "Ngân hàng TMCP Kiên Long", code: "KLB", bin: "970452", shortName: "KienlongBank", logo: "https://api.vietqr.io/img/KLB.png" },
  { id: 34, name: "Ngân hàng TMCP Sài Gòn Công Thương", code: "SGICB", bin: "970400", shortName: "SaigonBank", logo: "https://api.vietqr.io/img/SGICB.png" },
  { id: 35, name: "Ngân hàng TMCP Thịnh vượng và Phát triển", code: "PGB", bin: "970430", shortName: "PGBank", logo: "https://api.vietqr.io/img/PGB.png" },
  { id: 36, name: "Ngân hàng Liên doanh Việt - Nga", code: "VRB", bin: "970421", shortName: "VRB", logo: "https://api.vietqr.io/img/VRB.png" },
  { id: 37, name: "Ngân hàng TNHH Indovina", code: "IVB", bin: "970420", shortName: "Indovina Bank", logo: "https://api.vietqr.io/img/IVB.png" },
  { id: 38, name: "Ngân hàng Woori Việt Nam", code: "WVN", bin: "970457", shortName: "Woori Bank", logo: "https://api.vietqr.io/img/WOORI.png" },
  { id: 39, name: "Ngân hàng CIMB Việt Nam", code: "CIMB", bin: "422589", shortName: "CIMB", logo: "https://api.vietqr.io/img/CIMB.png" },
  { id: 40, name: "Ngân hàng TNHH MTV HSBC (Việt Nam)", code: "HSBC", bin: "458761", shortName: "HSBC", logo: "https://api.vietqr.io/img/HSBC.png" },
  { id: 41, name: "Ngân hàng Hong Leong Việt Nam", code: "HLBVN", bin: "970442", shortName: "Hong Leong Bank", logo: "https://api.vietqr.io/img/HLBVN.png" }
];