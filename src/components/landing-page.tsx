import {
  ArrowRight,
  Boxes,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Cog,
  Factory,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Phone,
  ScanLine,
  Send,
  Settings2,
  ShieldCheck,
  Truck,
  Warehouse,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import logoAsset from "@/assets/kien-tinh-transparent.png.asset.json";
import heroAsset from "@/assets/hero.webp.asset.json";
import warehouseAsset from "@/assets/warehouse.webp.asset.json";
import workshopAsset from "@/assets/workshop.webp.asset.json";
import storageAsset from "@/assets/storage.webp.asset.json";
import metalworkAsset from "@/assets/metalwork.webp.asset.json";
import technicalTeamAsset from "@/assets/technical-team.webp.asset.json";
import machineServiceAsset from "@/assets/machine-service.webp.asset.json";
import machineryAsset from "@/assets/machinery.webp.asset.json";

const navigation = [
  { label: "Giới thiệu", href: "#gioi-thieu" },
  { label: "Dịch vụ", href: "#dich-vu" },
  { label: "Năng lực", href: "#nang-luc" },
  { label: "Quy trình", href: "#quy-trinh" },
  { label: "Liên hệ", href: "#lien-he" },
];

const companyMapUrl = "https://maps.app.goo.gl/mow1RrBDa3NMYv5w5";

const stats = [
  { value: "120+", label: "Công trình phục vụ" },
  { value: "85+", label: "Đầu máy móc thiết bị" },
  { value: "350+", label: "Loại công cụ dụng cụ" },
  { value: "10+", label: "Năm kinh nghiệm" },
];

const services: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  number: string;
}> = [
  {
    icon: Boxes,
    title: "Cấp phát vật tư",
    description:
      "Chuẩn bị vật tư theo yêu cầu và tiến độ từng công trình. Kiểm soát số lượng, chủng loại rõ ràng khi xuất kho.",
    number: "01",
  },
  {
    icon: Cog,
    title: "Cấp phát CCDC & máy móc",
    description:
      "Quản lý công cụ, dụng cụ và thiết bị theo mã riêng. Bàn giao đúng nhu cầu, theo dõi suốt quá trình sử dụng.",
    number: "02",
  },
  {
    icon: Settings2,
    title: "Gia công cơ khí",
    description:
      "Gia công các chi tiết, kết cấu phục vụ thi công tại xưởng. Đáp ứng yêu cầu kỹ thuật và kích thước thực tế.",
    number: "03",
  },
  {
    icon: Wrench,
    title: "Sửa chữa & bảo dưỡng",
    description:
      "Kiểm tra, sửa chữa và bảo dưỡng thiết bị định kỳ hoặc đột xuất. Hỗ trợ kỹ thuật tận nơi khi công trình cần.",
    number: "04",
  },
];

const capabilities = [
  {
    icon: ScanLine,
    title: "Quản lý kho bằng phần mềm riêng",
    text: "Dữ liệu xuất, nhập và tồn kho được cập nhật tập trung, thuận tiện tra cứu.",
  },
  {
    icon: ClipboardCheck,
    title: "Theo dõi thiết bị theo mã và công trình",
    text: "Từng máy được gắn mã quản lý, ghi nhận vị trí và lịch sử luân chuyển.",
  },
  {
    icon: PackageCheck,
    title: "Kiểm kê định kỳ, minh bạch",
    text: "Đối chiếu số lượng và tình trạng tài sản thường xuyên, hạn chế thất thoát.",
  },
  {
    icon: ShieldCheck,
    title: "Đội ngũ kỹ thuật lành nghề",
    text: "Tiếp nhận, kiểm tra và xử lý yêu cầu sửa chữa với quy trình rõ ràng.",
  },
];

