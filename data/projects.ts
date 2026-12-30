export type Project = {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "DC Constant-Current Supply",
    subtitle: "2026 SEU Electronic Design Contest",
    description:
      "基于 STM32G474 的可编程直流恒流电源 包含完整固件 硬件资料与工程文档",
    tags: ["STM32", "Power Electronics", "Firmware"],
    href: "https://github.com/luoxianshengluo394-max/seu-2026-dc-constant-current-supply",
  },
  {
    index: "02",
    title: "AC Power Supply",
    subtitle: "Electronics Contest Training I",
    description:
      "交流电源训练工程 涵盖 STM32G474 控制固件 STM32H723 显示端与台架记录",
    tags: ["STM32", "Power Electronics", "Firmware"],
    href: "https://github.com/luoxianshengluo394-max/seu-2026-training-1-ac-power-supply",
  },
  {
    index: "03",
    title: "Energy Feedback Converter",
    subtitle: "Electronics Contest Training II",
    description:
      "三相逆变与能量回馈实验平台 包含有源整流控制固件和实验资料",
    tags: ["STM32", "Power Electronics", "Firmware"],
    href: "https://github.com/luoxianshengluo394-max/seu-2026-training-2-energy-feedback-converter",
  },
  {
    index: "04",
    title: "Single-Phase APF",
    subtitle: "Electronics Contest Training III",
    description:
      "单相有源电力滤波器 包含谐波分析 闭环补偿 CAN 遥测和显示端固件",
    tags: ["STM32", "Power Electronics", "Firmware"],
    href: "https://github.com/luoxianshengluo394-max/seu-2026-training-3-single-phase-apf",
  },
  {
    index: "05",
    title: "Wearable Fall Detection",
    subtitle: "AI for Social Good Challenge 2026 Champion",
    description:
      "融合 nRF52840 Sense TinyML BLE Python 仪表盘与可打印外壳的穿戴式跌倒检测系统",
    tags: ["nRF52", "Edge AI", "Firmware"],
    href: "https://github.com/luoxianshengluo394-max/ai-for-social-good-2026-fall-detection",
    featured: true,
  },
  {
    index: "06",
    title: "Dual-Stage AC-AC Converter",
    subtitle: "2026 SEU Provincial Electronics Design Contest · Second Prize",
    description:
      "基于双 STM32G474 的单相有源整流 PFC 与三相 SVPWM 逆变系统 包含固件 硬件资料与可烧录发布镜像",
    tags: ["STM32", "Power Electronics", "Firmware"],
    href: "https://github.com/luoxianshengluo394-max/seu-2026-provincial-ac-ac-converter",
  },
  {
    index: "07",
    title: "10×20 Tactile Pressure Array",
    subtitle: "STM32G431 · CAN · Windows Heatmap",
    description:
      "STM32G431 驱动的 10×20 电阻式压力阵列，支持 50 Hz CAN 传输、OLED 状态显示和 Windows 热力图上位机。",
    tags: ["STM32G431", "CAN", "Tactile Sensor"],
    href: "https://github.com/luoxianshengluo394-max/stm32g431-tactile-pressure-array",
  },
  {
    index: "08",
    title: "Ubuntu Remote Desktop",
    subtitle: "Ubuntu 24.04 · X11 · Android",
    description:
      "用安卓手机远程操作 Ubuntu 电脑的当前桌面，支持 IPv6 直连、SSH 中继和整句中文输入。",
    tags: ["TigerVNC", "EasyTier", "AVNC"],
    href: "https://github.com/luoxianshengluo394-max/ubuntu-android-remote",
  },
];
