export type AdminSectionId =
  | "ringkasan"
  | "pesanan"
  | "kanban"
  | "paket"
  | "estimator"
  | "template"
  | "artikel"
  | "event"
  | "portofolio"
  | "tim"
  | "keuangan"
  | "maintenance";

export type PaymentStatus = "Belum Bayar" | "DP" | "Lunas" | "Selesai";

export type AdminOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  company: string;
  phone: string;
  email: string;
  packageId: string;
  packageName: string;
  amount: number;
  paymentStatus: PaymentStatus;
  notes: string;
  createdAt: string;
};

export type KanbanStatus = "Backlog" | "Dikerjakan" | "Review" | "Selesai";
export type TaskPriority = "Rendah" | "Sedang" | "Tinggi";

export type KanbanTask = {
  id: string;
  title: string;
  client: string;
  assignee: string;
  priority: TaskPriority;
  status: KanbanStatus;
  dueDate: string;
  loggedMinutes: number;
};

export type AdminTemplate = {
  id: string;
  name: string;
  category: "Landing Page" | "Company Profile" | "Katalog" | "Web App";
  stack: string;
  status: "Siap Pakai" | "Draft";
  previewUrl: string;
  updatedAt: string;
};

export type AdminArticle = {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  status: "Tayang" | "Draft";
  updatedAt: string;
};

export type AdminEvent = {
  id: string;
  title: string;
  type: "Rilis Klien" | "Meeting" | "Maintenance" | "Internal";
  date: string;
  time: string;
  status: "Terjadwal" | "Selesai";
  notes: string;
};

export type AdminPortfolio = {
  id: string;
  title: string;
  client: string;
  category: string;
  liveUrl: string;
  status: "Tayang" | "Draft";
  year: string;
};

export type EditablePackage = {
  id: string;
  name: string;
  priceLabel: string;
  priceValue: number;
  billing: string;
  estimate: string;
  active: boolean;
  features: string[];
};

export type MaintenanceSite = {
  id: string;
  siteName: string;
  domain: string;
  owner: string;
  plan: string;
  status: "Normal" | "Perlu Cek" | "Perbaikan";
  lastBackup: string;
  sslExpiry: string;
};

export type EstimatorPricingType = "fixed" | "per_unit" | "monthly";

export type EstimatorBase = {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  active: boolean;
};

export type EstimatorComponent = {
  id: string;
  name: string;
  category: string;
  description?: string;
  pricingType: EstimatorPricingType;
  price: number;
  unitLabel?: string;
  minQty?: number;
  maxQty?: number;
  defaultQty?: number;
  active: boolean;
};

export type EstimatorConfig = {
  bases: EstimatorBase[];
  components: EstimatorComponent[];
  disclaimer?: string;
};

export type LoginAttemptRecord = {
  count: number;
  blockedUntil: number | null;
};

export type AdminState = {
  orders: AdminOrder[];
  tasks: KanbanTask[];
  templates: AdminTemplate[];
  articles: AdminArticle[];
  events: AdminEvent[];
  portfolio: AdminPortfolio[];
  packages: EditablePackage[];
  estimator: EstimatorConfig;
  maintenance: MaintenanceSite[];
  securityAttempts: Record<string, LoginAttemptRecord>;
};

export type AdminSession = {
  username: string;
  displayName: string;
  role: string;
  loggedInAt: string;
};
