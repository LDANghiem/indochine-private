//File: src/app/page.tsx

'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Send, 
  Utensils, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  GraduationCap,
  Building2,
  TrendingUp,
  MapPin,
  ChevronRight,
  Trophy,
  HeartPulse,
  MountainSnow,
  Watch,
  Loader2,
  AlertCircle,
  Globe
} from 'lucide-react';

type Lang = 'en' | 'vi';

interface TourCorridor {
  id: string;
  region: 'vietnam-inbound' | 'west-coast' | 'east-coast' | 'europe';
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  objective: Record<Lang, string>;
  badge: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  protocol: Record<Lang, string>;
}

interface ExoticCollection {
  id: string;
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  description: Record<Lang, string>;
  items: Record<Lang, string[]>;
  icon: React.ElementType;
}

const t = (str: string) => str.normalize('NFC');

export default function IndochinePrivateLanding() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeTab, setActiveTab] = useState<'vietnam-inbound' | 'west-coast' | 'east-coast' | 'europe'>('vietnam-inbound');
  const [formData, setFormData] = useState({
    name: '',
    phoneOrZalo: '',
    corridor: 'The Emerald Karsts & Private Fleet Charter (Vietnam Inbound)',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const ui = {
    en: {
      officeTag: 'Private Travel Office',
      navCorridors: 'Regional Corridors',
      navTrophy: 'Trophy & Exotic',
      navDesk: 'Private Desk',
      heroBadge: 'By Private Invitation & Appointment',
      heroTitle: 'The Bespoke Travel Corridor Between Vietnam, Europe, and the Americas',
      heroSub: 'Uncompromised privacy, closed-doors access, private aviation & yachting, and culturally attuned multi-generational stewardship.',
      heroCta1: 'Explore 16 Signature Corridors',
      heroCta2: 'View Exotic & Trophy Dossiers',
      pillar1Title: 'Academic Placement',
      pillar1Desc: 'Private alumni tours of Ivy League, Oxford, Stanford, UCLA, and elite boarding schools.',
      pillar2Title: 'Enterprise Salons',
      pillar2Desc: 'Executive access to Silicon Valley hubs, Swiss watchmakers, and bilateral commerce.',
      pillar3Title: 'Commercial & EB-5',
      pillar3Desc: 'Discreet regional center project tours and prime commercial asset inspections.',
      pillar4Title: 'The Palate Protocol',
      pillar4Desc: 'Dedicated culinary staff providing hot broths, Michelin dining, and elder dietary comfort.',
      corridorsEyebrow: 'Bilateral Foundations',
      corridorsTitle: 'Signature Regional Corridors',
      corridorsSub: 'Select a baseline journey—whether visiting Vietnam from abroad or traveling from Vietnam to the U.S. and Europe. Each itinerary is tailored end-to-end by your Senior Director.',
      tabVn: 'Vietnam Inbound (4)',
      tabWest: 'U.S. West Coast (4)',
      tabEast: 'U.S. East Coast (4)',
      tabEu: 'Europe & Global (4)',
      coreObjective: 'Core Objective',
      curatedHighlights: 'Curated Access Highlights',
      customizeBtn: 'Customize This Corridor',
      trophyEyebrow: 'Rare & Money-Can’t-Buy Access',
      trophyTitle: 'Bespoke Seasonal & Trophy Collections',
      trophySub: 'For milestones, collectors, and families seeking extraordinary global access—from Formula 1 Paddock berths and Swiss longevity clinics to Arctic icebreaker charters.',
      dossierBtn: 'Request Private Dossier',
      deskEyebrow: 'Direct Communication',
      deskTitle: 'Initiate Private Travel Consultation',
      deskSub: 'Operated with strict legal confidentiality and NDAs across our desks in Los Angeles and Vietnam.',
      successTitle: 'Inquiry Dispatched with Complete Discretion',
      successDesc: 'Our Senior Director has been alerted and will reach out via your designated secure line within 4 hours.',
      submitAnother: 'Submit another request',
      labelName: 'Principal / Family Office Name',
      placeholderName: 'e.g. Mr. Nguyen / Family Representative',
      labelContact: 'Secure Phone / Zalo / WhatsApp',
      placeholderContact: '+84 9... / +1 ...',
      labelSelection: 'Selected Corridor or Trophy Dossier',
      labelNotes: 'Family Scope, Dietary & Access Specifics',
      placeholderNotes: 'Party size, university scouting targets, EB-5 projects of interest, or elder palate requirements...',
      submittingBtn: 'Encrypting & Dispatching...',
      submitBtn: 'Submit Confidential Inquiry',
      footerTitle: 'Indochine Private Travel Office',
      footerSub: 'Direct Desks in Los Angeles, California and Ho Chi Minh City, Vietnam. All rights reserved.'
    },
    vi: {
      officeTag: 'Văn Phòng Du Lịch Thượng Lưu Riêng Biệt',
      navCorridors: 'Hành Trình Đặc Quyền',
      navTrophy: 'Bộ Sưu Tập Độc Bản',
      navDesk: 'Văn Phòng Riêng',
      heroBadge: 'Phục Vụ Theo Lời Mời & Lịch Hẹn Riêng',
      heroTitle: 'Hành Lang Thượng Lưu Độc Bản Kết Nối Việt Nam, Châu Âu & Châu Mỹ',
      heroSub: 'Bảo mật tuyệt đối, đặc quyền tiếp cận hậu trường, chuyên cơ & du thuyền riêng cùng sự chăm sóc tinh tế dành cho gia đình đa thế hệ.',
      heroCta1: 'Khám Phá 16 Hành Trình Tiêu Biểu',
      heroCta2: 'Xem Hồ Sơ Sự Kiện Độc Bản',
      pillar1Title: 'Khảo Sát Giáo Dục Tinh Hoa',
      pillar1Desc: 'Tham quan riêng tư Ivy League, Oxford, Stanford, UCLA và các trường nội trú danh giá cùng cựu sinh viên.',
      pillar2Title: 'Kết Nối Doanh Nghiệp & Công Nghệ',
      pillar2Desc: 'Tiếp cận lãnh đạo cấp cao tại Thung lũng Silicon, các nhà chế tác đồng hồ Thụy Sĩ và đối tác thương mại.',
      pillar3Title: 'Đầu Tư Thương Mại & EB-5',
      pillar3Desc: 'Khảo sát thực địa kín đáo các dự án bất động sản thương mại trọng điểm và trung tâm vùng EB-5 uy tín.',
      pillar4Title: 'Chuẩn Mực Ẩm Thực & Cao Niên',
      pillar4Desc: 'Đầu bếp riêng phục vụ súp nóng, trà thảo mộc và thực đơn dưỡng sinh giúp người lớn tuổi luôn thoải mái.',
      corridorsEyebrow: 'Nền Tảng Song Phương',
      corridorsTitle: 'Các Hành Trình Đặc Quyền Theo Khu Vực',
      corridorsSub: 'Lựa chọn hành trình nền tảng—dù đón khách quốc tế đến Việt Nam hay đưa gia đình Việt khám phá Hoa Kỳ và Châu Âu. Mọi chi tiết đều được Giám đốc Cấp cao thiết kế riêng.',
      tabVn: 'Đón Khách Đến Việt Nam (4)',
      tabWest: 'Bờ Tây Hoa Kỳ (4)',
      tabEast: 'Bờ Đông Hoa Kỳ (4)',
      tabEu: 'Châu Âu & Toàn Cầu (4)',
      coreObjective: 'Trọng Tâm Hành Trình',
      curatedHighlights: 'Đặc Quyền Trải Nghiệm Tuyển Chọn',
      customizeBtn: 'Thiết Kế Riêng Hành Trình Này',
      trophyEyebrow: 'Đặc Quyền Hiếm Có & Vô Giá',
      trophyTitle: 'Bộ Sưu Tập Sự Kiện & Trải Nghiệm Độc Bản',
      trophySub: 'Dành cho những cột mốc trọng đại và nhà sưu tầm—từ du thuyền tại đường đua F1 Monaco, viện trường thọ Thụy Sĩ đến tàu phá băng Bắc Cực.',
      dossierBtn: 'Yêu Cầu Hồ Sơ Mật',
      deskEyebrow: 'Kết Nối Trực Tiếp & Bảo Mật',
      deskTitle: 'Khởi Tạo Tư Vấn Hành Trình Riêng',
      deskSub: 'Vận hành dưới cam kết bảo mật pháp lý (NDA) nghiêm ngặt tại văn phòng Los Angeles và Việt Nam.',
      successTitle: 'Yêu Cầu Đã Được Chuyển Đi Tuyệt Mật',
      successDesc: 'Giám đốc Cấp cao của chúng tôi đã nhận thông báo và sẽ liên hệ qua đường dây bảo mật của Quý vị trong vòng 4 giờ.',
      submitAnother: 'Gửi thêm yêu cầu khác',
      labelName: 'Quý Danh / Đại Diện Gia Đình (Family Office)',
      placeholderName: 'VD: Ông Nguyễn / Đại diện Gia đình',
      labelContact: 'Số Điện Thoại Bảo Mật / Zalo / WhatsApp',
      placeholderContact: '+84 9... / +1 ...',
      labelSelection: 'Hành Trình Hoặc Hồ Sơ Đã Chọn',
      labelNotes: 'Quy Mô Đoàn, Ẩm Thực & Yêu Cầu Đặc Biệt',
      placeholderNotes: 'Số lượng thành viên, trường đại học cần khảo sát, dự án EB-5 quan tâm hoặc chế độ dinh dưỡng cho người lớn tuổi...',
      submittingBtn: 'Đang Mã Hóa & Gửi Yêu Cầu...',
      submitBtn: 'Gửi Yêu Cầu Tư Vấn Bảo Mật',
      footerTitle: 'Văn Phòng Du Lịch Thượng Lưu Indochine Private',
      footerSub: 'Văn phòng trực tiếp tại Los Angeles, California và TP. Hồ Chí Minh, Việt Nam. Bảo lưu mọi quyền.'
    }
  }[lang];

  const tours: TourCorridor[] = [
    // Vietnam Inbound (4)
    {
      id: 'vn-1',
      region: 'vietnam-inbound',
      title: {
        en: 'The Emerald Karsts & Private Fleet Charter',
        vi: 'Vịnh Ngọc Lục Bảo & Đặc Quyền Du Thuyền Riêng'
      },
      subtitle: {
        en: 'Hanoi • Lan Ha Bay • Ninh Binh',
        vi: 'Hà Nội • Vịnh Lan Hạ • Ninh Bình'
      },
      objective: {
        en: 'Private Yachting & Cultural Solitude',
        vi: 'Du Thuyền Nguyên Chiếc & Không Gian Văn Hóa Riêng Tư'
      },
      badge: {
        en: 'Northern Vietnam',
        vi: 'Miền Bắc Việt Nam'
      },
      highlights: {
        en: [
          'Airside VIP tarmac arrival at Noi Bai (HAN) with Mercedes-Maybach transfer to Capella Hanoi or Sofitel Metropole',
          'Full-vessel private luxury yacht buyout in secluded Lan Ha Bay with private helicopter aerial tour',
          'Private evening acoustic recital at Hanoi Opera House & Michelin tasting at Hibana by Koki'
        ],
        vi: [
          'Đón tiễn VIP tại chân cầu thang máy bay Nội Bài (HAN) cùng xe Mercedes-Maybach đưa về Capella Hanoi hoặc Sofitel Metropole',
          'Thuê trọn du thuyền hạng sang riêng biệt tại vùng vịnh hoang sơ Lan Hạ kết hợp trực thăng ngắm cảnh từ trên cao',
          'Đêm hòa nhạc thính phòng riêng tại Nhà Hát Lớn Hà Nội & tiệc tối Michelin tại Hibana by Koki'
        ]
      },
      protocol: {
        en: 'VIP Fast-Track & Private Aviation',
        vi: 'Đón Tiễn VIP & Hàng Không Riêng'
      }
    },
    {
      id: 'vn-2',
      region: 'vietnam-inbound',
      title: {
        en: 'The Sovereign Coastline & Cliffside Sanctuary',
        vi: 'Bờ Biển Độc Tôn & Biệt Phủ Vách Đá Nguyên Sơ'
      },
      subtitle: {
        en: 'Ninh Thuận • Phú Yên • Cam Ranh',
        vi: 'Ninh Thuận • Phú Yên • Cam Ranh'
      },
      objective: {
        en: 'Ultra-Luxury Villa Buyout & Wellness',
        vi: 'Biệt Phủ Nghỉ Dưỡng Biệt Lập & Trị Liệu Chuyên Sâu'
      },
      badge: {
        en: 'South-Central Coast',
        vi: 'Duyên Hải Nam Trung Bộ'
      },
      highlights: {
        en: [
          'Private ocean-pool residence buyout at Amanoi and Zannier Hotels Bãi San Hô with dedicated butler',
          'Private speedboat charters to untouched coral coves and cliffside sunset dining with personal sommelier',
          'Bespoke holistic wellness and restorative spa rituals inside private lakeside pavilions'
        ],
        vi: [
          'Thuê trọn dinh thự hồ bơi hướng biển tại Amanoi và Zannier Hotels Bãi San Hô với quản gia phục vụ 24/7',
          'Du thuyền cao tốc riêng khám phá các vịnh san hô hoang sơ và tiệc tối hoàng hôn trên vách đá cùng chuyên gia rượu vang',
          'Liệu trình dưỡng sinh toàn diện và phục hồi năng lượng tại thủy đình spa riêng biệt bên hồ'
        ]
      },
      protocol: {
        en: 'Complete Estate Discretion',
        vi: 'Bảo Mật Dinh Thự Tuyệt Đối'
      }
    },
    {
      id: 'vn-3',
      region: 'vietnam-inbound',
      title: {
        en: 'Imperial Heritage & Royal Citadel Immersion',
        vi: 'Di Sản Hoàng Triều & Đêm Hoàng Cung Cố Đô'
      },
      subtitle: {
        en: 'Huế • Hội An • Mỹ Sơn Sanctuary',
        vi: 'Huế • Hội An • Thánh Địa Mỹ Sơn'
      },
      objective: {
        en: 'Royal History & Artisanal Ateliers',
        vi: 'Lịch Sử Cung Đình & Nghệ Thuật Thủ Công Đỉnh Cao'
      },
      badge: {
        en: 'Central Heritage',
        vi: 'Di Sản Miền Trung'
      },
      highlights: {
        en: [
          'After-hours private lantern-lit walkthrough of the Imperial City of Huế led by a senior royal historian',
          'Private antique wooden riverboat dinner on the Perfume River with live royal court musicians',
          'Beachfront villa stay at Four Seasons The Nam Hai with private master silk & tailoring studio visits'
        ],
        vi: [
          'Dạo bước Hoàng Thành Huế dưới ánh đèn lồng sau giờ đóng cửa cùng nhà sử học cung đình hàng đầu',
          'Yến tiệc trên thuyền rồng gỗ cổ trên dòng Sông Hương với dàn Nhã Nhạc Cung Đình biểu diễn riêng',
          'Nghỉ dưỡng tại biệt thự biển Four Seasons The Nam Hai & thăm xưởng lụa, may đo thủ công của các nghệ nhân bậc thầy'
        ]
      },
      protocol: {
        en: 'Curator-Led Private Access',
        vi: 'Tiếp Cận Riêng Cùng Chuyên Gia Di Sản'
      }
    },
    {
      id: 'vn-4',
      region: 'vietnam-inbound',
      title: {
        en: 'Frontier Expedition: Sơn Đoòng & Southern Titans',
        vi: 'Thám Hiểm Sơn Đoòng & Kết Nối Thương Mại Phương Nam'
      },
      subtitle: {
        en: 'Quảng Bình • Ho Chi Minh City • Mekong Delta',
        vi: 'Quảng Bình • TP. Hồ Chí Minh • Đồng Bằng Sông Cửu Long'
      },
      objective: {
        en: 'Rare Expedition & Commercial Briefings',
        vi: 'Thám Hiểm Kỳ Quan & Giao Thương Cấp Cao'
      },
      badge: {
        en: 'Expedition & Commerce',
        vi: 'Thám Hiểm & Thương Mại'
      },
      highlights: {
        en: [
          'Priority permit orchestration and private helicopter logistics for Sơn Đoòng Cave (capped at 1,000/yr)',
          'Executive briefings in Ho Chi Minh City paired with private art collector studio visits & Anan Saigon dining',
          'Private luxury river cruiser charter through secluded Mekong Delta waterways'
        ],
        vi: [
          'Thu xếp giấy phép ưu tiên và trực thăng riêng cho hành trình chinh phục hang Sơn Đoòng (giới hạn 1.000 khách/năm)',
          'Gặp gỡ đối tác cấp cao tại TP.HCM kết hợp thăm phòng tranh riêng của các nhà sưu tầm & ẩm thực tại Anan Saigon',
          'Thuê trọn du thuyền sông sang trọng khám phá những nhánh sông thanh bình của vùng Mekong'
        ]
      },
      protocol: {
        en: 'Helicopter & Executive Security',
        vi: 'Trực Thăng & An Ninh Cấp Cao'
      }
    },

    // U.S. West Coast (4)
    {
      id: 'west-1',
      region: 'west-coast',
      title: {
        en: 'Silicon Valley Vanguard & Elite Academics',
        vi: 'Tiên Phong Thung Lũng Silicon & Đại Học Tinh Hoa'
      },
      subtitle: {
        en: 'San Francisco • Palo Alto • Silicon Valley • Napa Valley',
        vi: 'San Francisco • Palo Alto • Silicon Valley • Thung Lũng Napa'
      },
      objective: {
        en: 'Enterprise Access & Academic Scouting',
        vi: 'Tiếp Cận Tập Đoàn Công Nghệ & Khảo Sát Đại Học'
      },
      badge: {
        en: 'Northern California',
        vi: 'Bắc California'
      },
      highlights: {
        en: [
          'Private walkthroughs & AI salons at Nvidia HQ (Voyager) and Google Bay View',
          'Curated private admissions walks at Stanford University & UC Berkeley with Vietnamese alumni',
          'Helicopter transfer to Napa Valley boutique estate buyout with private chef broth service'
        ],
        vi: [
          'Tham quan riêng và tọa đàm AI tại trụ sở Nvidia (Voyager) và Google Bay View thông qua mạng lưới đối tác',
          'Khảo sát tuyển sinh riêng tại Đại học Stanford & UC Berkeley cùng các nghiên cứu sinh và cựu sinh viên Việt Nam',
          'Bay trực thăng riêng đến điền trang rượu vang Napa Valley, có đầu bếp riêng phục vụ súp nóng dưỡng sinh'
        ]
      },
      protocol: {
        en: 'Discreet Chauffeur & Private Aviation',
        vi: 'Tài Xế Riêng & Trực Thăng'
      }
    },
    {
      id: 'west-2',
      region: 'west-coast',
      title: {
        en: 'Southern California Prestige & Entertainment Capital',
        vi: 'Đẳng Cấp Nam California & Kinh Đô Giải Trí'
      },
      subtitle: {
        en: 'Los Angeles • Beverly Hills • Westwood • Newport Beach',
        vi: 'Los Angeles • Beverly Hills • Westwood • Newport Beach'
      },
      objective: {
        en: 'Academics & Commercial EB-5 Briefings',
        vi: 'Giáo Dục Đại Học & Khảo Sát Dự Án EB-5'
      },
      badge: {
        en: 'Greater Los Angeles',
        vi: 'Vùng Đại Đô Thị Los Angeles'
      },
      highlights: {
        en: [
          'Admissions-focused private tours of UCLA and USC engineering and business programs',
          'After-hours closed-door styling and allocations on Rodeo Drive and private studio dining',
          'Executive site inspection of vetted commercial real estate and regional center EB-5 projects in Orange County'
        ],
        vi: [
          'Tham quan chuyên sâu các khoa Kỹ thuật và Kinh doanh tại đại học UCLA và USC cùng cố vấn tuyển sinh',
          'Mua sắm riêng tư sau giờ đóng cửa tại đại lộ Rodeo Drive và dùng bữa tối riêng tại phim trường Hollywood',
          'Khảo sát thực địa các dự án bất động sản thương mại và trung tâm vùng EB-5 đã thẩm định tại Quận Cam'
        ]
      },
      protocol: {
        en: 'Tinted Executive Maybach Fleet',
        vi: 'Đội Xe Maybach Kính Đen Riêng Biệt'
      }
    },
    {
      id: 'west-3',
      region: 'west-coast',
      title: {
        en: 'The California Horizon: Pacific Coast Highway Grand Tour',
        vi: 'Cung Đường Huyền Thoại Thái Bình Dương (Highway 1)'
      },
      subtitle: {
        en: 'San Francisco • Big Sur • Pebble Beach • Santa Barbara',
        vi: 'San Francisco • Big Sur • Pebble Beach • Santa Barbara'
      },
      objective: {
        en: 'Grand Touring & Coastal Solitude',
        vi: 'Hành Trình Siêu Xe & Nghỉ Dưỡng Duyên Hải'
      },
      badge: {
        en: 'PCH Coastal',
        vi: 'Duyên Hải California'
      },
      highlights: {
        en: [
          'Supercar fleet (Ferrari / Porsche 911) staged with private luggage chase vehicle',
          'Private estate stays at Post Ranch Inn and The Lodge at Pebble Beach with championship tee times',
          'Dedicated multi-generational pacing with daily elder comfort broths and herbal tea services'
        ],
        vi: [
          'Trải nghiệm cầm lái siêu xe (Ferrari / Porsche 911) dọc bờ biển với xe hộ tống hành lý riêng đi sau',
          'Lưu trú tại khu nghỉ dưỡng biệt lập Post Ranch Inn và The Lodge at Pebble Beach kèm suất đánh golf danh giá',
          'Nhịp độ di chuyển thiết kế riêng cho gia đình đa thế hệ, phục vụ trà thảo mộc và món Việt ấm nóng mỗi ngày'
        ]
      },
      protocol: {
        en: 'Multi-Generational Leisure',
        vi: 'Chuẩn Mực Gia Đình Đa Thế Hệ'
      }
    },
    {
      id: 'west-4',
      region: 'west-coast',
      title: {
        en: 'Pacific Northwest Frontier & Global Titans',
        vi: 'Tây Bắc Thái Bình Dương & Các Đế Chế Toàn Cầu'
      },
      subtitle: {
        en: 'Seattle • Bellevue • San Juan Islands • Oregon',
        vi: 'Seattle • Bellevue • Quần Đảo San Juan • Oregon'
      },
      objective: {
        en: 'Global Titans & Wilderness Retreat',
        vi: 'Tập Đoàn Công Nghệ & Thiên Nhiên Nguyên Sơ'
      },
      badge: {
        en: 'Pacific Northwest',
        vi: 'Tây Bắc Hoa Kỳ'
      },
      highlights: {
        en: [
          'Executive alumni tours across Microsoft campus, Amazon Spheres, and private Boeing facilities',
          'Private campus scouting at University of Washington (UW) computer science & medical complexes',
          'Floatplane charter from Lake Union to private San Juan Island cove for fresh seafood culinary buyout'
        ],
        vi: [
          'Tham quan khuôn viên Microsoft, Amazon Spheres và nhà máy hàng không Boeing cùng các chuyên gia bản địa',
          'Khảo sát khu phức hợp Khoa học Máy tính và Y khoa tại Đại học Washington (UW)',
          'Thủy phi cơ riêng từ hồ Lake Union đến vịnh riêng trên đảo San Juan thưởng thức đại tiệc hải sản tươi sống'
        ]
      },
      protocol: {
        en: 'Floatplane & Executive Access',
        vi: 'Thủy Phi Cơ & Tiếp Cận Doanh Nghiệp'
      }
    },

    // U.S. East Coast (4)
    {
      id: 'east-1',
      region: 'east-coast',
      title: {
        en: 'The Ivy League & Heritage Corridor',
        vi: 'Hành Lang Ivy League & Di Sản Học Thuật'
      },
      subtitle: {
        en: 'Boston • Cambridge • New England Prep Academies',
        vi: 'Boston • Cambridge • Các Trường Nội Trú New England'
      },
      objective: {
        en: 'Ivy League & Boarding School Placement',
        vi: 'Định Hướng Đại Học Ivy League & Nội Trú Tinh Hoa'
      },
      badge: {
        en: 'New England',
        vi: 'Vùng New England'
      },
      highlights: {
        en: [
          'Private student-led campus inspections of Harvard, MIT, and Tufts with collegiate admissions coaches',
          'Chauffeured inspection tours of Phillips Academy Andover, Phillips Exeter, and Groton School',
          'Private classic schooner charter off Cape Cod paired with private dining at The Newbury Boston'
        ],
        vi: [
          'Tham quan chuyên sâu Đại học Harvard, MIT và Tufts cùng cố vấn chiến lược tuyển sinh đại học hàng đầu',
          'Xe riêng đưa đón khảo sát các trường nội trú danh giá bậc nhất nước Mỹ: Phillips Andover, Exeter và Groton',
          'Du thuyền buồm cổ điển riêng tại vịnh Cape Cod kết hợp tiệc tối riêng tư tại The Newbury Boston'
        ]
      },
      protocol: {
        en: 'Academic Stewardship',
        vi: 'Đồng Hành Giáo Dục Chuyên Sâu'
      }
    },
    {
      id: 'east-2',
      region: 'east-coast',
      title: {
        en: 'Empire Capital & Manhattan Salons',
        vi: 'Thủ Phủ Tài Chính & Giới Thượng Lưu Manhattan'
      },
      subtitle: {
        en: 'New York City • Hudson Yards • Upper East Side',
        vi: 'Thành Phố New York • Hudson Yards • Upper East Side'
      },
      objective: {
        en: 'High Finance & After-Hours Culture',
        vi: 'Tài Chính Phố Wall & Nghệ Thuật Đỉnh Cao'
      },
      badge: {
        en: 'New York City',
        vi: 'Thành Phố New York'
      },
      highlights: {
        en: [
          'Penthouse suite base at The Carlyle or Aman New York with 24/7 dedicated bilingual host',
          'After-hours closed-door shopping salon buyouts at Bergdorf Goodman and Place Vendôme watchmakers',
          'Private Columbia and NYU visits paired with Hudson Yards institutional asset and EB-5 briefings'
        ],
        vi: [
          'Lưu trú tại Penthouse khách sạn The Carlyle hoặc Aman New York với quản gia song ngữ túc trực 24/7',
          'Đặc quyền mua sắm kín sau giờ đóng cửa tại Bergdorf Goodman và phòng trưng bày đồng hồ cao cấp',
          'Thăm Đại học Columbia & NYU kết hợp khảo sát các tổ hợp bất động sản và dự án EB-5 tại Hudson Yards'
        ]
      },
      protocol: {
        en: 'Airside VIP Terminal Bypass',
        vi: 'Đón Tiễn VIP Miễn Xếp Hàng Sân Bay'
      }
    },
    {
      id: 'east-3',
      region: 'east-coast',
      title: {
        en: 'Capital Power & Mid-Atlantic Diplomacy',
        vi: 'Thủ Đô Quyền Lực & Ngoại Giao Trung Đại Tây Dương'
      },
      subtitle: {
        en: 'Washington D.C. • Georgetown • Middleburg, VA',
        vi: 'Washington D.C. • Georgetown • Vùng Điền Trang Virginia'
      },
      objective: {
        en: 'Diplomatic Access & Renowned Academics',
        vi: 'Văn Hóa Chính Trường & Đại Học Danh Tiếng'
      },
      badge: {
        en: 'Mid-Atlantic',
        vi: 'Trung Đại Tây Dương'
      },
      highlights: {
        en: [
          'Behind-the-ropes evening access to the Smithsonian institutions, Library of Congress, and Capitol Hill',
          'Private academic tours of Georgetown University and Johns Hopkins University campuses',
          'Equestrian countryside retreat to historic Virginia estates and private vineyard buyouts'
        ],
        vi: [
          'Tham quan buổi tối đặc quyền tại hệ thống bảo tàng Smithsonian, Thư viện Quốc hội và Đồi Capitol',
          'Khảo sát học thuật riêng tại Đại học Georgetown và Đại học Y khoa Johns Hopkins',
          'Nghỉ dưỡng tại các điền trang đua ngựa cổ kính và hầm rượu vang riêng tại Middleburg, Virginia'
        ]
      },
      protocol: {
        en: 'Discreet Security & Government Liaison',
        vi: 'An Ninh Kín Đáo & Nghi Thức Chuẩn Mực'
      }
    },
    {
      id: 'east-4',
      region: 'east-coast',
      title: {
        en: 'The Sunshine Sovereign: Finance & Coastal Estates',
        vi: 'Thiên Đường Ánh Dương: Tài Chính & Dinh Thự Biển'
      },
      subtitle: {
        en: 'Miami • Brickell • Palm Beach • Surfside',
        vi: 'Miami • Brickell • Palm Beach • Surfside'
      },
      objective: {
        en: 'Emerging Wealth & Oceanfront Leisure',
        vi: 'Trung Tâm Tài Chính Mới & Nghỉ Dưỡng Biển'
      },
      badge: {
        en: 'South Florida',
        vi: 'Nam Florida'
      },
      highlights: {
        en: [
          'Private beachfront villa stay at The Surf Club with day yacht charter through Biscayne Bay to Key West',
          'Curated briefings on Miami’s emerging financial corridor (Brickell) and trophy residential real estate',
          'Worth Avenue private salon access and private dining inside exclusive Palm Beach private member clubs'
        ],
        vi: [
          'Biệt thự sát biển tại The Surf Club kèm du thuyền riêng du ngoạn vịnh Biscayne đến Key West',
          'Tìm hiểu thị trường bất động sản hạng sang và trung tâm tài chính mới nổi Brickell tại Miami',
          'Mua sắm riêng tại đại lộ Worth Avenue và dùng bữa tại các câu lạc bộ hội viên kín tiếng ở Palm Beach'
        ]
      },
      protocol: {
        en: 'Yacht Charter & Waterfront Discretion',
        vi: 'Du Thuyền Riêng & Bảo Mật Bờ Biển'
      }
    },

    // Europe & Global (4)
    {
      id: 'eu-1',
      region: 'europe',
      title: {
        en: 'Old World Prestige & Haute Couture',
        vi: 'Di Sản Thượng Lưu Châu Âu & Thời Trang Haute Couture'
      },
      subtitle: {
        en: 'Paris • French Riviera • Monaco',
        vi: 'Paris • Bờ Biển Côte d’Azur • Monaco'
      },
      objective: {
        en: 'Curator Access & Haute Horlogerie',
        vi: 'Nghệ Thuật Đỉnh Cao & Chế Tác Đồng Hồ'
      },
      badge: {
        en: 'France & Monaco',
        vi: 'Pháp & Monaco'
      },
      highlights: {
        en: [
          'Airside VIP tarmac escort (Salon 200) directly to Cheval Blanc Paris with in-suite herbal recovery service',
          'After-hours private walkthrough of the Louvre or Musée d’Orsay led by a senior curator',
          'Supercar coastal rally from Monaco through the Corniches to Saint-Jean-Cap-Ferrat private villa'
        ],
        vi: [
          'Đón VIP tại đường băng Paris (Salon 200) về thẳng Cheval Blanc Paris với thực đơn súp nóng phục hồi thể lực',
          'Tham quan riêng bảo tàng Louvre hoặc Musée d’Orsay sau giờ đóng cửa cùng giám tuyển cấp cao',
          'Hành trình siêu xe dọc cung đường ven biển từ Monaco đến biệt thự riêng tại Saint-Jean-Cap-Ferrat'
        ]
      },
      protocol: {
        en: 'Closed-Doors European Grand Tour',
        vi: 'Đặc Quyền Đóng Cửa Riêng Tại Châu Âu'
      }
    },
    {
      id: 'eu-2',
      region: 'europe',
      title: {
        en: 'Alpine Sovereignty & Swiss Watchmaking',
        vi: 'Đỉnh Cao Dãy Alps & Nghệ Thuật Đồng Hồ Thụy Sĩ'
      },
      subtitle: {
        en: 'Geneva • Vallée de Joux • St. Moritz • Zurich',
        vi: 'Geneva • Thung Lũng Vallée de Joux • St. Moritz • Zurich'
      },
      objective: {
        en: 'Haute Horlogerie & Private Banking',
        vi: 'Chế Tác Đồng Hồ Độc Bản & Quản Lý Gia Sản'
      },
      badge: {
        en: 'Switzerland',
        vi: 'Thụy Sĩ'
      },
      highlights: {
        en: [
          'Private helicopter transfers between Geneva and Vallée de Joux for bench visits with master watchmakers',
          'Confidential wealth management & family office introductory briefings in Zurich',
          'Private lakeside suite buyout at Badrutt’s Palace St. Moritz with private alpine rail car & ski concierge'
        ],
        vi: [
          'Trực thăng riêng từ Geneva đến thung lũng Vallée de Joux thăm xưởng chế tác của các nghệ nhân đồng hồ độc lập',
          'Gặp gỡ tìm hiểu dịch vụ quản lý gia sản và Family Office bảo mật tại Zurich',
          'Nghỉ dưỡng tại Badrutt’s Palace St. Moritz với toa tàu hỏa leo núi riêng và huấn luyện viên trượt tuyết cá nhân'
        ]
      },
      protocol: {
        en: 'Helicopter & Swiss Discretion',
        vi: 'Trực Thăng & Chuẩn Bảo Mật Thụy Sĩ'
      }
    },
    {
      id: 'eu-3',
      region: 'europe',
      title: {
        en: 'Italian Renaissance, Supercars & Tuscan Estates',
        vi: 'Phục Hưng Nước Ý, Siêu Xe & Điền Trang Tuscany'
      },
      subtitle: {
        en: 'Milan • Lake Como • Maranello • Tuscany',
        vi: 'Milan • Hồ Como • Maranello • Tuscany'
      },
      objective: {
        en: 'Atelier Craft, Track Testing & Wine Estates',
        vi: 'Thủ Công Ý, Đường Đua Maranello & Rượu Vang'
      },
      badge: {
        en: 'Italy',
        vi: 'Ý'
      },
      highlights: {
        en: [
          'Private vintage Riva Aquarama boat charter on Lake Como with private villa buyout at Villa d’Este',
          'Closed-door factory walkthrough and private track session in Maranello with former test drivers',
          'Medieval Tuscan castle buyout with private white truffle hunting and Michelin chef dining'
        ],
        vi: [
          'Du ngoạn hồ Como bằng du thuyền gỗ cổ điển Riva Aquarama và nghỉ dưỡng biệt lập tại Villa d’Este',
          'Tham quan nhà máy siêu xe và chạy thử trên đường đua riêng tại Maranello cùng cựu tay đua thử nghiệm',
          'Thuê trọn lâu đài cổ tại Tuscany, trải nghiệm săn nấm truffle trắng cùng thợ săn bản địa và đầu bếp Michelin'
        ]
      },
      protocol: {
        en: 'Private Aviation & Estate Buyout',
        vi: 'Chuyên Cơ & Thuê Trọn Lâu Đài'
      }
    },
    {
      id: 'eu-4',
      region: 'europe',
      title: {
        en: 'British Heritage, Royal Palaces & Scottish Highlands',
        vi: 'Di Sản Hoàng Gia Anh & Cao Nguyên Scotland'
      },
      subtitle: {
        en: 'London • Oxford • St Andrews • Scottish Highlands',
        vi: 'London • Oxford • St Andrews • Cao Nguyên Scotland'
      },
      objective: {
        en: 'Royal Access, Academics & Championship Golf',
        vi: 'Hoàng Gia Anh, Đại Học Oxford & Sân Golf Huyền Thoại'
      },
      badge: {
        en: 'United Kingdom',
        vi: 'Vương Quốc Anh'
      },
      highlights: {
        en: [
          'After-hours private viewing of the Crown Jewels at the Tower of London & Mayfair bespoke tailoring',
          'Private alumni-led admissions walks at Oxford University and leading British boarding schools',
          'Private jet to Scotland for St Andrews Old Course tee times, private castle stay & rare whisky cask tasting'
        ],
        vi: [
          'Chiêm ngưỡng riêng Bộ Báu Vật Hoàng Gia tại Tháp London sau giờ đóng cửa & may đo bespoke tại Mayfair',
          'Khảo sát Đại học Oxford và các trường nội trú danh giá Anh Quốc cùng cựu sinh viên',
          'Chuyên cơ riêng đến Scotland đánh golf tại sân St Andrews Old Course, ở lâu đài cổ và thử thùng rượu whisky quý'
        ]
      },
      protocol: {
        en: 'Royal Protocol & Private Jet',
        vi: 'Nghi Thức Hoàng Gia & Chuyên Cơ'
      }
    }
  ];

  const exoticCollections: ExoticCollection[] = [
    {
      id: 'trophy-events',
      category: {
        en: 'Spectacle & Paddock Access',
        vi: 'Sự Kiện Đỉnh Cao & Khu Vực Paddock'
      },
      title: {
        en: 'Trophy Events & Paddock Suites',
        vi: 'Các Giải Đấu Danh Giá & Phòng VIP Paddock'
      },
      subtitle: {
        en: 'Monaco • Las Vegas • Wimbledon • Augusta',
        vi: 'Monaco • Las Vegas • Wimbledon • Augusta'
      },
      description: {
        en: 'Beyond standard VIP tickets. Private trackside berths, team garage access, and championship suites arranged through private allocations.',
        vi: 'Vượt xa vé VIP thông thường. Vị trí neo đậu du thuyền sát đường đua, tham quan garage đội đua và khán đài trung tâm theo suất phân bổ riêng.'
      },
      items: {
        en: [
          'Formula 1 Monaco Grand Prix superyacht berth in Port Hercule & Paddock Club garage walkthroughs',
          'Wimbledon Debenture center-court hospitality & The Masters (Augusta) private estate buyouts',
          'Paris & Milan Fashion Week front-row invitations with private atelier fittings'
        ],
        vi: [
          'Du thuyền neo đậu tại cảng Port Hercule xem chặng đua F1 Monaco & tham quan garage đội đua Paddock Club',
          'Vé Debenture sân trung tâm giải Wimbledon & thuê trọn biệt thự riêng tại giải golf The Masters (Augusta)',
          'Vé mời hàng ghế đầu Tuần lễ Thời trang Paris & Milan kèm buổi thử trang phục riêng tại xưởng của nhà thiết kế'
        ]
      },
      icon: Trophy
    },
    {
      id: 'alpine-longevity',
      category: {
        en: 'Executive Vitality',
        vi: 'Y Học Tái Tạo & Trường Thọ'
      },
      title: {
        en: 'Swiss Longevity & Medical Sanctuaries',
        vi: 'Viện Trường Thọ & Y Khoa Thụy Sĩ'
      },
      subtitle: {
        en: 'Lake Geneva • St. Moritz • Merano',
        vi: 'Hồ Geneva • St. Moritz • Merano'
      },
      description: {
        en: 'Restorative cellular longevity, comprehensive preventative diagnostics, and discreet wellness retreats at Europe’s premier medical clinics.',
        vi: 'Liệu trình trẻ hóa tế bào, tầm soát sức khỏe chuyên sâu và nghỉ dưỡng phục hồi tại các trung tâm y khoa danh tiếng nhất Châu Âu.'
      },
      items: {
        en: [
          'Private multi-day cellular revitalization programs at Clinique La Prairie & Chenot Palace',
          'Dedicated bilingual medical liaison & confidential clinical dossier coordination',
          'Private helicopter transfers from Zurich/Geneva directly to alpine lakeside suites'
        ],
        vi: [
          'Chương trình tái tạo tế bào chuyên sâu nhiều ngày tại Clinique La Prairie và Chenot Palace',
          'Điều phối viên y tế song ngữ riêng & bảo mật tuyệt đối hồ sơ bệnh án của Quý khách',
          'Trực thăng riêng đưa đón từ sân bay Zurich/Geneva thẳng đến khu nghỉ dưỡng bên hồ trên núi Alps'
        ]
      },
      icon: HeartPulse
    },
    {
      id: 'wilderness-arctic',
      category: {
        en: 'Extreme Solitude',
        vi: 'Thiên Nhiên Hoang Sơ Tuyệt Đối'
      },
      title: {
        en: 'Arctic Expeditions & Wilderness Buyouts',
        vi: 'Thám Hiểm Bắc Cực & Dinh Thự Giữa Thiên Nhiên'
      },
      subtitle: {
        en: 'Alaska • Amangiri Utah • Finnish Lapland',
        vi: 'Alaska • Amangiri Utah • Lapland Phần Lan'
      },
      description: {
        en: 'Complete buyouts of remote, untouched landscapes with dedicated aviation, expedition vessels, and private culinary teams.',
        vi: 'Thuê trọn những khu nghỉ dưỡng giữa thiên nhiên hùng vĩ nguyên sơ với chuyên cơ, tàu thám hiểm và đội ngũ đầu bếp riêng.'
      },
      items: {
        en: [
          'Alaska private expedition yacht charter with onboard helicopter for untouched glacier heli-skiing',
          'Private jet into Utah/Wyoming red-rock sanctuaries (Amangiri) with private astronomers',
          'Finnish Lapland private glass-igloo estate & private icebreaker ship charter under the Aurora'
        ],
        vi: [
          'Du thuyền thám hiểm Alaska có bãi đáp trực thăng riêng để trượt tuyết trên những đỉnh sông băng hoang sơ',
          'Chuyên cơ riêng đến khu bảo tồn sa mạc đá đỏ Amangiri (Utah) cùng nhà thiên văn học riêng ngắm sao đêm',
          'Biệt thự lều kính riêng tại Lapland (Phần Lan) & thuê trọn tàu phá băng ngắm cực quang Bắc Cực'
        ]
      },
      icon: MountainSnow
    },
    {
      id: 'collector-pilgrimages',
      category: {
        en: 'Connoisseur Access',
        vi: 'Hành Trình Dành Cho Nhà Sưu Tầm'
      },
      title: {
        en: 'Haute Horlogerie & First-Growth Pilgrimages',
        vi: 'Nghệ Thuật Đồng Hồ Độc Bản & Rượu Vang Thượng Hạng'
      },
      subtitle: {
        en: 'Vallée de Joux • Bordeaux • St Andrews',
        vi: 'Vallée de Joux • Bordeaux • St Andrews'
      },
      description: {
        en: 'Rare behind-the-scenes access tailored for serious timepiece collectors, fine wine investors, and championship golfers.',
        vi: 'Những cuộc gặp gỡ hậu trường hiếm có dành riêng cho nhà sưu tầm đồng hồ cơ khí, nhà đầu tư rượu vang và golfer đẳng cấp.'
      },
      items: {
        en: [
          'Helicopter transfers to Vallée de Joux for private bench sessions with independent Swiss master watchmakers',
          'Bordeaux Premier Grand Cru Classé private château harvest dinners & custom barrel blending',
          'Guaranteed tee times at St Andrews Old Course & Pebble Beach with private whisky cask tastings'
        ],
        vi: [
          'Trực thăng đến thung lũng Vallée de Joux trò chuyện bên bàn chế tác cùng các nghệ nhân đồng hồ độc lập Thụy Sĩ',
          'Dự tiệc mùa thu hoạch tại các lâu đài rượu vang Premier Grand Cru Classé ở Bordeaux & phối trộn thùng rượu riêng',
          'Đảm bảo giờ phát bóng tại sân golf St Andrews Old Course & Pebble Beach kèm nếm thử thùng whisky quý hiếm'
        ]
      },
      icon: Watch
    }
  ];

  const filteredTours = tours.filter(tour => tour.region === activeTab);

  const getRegionLabel = (tab: typeof activeTab) => {
    switch (tab) {
      case 'vietnam-inbound': return lang === 'vi' ? 'Việt Nam Inbound' : 'Vietnam Inbound';
      case 'west-coast': return lang === 'vi' ? 'Bờ Tây Hoa Kỳ' : 'U.S. West Coast';
      case 'east-coast': return lang === 'vi' ? 'Bờ Đông Hoa Kỳ' : 'U.S. East Coast';
      case 'europe': return lang === 'vi' ? 'Châu Âu' : 'Europe & Global';
    }
  };

  const handleSelectToCustomize = (selectionTitle: string, type: 'Corridor' | 'Private Dossier') => {
    setSubmitted(false);
    setErrorMsg('');
    const cleanTitle = t(selectionTitle);
    setFormData(prev => ({
      ...prev,
      corridor: t(type === 'Private Dossier'
        ? `${cleanTitle} (${lang === 'vi' ? 'Hồ Sơ Mật' : 'Private Dossier'})`
        : `${cleanTitle} (${getRegionLabel(activeTab)})`),
      notes: t(lang === 'vi'
        ? (type === 'Private Dossier'
            ? `Yêu cầu gửi hồ sơ mật về lịch trình và chi phí cho "${cleanTitle}".`
            : `Yêu cầu tư vấn thiết kế riêng hành trình "${cleanTitle}" cho gia đình.`)
        : (type === 'Private Dossier'
            ? `Requesting confidential availability and pricing dossier for "${cleanTitle}".`
            : `Inquiry to customize the "${cleanTitle}" corridor for our party.`))
    }));
    const element = document.getElementById('dispatch');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phoneOrZalo) return;

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          corridor: `[${lang.toUpperCase()}] ${formData.corridor}`
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to dispatch inquiry.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Connection error. Please try again.';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans selection:bg-[#C5A880] selection:text-black">
      {/* Navigation Bar */}
      <nav className="w-full border-b border-white/5 bg-[#0D0F12]/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full border border-[#C5A880]/40 flex items-center justify-center bg-[#16191F]">
              <ShieldCheck className="h-4 w-4 text-[#C5A880]" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold block">{t(ui.officeTag)}</span>
              <h1 className="text-sm font-serif tracking-wide text-slate-100">INDOCHINE PRIVATE</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4 md:space-x-6 text-xs">
            <a href="#corridors-section" className="hidden md:inline-block text-slate-400 hover:text-[#C5A880] transition-colors">{t(ui.navCorridors)}</a>
            <a href="#trophy-collections" className="hidden md:inline-block text-slate-400 hover:text-[#C5A880] transition-colors">{t(ui.navTrophy)}</a>
            
            {/* Bilingual Toggle */}
            <div className="inline-flex items-center rounded-full border border-white/10 bg-[#16191F] p-0.5">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'en' ? 'bg-[#C5A880] text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Globe className="w-3 h-3" /> EN
              </button>
              <button
                onClick={() => setLang('vi')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                  lang === 'vi' ? 'bg-[#C5A880] text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t('TIẾNG VIỆT')}
              </button>
            </div>

            <a href="#dispatch" className="hidden sm:inline-block px-4 py-2 rounded-full border border-[#C5A880]/40 bg-[#C5A880]/10 text-[#C5A880] hover:bg-[#C5A880] hover:text-black transition-all font-medium">
              {t(ui.navDesk)}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#C5A880]/10 via-transparent to-transparent opacity-60 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C5A880]/30 bg-[#C5A880]/5 text-[#C5A880] text-xs uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> {t(ui.heroBadge)}
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight leading-tight">
            {t(ui.heroTitle)}
          </h2>
          
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            {t(ui.heroSub)}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#corridors-section"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#C5A880] text-black font-semibold text-xs uppercase tracking-wider hover:bg-[#D4B791] transition-all flex items-center justify-center gap-2"
            >
              {t(ui.heroCta1)} <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#trophy-collections"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 font-medium text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              {t(ui.heroCta2)}
            </a>
          </div>
        </div>
      </section>

      {/* Core Distinctions */}
      <section id="palate" className="py-16 px-6 max-w-6xl mx-auto border-b border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <GraduationCap className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">{t(ui.pillar1Title)}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{t(ui.pillar1Desc)}</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <Building2 className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">{t(ui.pillar2Title)}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{t(ui.pillar2Desc)}</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <TrendingUp className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">{t(ui.pillar3Title)}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{t(ui.pillar3Desc)}</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0D0F12] border border-white/5 space-y-3">
            <Utensils className="w-6 h-6 text-[#C5A880]" />
            <h4 className="text-sm font-semibold text-white">{t(ui.pillar4Title)}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{t(ui.pillar4Desc)}</p>
          </div>
        </div>
      </section>

      {/* Interactive Corridors Section */}
      <section id="corridors-section" className="py-20 px-6 max-w-6xl mx-auto space-y-12 border-b border-white/5">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">{t(ui.corridorsEyebrow)}</span>
          <h3 className="text-3xl md:text-4xl font-serif text-white">{t(ui.corridorsTitle)}</h3>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            {t(ui.corridorsSub)}
          </p>

          {/* Tab Selector */}
          <div className="pt-6 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-xl bg-[#0D0F12] border border-white/10">
              <button
                onClick={() => setActiveTab('vietnam-inbound')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'vietnam-inbound'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t(ui.tabVn)}
              </button>
              <button
                onClick={() => setActiveTab('west-coast')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'west-coast'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t(ui.tabWest)}
              </button>
              <button
                onClick={() => setActiveTab('east-coast')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'east-coast'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t(ui.tabEast)}
              </button>
              <button
                onClick={() => setActiveTab('europe')}
                className={`px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  activeTab === 'europe'
                    ? 'bg-[#C5A880] text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t(ui.tabEu)}
              </button>
            </div>
          </div>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTours.map((tour) => (
            <div 
              key={tour.id} 
              className="p-8 rounded-2xl bg-[#0D0F12] border border-white/10 hover:border-[#C5A880]/50 transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#C5A880] bg-[#C5A880]/10 border border-[#C5A880]/20 px-3 py-1 rounded-full uppercase">
                    {t(tour.badge[lang])}
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1 text-right">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880] flex-shrink-0" /> {t(tour.protocol[lang])}
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-serif text-white group-hover:text-[#C5A880] transition-colors">{t(tour.title[lang])}</h4>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880]/80 flex-shrink-0" /> {t(tour.subtitle[lang])}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#07080A] border border-white/5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">{t(ui.coreObjective)}</span>
                  <p className="text-xs font-medium text-slate-200">{t(tour.objective[lang])}</p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold block">{t(ui.curatedHighlights)}</span>
                  {tour.highlights[lang].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                      <ChevronRight className="w-3.5 h-3.5 text-[#C5A880] flex-shrink-0 mt-0.5" />
                      <span>{t(item)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <button
                  onClick={() => handleSelectToCustomize(tour.title[lang], 'Corridor')}
                  className="w-full py-3 rounded-lg bg-white/5 hover:bg-[#C5A880] text-slate-200 hover:text-black font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-white/10 hover:border-[#C5A880]"
                >
                  {t(ui.customizeBtn)} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bespoke Seasonal & Trophy Collections */}
      <section id="trophy-collections" className="py-20 px-6 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">{t(ui.trophyEyebrow)}</span>
          <h3 className="text-3xl md:text-4xl font-serif text-white">{t(ui.trophyTitle)}</h3>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t(ui.trophySub)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {exoticCollections.map((collection) => {
            const IconComponent = collection.icon;
            return (
              <div 
                key={collection.id}
                className="p-8 rounded-2xl bg-gradient-to-b from-[#0D0F12] to-[#090A0D] border border-[#C5A880]/20 hover:border-[#C5A880]/60 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-lg bg-[#16191F] border border-[#C5A880]/30 text-[#C5A880]">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold block">{t(collection.category[lang])}</span>
                        <h4 className="text-lg font-serif text-white">{t(collection.title[lang])}</h4>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880] flex-shrink-0" /> {t(collection.subtitle[lang])}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {t(collection.description[lang])}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {collection.items[lang].map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-400">
                        <ChevronRight className="w-3.5 h-3.5 text-[#C5A880] flex-shrink-0 mt-0.5" />
                        <span>{t(item)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleSelectToCustomize(collection.title[lang], 'Private Dossier')}
                    className="w-full py-3 rounded-lg bg-[#C5A880]/10 hover:bg-[#C5A880] text-[#C5A880] hover:text-black font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#C5A880]/30"
                  >
                    {t(ui.dossierBtn)} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Private Consultation Desk */}
      <section id="dispatch" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="p-8 md:p-12 rounded-3xl bg-[#0D0F12] border border-[#C5A880]/30 shadow-2xl relative">
          <div className="space-y-3 text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">{t(ui.deskEyebrow)}</span>
            <h3 className="text-2xl md:text-3xl font-serif text-white">{t(ui.deskTitle)}</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              {t(ui.deskSub)}
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-base font-medium text-white">{t(ui.successTitle)}</h4>
              <p className="text-xs text-slate-300">
                {t(ui.successDesc)}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs text-[#C5A880] underline hover:text-white cursor-pointer"
              >
                {t(ui.submitAnother)}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">{t(ui.labelName)}</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder={t(ui.placeholderName)}
                    className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">{t(ui.labelContact)}</label>
                  <input 
                    type="text" 
                    required
                    value={formData.phoneOrZalo}
                    onChange={(e) => setFormData({...formData, phoneOrZalo: e.target.value})}
                    placeholder={t(ui.placeholderContact)}
                    className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">{t(ui.labelSelection)}</label>
                <input 
                  type="text"
                  value={formData.corridor}
                  onChange={(e) => setFormData({...formData, corridor: e.target.value})}
                  className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-[#C5A880] font-medium"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">{t(ui.labelNotes)}</label>
                <textarea 
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder={t(ui.placeholderNotes)}
                  className="w-full text-xs p-3 rounded-lg bg-[#07080A] border border-white/10 focus:border-[#C5A880] focus:outline-none text-slate-200"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#C5A880] hover:bg-[#D4B791] disabled:opacity-60 text-black font-semibold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> {t(ui.submittingBtn)}
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> {t(ui.submitBtn)}
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-500 text-xs space-y-3">
        <p className="tracking-widest uppercase text-[#C5A880] font-serif">{t(ui.footerTitle)}</p>
        <p className="text-[11px] max-w-md mx-auto">
          {t(ui.footerSub)}
        </p>
      </footer>
    </div>
  );
}