const processSteps = [
  {
    title: "Công trình gửi yêu cầu",
    text: "Ghi nhận chủng loại, số lượng và thời điểm cần vật tư hoặc thiết bị.",
  },
  {
    title: "Nhà máy duyệt & xuất kho",
    text: "Kiểm tra tồn kho, đối chiếu yêu cầu và chuẩn bị đầy đủ trước khi xuất.",
  },
  {
    title: "Giao nhận tại công trình",
    text: "Vận chuyển, bàn giao và xác nhận số lượng, tình trạng giữa hai bên.",
  },
  {
    title: "Thu hồi, kiểm tra, sửa chữa",
    text: "Tiếp nhận lại, kiểm kê và bảo dưỡng để thiết bị sẵn sàng cho lần sử dụng tiếp theo.",
  },
];

const gallery = [
  {
    image: workshopAsset.url,
    title: "Khu vực gia công",
    subtitle: "Không gian xưởng kỹ thuật",
  },
  {
    image: storageAsset.url,
    title: "Kho lưu trữ",
    subtitle: "Sắp xếp theo khu vực và chủng loại",
  },
  {
    image: metalworkAsset.url,
    title: "Gia công kim loại",
    subtitle: "Xử lý chi tiết theo yêu cầu",
  },
  {
    image: technicalTeamAsset.url,
    title: "Chuẩn bị kỹ thuật",
    subtitle: "Đối chiếu bản vẽ và yêu cầu",
  },
  {
    image: machineServiceAsset.url,
    title: "Kiểm tra thiết bị",
    subtitle: "Sửa chữa và bảo dưỡng chi tiết",
  },
  {
    image: machineryAsset.url,
    title: "Phục vụ công trình",
    subtitle: "Đồng hành cùng tiến độ thi công",
  },
];

