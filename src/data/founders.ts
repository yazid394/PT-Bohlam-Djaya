export type FounderProfile = {
  name: string;
  initials: string;
  role: string;
  focus: string;
  tagline: string;
  quote: string;
  bio: string;
  spotlightBio: string;
  workStyle: string[];
  skills: string[];
  accent: string;
  chip: string;
  photo: string;
};

export const FOUNDERS: FounderProfile[] = [
  {
    name: "Dimas Hadi Syandana",
    initials: "MD",
    role: "Co-Founder & Lead Fullstack Engineer", 
    focus: "Arsitektur Kode & Performa",
    tagline: "Membangun fondasi web yang cepat, rapi, dan siap tumbuh.",
    accent: "#0EA5E9",
    chip: "#E0F2FE",
    photo: "/images/founder/dimas.jpeg",
    quote:
      "Website yang keren percuma kalau lemot dibuka di jaringan HP. Kecepatan adalah bagian dari desain.",
    bio: "Rafi membangun fondasi teknis setiap proyek dengan arsitektur Next.js yang rapi, terukur, dan mudah dirawat. Ia fokus pada performa nyata di perangkat sehari-hari, kualitas kode yang bersih tanpa utang teknis, serta integrasi yang stabil agar website bukan hanya terlihat bagus, tetapi juga bekerja cepat dan andal untuk kebutuhan bisnis.",
    spotlightBio:
      "Rafi adalah orang yang memastikan website tidak hanya “jadi”, tapi benar-benar enak dipakai. Ia merancang struktur kode dari awal agar mudah dikembangkan, cepat dimuat, dan tidak menyulitkan saat maintenance. Buat Rafi, performa bukan bonus—itu standar. Ia senang merapikan hal teknis yang sering tidak terlihat: dari struktur komponen, optimasi aset, sampai alur deploy yang aman. Hasilnya, website terasa ringan di HP, stabil saat trafik naik, dan tetap nyaman dikelola tim bisnis.",
    workStyle: [
      "Mulai dari struktur yang rapi sebelum menambah fitur.",
      "Ukur performa nyata, bukan sekadar skor tampilan.",
      "Tulis kode yang mudah dipahami untuk perawatan jangka panjang.",
    ],
    skills: [
      "Next.js & TypeScript",
      "Web Performance",
      "API Integration",
      "Technical SEO",
      "Cloud Deployment",
    ],
  },
  {
    name: "Yazid Diansyah",
    initials: "DZ",
    role: "Co-Founder & Creative Director",
    focus: "UI/UX, Visual & Interaksi",
    tagline: "Mendesain tampilan yang hangat, jelas, dan mudah dipercaya.",
    accent: "#14B8A6",
    chip: "#CCFBF1",
    photo: "/images/founder/Yazid.jpeg",
    quote:
      "Pengunjung memutuskan percaya atau pergi dalam tiga detik pertama—tugas kami membuat tiga detik itu berkesan.",
    bio: "Nadia merancang pengalaman visual yang jelas, hangat, dan punya karakter—bukan template generik. Ia menerjemahkan identitas bisnis menjadi sistem desain yang konsisten, layout responsif, dan motion yang fungsional agar setiap interaksi terasa natural, membantu brand tampil kredibel, dan mendorong pengunjung mengambil tindakan.",
    spotlightBio:
      "Nadia percaya desain yang baik itu bukan cuma cantik, tapi membuat orang paham dan nyaman mengambil langkah berikutnya. Ia mengolah identitas brand menjadi tampilan website yang punya karakter, rapi di semua layar, dan terasa hidup lewat interaksi yang fungsional. Nadia juga menjaga agar visual tetap relevan dengan audiens masa kini tanpa mengorbankan kejelasan pesan bisnis—sehingga website terasa segar, profesional, dan tetap mudah dipakai.",
    workStyle: [
      "Rancang hierarki visual agar pesan utama cepat terbaca.",
      "Pakai motion secukupnya untuk memperjelas interaksi.",
      "Jaga konsistensi desain agar brand terasa utuh.",
    ],
    skills: [
      "UI/UX Architecture",
      "Design Systems",
      "Motion Direction",
      "Brand Translation",
      "Responsive Layout",
    ],
  },
  {
    name: "Mochamad Hifzhi Syaukani",
    initials: "HZ",
    role: "Co-Founder & Operations / Maintenance Lead",
    focus: "Kualitas, Rilis & Perawatan",
    tagline: "Menjaga proyek rapi, rilis aman, dan website tetap terawat.",
    accent: "#6366F1",
    chip: "#E0E7FF",
    photo: "/images/founder/hifzhi.jpeg",
    quote:
      "Banyak orang bisa bikin website selesai, tapi yang paling penting adalah siapa yang sigap saat website butuh diperbarui.",
    bio: "Bagas memastikan setiap proyek berjalan tertib dari brief, timeline, rilis, hingga perawatan. Ia mengawal quality assurance, pembaruan konten, dan respons maintenance agar website tetap aman, relevan, dan siap dipakai sehari-hari. Fokusnya adalah layanan yang sigap dan komunikasi yang jelas supaya klien merasa tenang setelah website diluncurkan.",
    spotlightBio:
      "Bagas adalah penjaga ritme tim. Ia memastikan kebutuhan klien diterjemahkan jadi rencana kerja yang jelas, deadline realistis, dan proses rilis yang aman. Setelah website live, Bagas tetap hadir lewat maintenance: cek error, update konten, backup, sampai perbaikan kecil yang sering dianggap sepele tapi penting. Buat klien, ini berarti ada orang yang benar-benar bisa dihubungi ketika website butuh perhatian.",
    workStyle: [
      "Komunikasi progres yang jelas dan tanpa jargon berlebihan.",
      "Quality check sebelum rilis agar minim kejutan.",
      "Respon maintenance yang sigap dan terdokumentasi.",
    ],
    skills: [
      "Project Delivery",
      "Website Maintenance",
      "Quality Assurance",
      "Uptime Monitoring",
      "Client Onboarding",
    ],
  },
];