function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-0.5 w-7 bg-accent" />
        <p className="text-xs font-bold tracking-[0.18em] text-secondary uppercase">{eyebrow}</p>
      </div>
      <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-primary text-balance sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#trang-chu"
      onClick={(event) => {
        event.preventDefault();
        scrollToSection("#trang-chu");
      }}
      className={`flex w-fit shrink-0 items-center gap-3 ${footer ? "footer-brand" : ""}`}
      aria-label="Kiến Tính — về đầu trang"
    >
      <img
        src={logoAsset.url}
        alt="Logo Kiến Tính"
        width="171"
        height="100"
        className={footer ? "footer-logo h-14 w-auto" : "h-12 w-auto sm:h-14"}
      />
      {footer ? (
        <span className="hidden border-l border-primary-foreground/25 pl-3 text-xs leading-5 font-bold text-primary-foreground sm:block">
          CÔNG TY TNHH TMDV
          <br />
          KIẾN TÍNH
        </span>
      ) : null}
    </a>
  );
}

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      {ready ? (
        <span data-testid="page-ready" className="sr-only">
          Trang đã sẵn sàng
        </span>
      ) : null}

      <header className="site-header sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Điều hướng chính">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-sm font-semibold text-foreground transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-primary hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#lien-he"
            className="hidden items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-extrabold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            Liên hệ ngay
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-primary lg:hidden"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen ? (
          <nav
            className="border-t border-border bg-background px-5 py-4 shadow-lg lg:hidden"
            aria-label="Điều hướng trên điện thoại"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border/70 py-3.5 text-sm font-semibold text-foreground last:border-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#lien-he"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-extrabold text-accent-foreground"
              >
                Liên hệ ngay <ArrowRight className="size-4" />
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main>
        <section
          id="trang-chu"
          className="hero-section relative isolate flex min-h-[690px] items-center overflow-hidden bg-primary"
        >
          <img
            src={heroAsset.url}
            alt="Công nhân và thiết bị tại công trình xây dựng"
            width="1600"
            height="1060"
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover object-center"
          />
          <div className="hero-overlay absolute inset-0 -z-10" />
          <div className="absolute top-0 right-0 -z-10 hidden h-full w-1/3 border-l border-primary-foreground/10 lg:block" />
          <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2 text-xs font-bold tracking-[0.14em] text-primary-foreground uppercase backdrop-blur-sm">
                <Factory className="size-4 text-accent" aria-hidden="true" />
                Nhà máy Kiến Tính
              </div>
              <h1 className="text-4xl leading-[1.15] font-extrabold tracking-tight text-primary-foreground text-balance sm:text-5xl lg:text-[3.7rem]">
                Vững nguồn lực.
                <br />
                <span className="text-accent">Bền công trình.</span>
              </h1>
              <div className="mt-7 h-1.5 w-24 rounded-full bg-accent" />
              <p className="mt-7 max-w-2xl text-lg leading-8 text-primary-foreground/85 sm:text-xl">
                Cấp phát vật tư, công cụ dụng cụ và gia công sửa chữa kỹ thuật — nhanh chóng, chính
                xác, minh bạch từ kho trung tâm đến hiện trường.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#dich-vu"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 font-extrabold text-accent-foreground shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Xem dịch vụ <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#lien-he"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary-foreground/45 bg-primary-foreground/5 px-7 py-3.5 font-bold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/15"
                >
                  Liên hệ <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="absolute right-8 bottom-8 hidden items-center gap-3 text-xs font-semibold tracking-wider text-primary-foreground/70 uppercase md:flex">
            <span className="h-px w-10 bg-accent" />
            Vững nguồn lực · Bền công trình
          </div>
        </section>

        <section aria-label="Số liệu minh họa" className="relative z-10 bg-background">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="-mt-10 rounded-xl border border-border bg-card px-6 py-7 shadow-xl shadow-primary/8 sm:px-8 lg:-mt-12">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-border pb-4">
                <p className="text-sm font-bold text-primary">Năng lực vận hành</p>
                <p className="text-xs text-muted-foreground italic">* Số liệu minh họa</p>
              </div>
              <div className="grid grid-cols-2 gap-y-7 lg:grid-cols-4">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`px-3 text-center sm:px-6 ${index > 0 ? "lg:border-l lg:border-border" : ""} ${index % 2 === 1 ? "border-l border-border" : ""}`}
                  >
                    <p className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs leading-5 font-semibold text-muted-foreground sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="gioi-thieu" className="scroll-mt-24 py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
            <Reveal className="relative order-2 lg:order-1">
              <div className="absolute -top-5 -left-5 -z-10 h-36 w-36 rounded-xl bg-surface-teal" />
              <div className="absolute -right-4 -bottom-4 -z-10 h-44 w-44 rounded-xl bg-surface-green" />
              <img
                src={warehouseAsset.url}
                alt="Kho vật tư được sắp xếp theo khu vực"
                width="1200"
                height="800"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl object-cover shadow-2xl shadow-primary/12"
              />
              <div className="absolute right-4 bottom-4 max-w-[240px] rounded-lg border-l-4 border-accent bg-background p-4 shadow-xl sm:right-7 sm:bottom-7 sm:p-5">
                <Warehouse className="mb-2 size-6 text-secondary" aria-hidden="true" />
                <p className="font-extrabold text-primary">Kho trung tâm Kiến Tính</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Quản lý tập trung · Cấp phát chủ động
                </p>
              </div>
            </Reveal>
            <Reveal className="order-1 lg:order-2" delay={100}>
              <SectionHeading
                eyebrow="Giới thiệu nhà máy"
                title="Trung tâm điều phối nguồn lực cho mọi công trình"
              />
              <p className="mt-6 leading-7 text-muted-foreground">
                Nhà máy Kiến Tính là kho trung tâm của Công ty TNHH Thương mại Dịch vụ Kiến Tính,
                quản lý và cấp phát máy móc, vật tư, công cụ dụng cụ cho các công trình. Xưởng gia
                công và sửa chữa kỹ thuật luôn sẵn sàng hỗ trợ khi cần.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Quản lý chặt chẽ",
                    text: "Rõ ràng từ danh mục đến tình trạng tài sản.",
                  },
                  {
                    icon: Clock3,
                    title: "Cấp phát kịp thời",
                    text: "Chủ động chuẩn bị theo nhu cầu và tiến độ.",
                  },
                  {
                    icon: Wrench,
                    title: "Sửa chữa tận nơi",
                    text: "Hỗ trợ kỹ thuật nhanh tại công trình.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-lg border border-transparent p-3 transition-colors hover:border-border hover:bg-surface-green/55"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-green text-primary">
                      <item.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-extrabold text-primary">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="dich-vu" className="scroll-mt-20 bg-surface-green py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <SectionHeading
                eyebrow="Dịch vụ trọng tâm"
                title="Giải pháp đồng bộ từ kho đến công trình"
                description="Đáp ứng nhu cầu vật tư, thiết bị và kỹ thuật với quy trình phối hợp rõ ràng, giúp công trình vận hành liên tục."
                align="center"
              />
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 80}>
                  <article className="service-card group relative h-full overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-xl hover:shadow-primary/8 sm:p-7">
                    <div className="flex items-start justify-between">
                      <span className="flex size-13 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors group-hover:bg-secondary">
                        <service.icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="text-3xl font-extrabold text-border transition-colors group-hover:text-accent">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-7 min-h-14 text-lg leading-7 font-extrabold text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-6 h-1 w-10 rounded-full bg-accent transition-all group-hover:w-16" />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="nang-luc" className="scroll-mt-20 py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
            <Reveal>
              <SectionHeading
                eyebrow="Năng lực quản lý"
                title="Kiểm soát từng thiết bị, rõ từng công đoạn"
                description="Kết hợp nền tảng quản lý số hóa với kinh nghiệm vận hành thực tế để nguồn lực luôn được theo dõi và sử dụng hiệu quả."
              />
              <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-border bg-surface-teal px-4 py-3">
                <CheckCircle2 className="size-5 shrink-0 text-secondary" aria-hidden="true" />
                <span className="text-sm font-bold text-primary">
                  Minh bạch trong từng lần xuất — nhập
                </span>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <Reveal key={capability.title} delay={index * 70}>
                  <article className="h-full rounded-xl border border-border bg-card p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <capability.icon
                        className="size-7 text-secondary"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span className="flex size-6 items-center justify-center rounded-full bg-surface-green text-primary">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 text-base leading-6 font-extrabold text-primary">
                      {capability.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {capability.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="quy-trinh"
          className="scroll-mt-20 bg-primary py-24 text-primary-foreground sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <div className="flex items-center justify-center gap-3">
                  <span className="h-0.5 w-7 bg-accent" />
                  <p className="text-xs font-bold tracking-[0.18em] text-info uppercase">
                    Quy trình cấp phát
                  </p>
                  <span className="h-0.5 w-7 bg-accent" />
                </div>
                <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem]">
                  Bốn bước phối hợp, một đầu mối rõ ràng
                </h2>
                <p className="mt-5 leading-7 text-primary-foreground/75">
                  Mỗi yêu cầu được ghi nhận và theo dõi xuyên suốt, từ khi tiếp nhận đến khi thiết
                  bị trở về kho.
                </p>
              </div>
            </Reveal>
            <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <div className="absolute top-8 right-[12.5%] left-[12.5%] hidden border-t border-dashed border-primary-foreground/25 lg:block" />
              {processSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 90} className="relative">
                  <article className="h-full rounded-xl border border-primary-foreground/15 bg-primary-foreground/7 p-6 backdrop-blur-sm">
                    <div className="relative z-10 flex size-16 items-center justify-center rounded-full border-4 border-primary bg-accent text-xl font-extrabold text-accent-foreground shadow-lg">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-6 min-h-14 text-lg leading-7 font-extrabold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-primary-foreground/70">{step.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 text-center">
              <a
                href="#lien-he"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-extrabold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                Trao đổi nhu cầu của công trình <ArrowRight className="size-4" />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="hinh-anh" className="scroll-mt-20 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <SectionHeading
                  eyebrow="Hình ảnh hoạt động"
                  title="Không gian làm việc & thiết bị"
                  description="Hình ảnh minh họa cho các hoạt động lưu trữ, gia công và hỗ trợ kỹ thuật tại nhà máy."
                />
                <span className="shrink-0 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Ảnh minh họa · Unsplash
                </span>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) * 70}>
                  <figure className="group relative overflow-hidden rounded-xl bg-primary shadow-sm">
                    <img
                      src={item.image}
                      alt={`${item.title} — ảnh minh họa`}
                      width="1200"
                      height="800"
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/10 to-transparent" />
                    <figcaption className="absolute right-0 bottom-0 left-0 p-5 text-primary-foreground">
                      <div className="mb-3 h-0.5 w-9 bg-accent" />
                      <h3 className="text-lg font-extrabold">{item.title}</h3>
                      <p className="mt-1 text-sm text-primary-foreground/75">{item.subtitle}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="lien-he" className="scroll-mt-20 bg-surface-teal py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <Reveal>
              <SectionHeading
                eyebrow="Liên hệ với Kiến Tính"
                title="Cùng chuẩn bị nguồn lực cho công trình"
                description="Để lại thông tin và nhu cầu của bạn. Biểu mẫu dưới đây là bản trình diễn, chỉ hiển thị xác nhận và chưa gửi dữ liệu đi."
                align="center"
              />
            </Reveal>
            <div className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-primary/8 lg:grid-cols-[0.85fr_1.15fr]">
              <Reveal className="bg-primary p-7 text-primary-foreground sm:p-10">
                <p className="text-xs font-bold tracking-[0.16em] text-info uppercase">
                  Thông tin liên hệ
                </p>
                <h3 className="mt-4 text-2xl leading-8 font-extrabold">
                  Công ty TNHH Thương mại Dịch vụ Kiến Tính
                </h3>
                <p className="mt-4 text-sm leading-6 text-primary-foreground/70">
                  Nhà máy Kiến Tính sẵn sàng tiếp nhận nhu cầu cấp phát, gia công và hỗ trợ kỹ thuật
                  cho công trình của bạn.
                </p>
                <div className="mt-9 space-y-6">
                  {[
                    { icon: MapPin, label: "Địa chỉ" },
                    { icon: Phone, label: "Điện thoại" },
                    { icon: Mail, label: "Email" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10 text-accent">
                        <item.icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-primary-foreground/60">{item.label}</p>
                        {item.label === "Địa chỉ" ? (
                          <a
                            href={companyMapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-2 font-bold text-primary-foreground underline decoration-primary-foreground/40 underline-offset-4 hover:text-accent"
                          >
                            Xem vị trí trên Google Maps{" "}
                            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <p className="mt-1 font-bold">Đang cập nhật</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10 border-t border-primary-foreground/15 pt-6">
                  <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                    <Clock3 className="size-4 text-accent" />
                    <span>Thông tin giờ làm việc đang cập nhật</span>
                  </div>
                </div>
              </Reveal>

              <Reveal className="p-7 sm:p-10" delay={80}>
                {submitted ? (
                  <div
                    role="status"
                    className="flex h-full min-h-[390px] flex-col items-center justify-center text-center"
                  >
                    <span className="flex size-20 items-center justify-center rounded-full bg-surface-green text-secondary">
                      <CheckCircle2 className="size-10" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-2xl font-extrabold text-primary">
                      Cảm ơn bạn đã liên hệ!
                    </h3>
                    <p className="mt-3 max-w-md leading-7 text-muted-foreground">
                      Yêu cầu đã được ghi nhận trong bản trình diễn. Chưa có dữ liệu nào được gửi
                      hoặc lưu trữ.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 rounded-md border border-primary px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-surface-green"
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-7">
                      <h3 className="text-xl font-extrabold text-primary">Gửi yêu cầu tư vấn</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Vui lòng điền đầy đủ các thông tin bên dưới.
                      </p>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-sm font-bold text-foreground">
                        Họ tên <span className="text-secondary">*</span>
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          required
                          placeholder="Nhập họ và tên"
                          className="mt-2 h-12 w-full rounded-md border border-input bg-background px-4 font-normal outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:ring-3 focus:ring-ring/25 focus:border-secondary"
                        />
                      </label>
                      <label className="block text-sm font-bold text-foreground">
                        Số điện thoại <span className="text-secondary">*</span>
                        <input
                          type="tel"
                          name="phone"
                          autoComplete="tel"
                          required
                          placeholder="Nhập số điện thoại"
                          className="mt-2 h-12 w-full rounded-md border border-input bg-background px-4 font-normal outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:ring-3 focus:ring-ring/25 focus:border-secondary"
                        />
                      </label>
                    </div>
                    <label className="mt-5 block text-sm font-bold text-foreground">
                      Nội dung <span className="text-secondary">*</span>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Mô tả vật tư, thiết bị hoặc yêu cầu kỹ thuật bạn cần..."
                        className="mt-2 w-full resize-none rounded-md border border-input bg-background px-4 py-3 font-normal outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:ring-3 focus:ring-ring/25 focus:border-secondary"
                      />
                    </label>
                    <button
                      type="submit"
                      className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-extrabold text-primary-foreground shadow-md transition-colors hover:bg-secondary sm:w-auto"
                    >
                      Gửi yêu cầu <Send className="size-4" aria-hidden="true" />
                    </button>
                    <p className="mt-4 text-xs leading-5 text-muted-foreground">
                      Bản mẫu không có chức năng gửi hoặc lưu trữ thông tin.
                    </p>
                  </form>
                )}
              </Reveal>
            </div>

            <Reveal className="mt-6">
              <div className="location-card relative overflow-hidden rounded-2xl border border-border bg-background p-7 sm:p-10">
                <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-5">
                    <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-surface-green text-primary">
                      <MapPin className="size-7" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                        Vị trí công ty
                      </p>
                      <h3 className="mt-2 text-xl font-extrabold text-primary">
                        Nhà máy Kiến Tính
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Mở vị trí chính xác và tìm đường đến nhà máy trên Google Maps.
                      </p>
                    </div>
                  </div>
                  <a
                    href={companyMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-secondary"
                  >
                    Chỉ đường đến nhà máy <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
            <div>
              <Logo footer />
              <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/70">
                Công ty TNHH Thương mại Dịch vụ Kiến Tính — đồng hành cùng công trình bằng năng lực
                cấp phát và kỹ thuật tin cậy.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-extrabold tracking-wider text-accent uppercase">
                Liên kết nhanh
              </h2>
              <nav
                className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1"
                aria-label="Liên kết chân trang"
              >
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="w-fit text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <h2 className="text-sm font-extrabold tracking-wider text-accent uppercase">
                Lĩnh vực hoạt động
              </h2>
              <div className="mt-5 space-y-3 text-sm text-primary-foreground/75">
                <p className="flex items-center gap-2">
                  <Truck className="size-4 shrink-0 text-info" /> Cấp phát vật tư và thiết bị
                </p>
                <p className="flex items-center gap-2">
                  <Factory className="size-4 shrink-0 text-info" /> Gia công cơ khí
                </p>
                <p className="flex items-center gap-2">
                  <Wrench className="size-4 shrink-0 text-info" /> Sửa chữa, bảo dưỡng kỹ thuật
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Công ty TNHH TMDV Kiến Tính</p>
            <p>Vững nguồn lực · Bền công trình</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
