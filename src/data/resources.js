// 学习资源库
// 说明：B 站条目统一使用官方搜索链接（关键词已调好），点开即是当前最新的相关视频列表，
// 不会因为某个视频被下架而失效；文档/工具条目均为真实可访问的官方或社区站点。

const bili = (kw) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(kw)}`

export const kinds = [
  { id: 'all', label: '全部' },
  { id: 'bilibili', label: 'B 站视频' },
  { id: 'doc', label: '官方文档' },
  { id: 'lab', label: '靶场 / 练习' },
  { id: 'tool', label: '工具' },
  { id: 'blog', label: '社区 / 博客' },
  { id: 'law', label: '法规 / 标准' }
]

export const stageFilters = [
  { id: 'all', label: '不限赛段' },
  { id: 's1', label: '阶段一 · 网络与设备' },
  { id: 's2', label: '阶段二 · 应急与取证' },
  { id: 's3', label: '阶段三 · 渗透与理论' },
  { id: 'base', label: '公共基础' }
]

export const resources = [
  // ---------- 阶段一：网络平台搭建与设备防护 ----------
  {
    id: 'r101',
    title: 'eNSP 从安装到第一个实验',
    kind: 'bilibili',
    stage: 's1',
    tags: ['eNSP', '环境搭建', '入门'],
    desc: '先把模拟器跑起来：安装 VirtualBox + eNSP、导入设备包、注册设备、连通性测试。装不上的坑基本都在 VirtualBox 版本和网卡上。',
    url: bili('eNSP 安装 教程 华为 模拟器')
  },
  {
    id: 'r102',
    title: 'VLAN / Trunk / 三层交换 实验课',
    kind: 'bilibili',
    stage: 's1',
    tags: ['VLAN', 'Trunk', 'SVI'],
    desc: '赛项第一阶段的地基。access、trunk、hybrid 三种接口类型讲透，配合单臂路由与 SVI 两种网关方案做对比实验。',
    url: bili('VLAN Trunk 三层交换 配置 实验 教程')
  },
  {
    id: 'r103',
    title: 'STP / RSTP / 链路聚合 / VRRP 冗余组网',
    kind: 'bilibili',
    stage: 's1',
    tags: ['STP', '链路聚合', 'VRRP'],
    desc: '双核心冗余是综合题的常客：根桥选举、边缘端口、LACP 聚合、VRRP 抢占与上行跟踪，一套实验串起来。',
    url: bili('VRRP 链路聚合 STP 配置 实验')
  },
  {
    id: 'r104',
    title: 'OSPF 多区域与路由重分发',
    kind: 'bilibili',
    stage: 's1',
    tags: ['OSPF', '路由', '重分发'],
    desc: '从单区域到多区域、ABR/ASBR、区域间汇总、默认路由下发、路由重分发与过滤，按「能排错」的标准去学。',
    url: bili('OSPF 多区域 配置 实验 路由重分发')
  },
  {
    id: 'r105',
    title: '防火墙安全策略与 NAT 全流程',
    kind: 'bilibili',
    stage: 's1',
    tags: ['防火墙', '安全策略', 'NAT'],
    desc: '阶段一 250 分的大头。安全区域划分、策略五元组、源 NAT / NAT Server、策略与 NAT 的先后顺序、会话表排查。',
    url: bili('防火墙 安全策略 NAT 配置 华为 USG')
  },
  {
    id: 'r106',
    title: 'IPSec VPN 站点到站点配置与排错',
    kind: 'bilibili',
    stage: 's1',
    tags: ['VPN', 'IPSec', 'IKE'],
    desc: '阶段一、二阶段协商参数、感兴趣流镜像问题、NAT 穿越，配完必须抓包看到 ESP 才算真通。',
    url: bili('IPSec VPN 配置 实验 排错')
  },
  {
    id: 'r107',
    title: 'WAF 与上网行为管理实战配置',
    kind: 'bilibili',
    stage: 's1',
    tags: ['WAF', '上网行为管理', '流控'],
    desc: '站点接入、防护策略、CC 防护、URL 过滤、应用控制与带宽管理。注意「防得住又不误杀」是评分点。',
    url: bili('WAF 配置 上网行为管理 带宽管理 教程')
  },
  {
    id: 'r108',
    title: '华为企业业务支持中心（产品文档与命令参考）',
    kind: 'doc',
    stage: 's1',
    tags: ['官方文档', '命令参考', '华为'],
    desc: '赛场设备以实际品牌为准，考前把对应品牌的手册翻熟：命令语法、典型配置、排错命令都在这里，比看视频准。',
    url: 'https://support.huawei.com/enterprise/zh/index.html'
  },
  {
    id: 'r109',
    title: '华为人才在线 · 数通与安全认证课程',
    kind: 'doc',
    stage: 's1',
    tags: ['课程', '认证', 'HCIA'],
    desc: 'HCIA-Datacom / HCIA-Security 的知识大纲与赛项第一阶段高度重合，可当作系统化补齐理论的主线。',
    url: 'https://e.huawei.com/cn/talent/'
  },
  {
    id: 'r110',
    title: 'Wireshark 官方用户手册',
    kind: 'doc',
    stage: 's1',
    tags: ['抓包', '协议分析'],
    desc: '验证「到底通没通」的终极手段：过滤器语法、跟踪 TCP 流、TLS 握手、导出对象。阶段一、二都会用到。',
    url: 'https://www.wireshark.org/docs/'
  },

  // ---------- 阶段二：应急响应 / 取证 / 应用安全 ----------
  {
    id: 'r201',
    title: 'Linux 应急响应排查思路（入侵痕迹）',
    kind: 'bilibili',
    stage: 's2',
    tags: ['应急响应', 'Linux', '排查'],
    desc: '账号、日志、进程、网络连接、计划任务、SUID 六条线走一遍，配合真实被黑机器演示，最贴近赛题场景。',
    url: bili('Linux 应急响应 排查 入侵 痕迹')
  },
  {
    id: 'r202',
    title: 'Windows 应急响应与事件日志分析',
    kind: 'bilibili',
    stage: 's2',
    tags: ['应急响应', 'Windows', '事件日志'],
    desc: '4624/4625/4672/4720/7045 这些 ID 必须形成条件反射；再配合注册表、服务、计划任务三类持久化点。',
    url: bili('Windows 应急响应 事件日志 分析 排查')
  },
  {
    id: 'r203',
    title: 'WebShell 查杀与冰蝎哥斯拉流量特征',
    kind: 'bilibili',
    stage: 's2',
    tags: ['WebShell', '流量特征', 'WAF'],
    desc: '一句话木马、冰蝎、哥斯拉的静态特征与流量特征，学会从 access.log 和 WAF 告警里把攻击链挖出来。',
    url: bili('WebShell 查杀 冰蝎 哥斯拉 流量特征')
  },
  {
    id: 'r204',
    title: 'Volatility 内存取证完整流程',
    kind: 'bilibili',
    stage: 's2',
    tags: ['内存取证', 'Volatility'],
    desc: 'imageinfo → pslist/pstree → cmdline/cmdscan → netscan → malfind → dumpfiles，一套下来赛题大半问题都能答。',
    url: bili('Volatility 内存取证 教程 实战')
  },
  {
    id: 'r205',
    title: 'Volatility 3 官方仓库与文档',
    kind: 'tool',
    stage: 's2',
    tags: ['Volatility', '工具', '内存取证'],
    desc: 'Volatility 2 与 3 命令差异很大，赛场装哪版就用哪版。仓库里附符号表下载与插件说明。',
    url: 'https://github.com/volatilityfoundation/volatility3'
  },
  {
    id: 'r206',
    title: 'Autopsy 数字取证实操',
    kind: 'bilibili',
    stage: 's2',
    tags: ['取证', 'Autopsy', '镜像'],
    desc: '镜像加载、Ingest 模块、关键字检索、已删除文件恢复、时间线视图，赛项「计算机单机取证」的主工具。',
    url: bili('Autopsy 取证 教程 镜像 分析')
  },
  {
    id: 'r207',
    title: 'Autopsy 官方培训与文档',
    kind: 'doc',
    stage: 's2',
    tags: ['官方文档', '取证'],
    desc: '官方培训材料与用户手册，Ingest 模块参数、报告导出、命令行工具（TSK）用法都在这里。',
    url: 'https://www.autopsy.com/support/training/'
  },
  {
    id: 'r208',
    title: 'CTF 流量分析题套路（Wireshark + tshark）',
    kind: 'bilibili',
    stage: 's2',
    tags: ['流量分析', 'Wireshark', 'CTF'],
    desc: 'HTTP 对象导出、USB HID 键盘还原、DNS 隧道、ICMP 隐蔽信道——赛项取证与 CTF Misc 通用的四类考法。',
    url: bili('CTF 流量分析 Wireshark 教程 Misc')
  },
  {
    id: 'r209',
    title: 'CyberChef 在线编解码工作台',
    kind: 'tool',
    stage: 's2',
    tags: ['编码', '解码', '工具'],
    desc: 'Base64、Hex、URL、ROT、AES、隐写提取一把梭，取证题里把「看起来是乱码」变成明文的最快路径。',
    url: 'https://gchq.github.io/CyberChef/'
  },
  {
    id: 'r210',
    title: 'Android 逆向：jadx + apktool + Frida',
    kind: 'bilibili',
    stage: 's2',
    tags: ['Android', '逆向', 'Frida'],
    desc: '反编译看 Java 伪代码、看 Manifest 权限与导出组件、Hook 关键函数、绕过 SSL Pinning 抓包。',
    url: bili('Android 逆向 jadx apktool Frida 教程')
  },
  {
    id: 'r211',
    title: 'jadx 反编译工具',
    kind: 'tool',
    stage: 's2',
    tags: ['Android', '工具'],
    desc: '开箱即用的 dex → Java 反编译，支持全局搜索字符串，找 Flag 与接口地址效率最高。',
    url: 'https://github.com/skylot/jadx'
  },
  {
    id: 'r212',
    title: 'Frida 官方文档',
    kind: 'doc',
    stage: 's2',
    tags: ['Frida', 'Hook', 'Android'],
    desc: '动态插桩的标准工具，Hook Java 层与 Native 层、脱壳、绕过检测都要靠它。',
    url: 'https://frida.re/docs/home/'
  },
  {
    id: 'r213',
    title: '恶意样本分析入门（静态 + 动态）',
    kind: 'bilibili',
    stage: 's2',
    tags: ['样本分析', '逆向', 'IOC'],
    desc: '查壳、看导入表、IDA 找主逻辑、沙箱跑行为、输出 IOC。全程在隔离虚拟机快照里做。',
    url: bili('恶意样本分析 入门 逆向 IDA')
  },
  {
    id: 'r214',
    title: 'MITRE ATT&CK 知识库',
    kind: 'doc',
    stage: 's2',
    tags: ['ATT&CK', '攻击链', '溯源'],
    desc: '写应急报告时用它对齐战术与技术编号（T1053 计划任务、T1543 服务…），报告立刻专业化。',
    url: 'https://attack.mitre.org/'
  },

  // ---------- 阶段三：渗透 / CTF / 理论 ----------
  {
    id: 'r301',
    title: 'CTF Wiki（中文）',
    kind: 'doc',
    stage: 's3',
    tags: ['CTF', '知识库', '全题型'],
    desc: 'Web、Misc、Crypto、Reverse、Pwn 全题型中文教程，从原理到 payload 都有，赛前反复刷。',
    url: 'https://ctf-wiki.org/'
  },
  {
    id: 'r302',
    title: 'CTF Web 入门到实战',
    kind: 'bilibili',
    stage: 's3',
    tags: ['CTF', 'Web', '入门'],
    desc: '按题型讲：源码泄露、SQL 注入、文件上传、PHP 反序列化、SSRF、JWT，每个题型配靶场练习。',
    url: bili('CTF Web 入门 教程 实战')
  },
  {
    id: 'r303',
    title: 'SQL 注入手工注入详解',
    kind: 'bilibili',
    stage: 's3',
    tags: ['SQL注入', 'Web'],
    desc: '联合查询、报错、布尔盲注、时间盲注、堆叠、宽字节，手工打一遍再用 sqlmap 复现，两种能力都要有。',
    url: bili('SQL注入 手工注入 教程 盲注')
  },
  {
    id: 'r304',
    title: 'PortSwigger Web Security Academy',
    kind: 'lab',
    stage: 's3',
    tags: ['Web', '靶场', '免费'],
    desc: '官方免费 Web 安全靶场，SQLi / XSS / SSRF / 反序列化 / 认证漏洞全有分级实验，比看视频扎实得多。',
    url: 'https://portswigger.net/web-security'
  },
  {
    id: 'r305',
    title: 'OWASP Top 10',
    kind: 'doc',
    stage: 's3',
    tags: ['OWASP', '标准', 'Web'],
    desc: 'Web 风险的行业共识清单，理论题与实践题的共同语言，每个条目要能说出原理、案例与防护。',
    url: 'https://owasp.org/www-project-top-ten/'
  },
  {
    id: 'r306',
    title: 'DVWA / sqli-labs / upload-labs 靶场',
    kind: 'lab',
    stage: 's3',
    tags: ['靶场', '练习', '本地'],
    desc: '三个本地靶场覆盖注入、上传、XSS、命令执行、文件包含，建议从 low 打到 impossible 并写笔记。',
    url: 'https://github.com/digininja/DVWA'
  },
  {
    id: 'r307',
    title: 'BUUCTF 在线靶场',
    kind: 'lab',
    stage: 's3',
    tags: ['CTF', '在线', '刷题'],
    desc: '国内常用的 CTF 题库平台，Web / Misc / Crypto / Reverse / Pwn 分类齐全，适合每天定量刷题。',
    url: 'https://buuoj.cn/'
  },
  {
    id: 'r308',
    title: 'VulnHub 靶机下载',
    kind: 'lab',
    stage: 's3',
    tags: ['靶机', '渗透', '综合'],
    desc: '下载虚拟机靶机做完整渗透演练：信息收集 → 拿 shell → 提权 → 找 Flag，最接近赛项第三阶段。',
    url: 'https://www.vulnhub.com/'
  },
  {
    id: 'r309',
    title: '内网渗透从零到一',
    kind: 'bilibili',
    stage: 's3',
    tags: ['内网', '横向', '代理'],
    desc: '不出网环境、代理隧道（frp/chisel/ew）、凭据窃取、域内信息收集与横向移动，团队赛拉开差距的部分。',
    url: bili('内网渗透 教程 从零到一 横向移动')
  },
  {
    id: 'r310',
    title: 'Linux / Windows 提权实战',
    kind: 'bilibili',
    stage: 's3',
    tags: ['提权', 'Linux', 'Windows'],
    desc: 'SUID、sudo 配置、计划任务、内核漏洞；Windows 的令牌特权、未引用服务路径、AlwaysInstallElevated。',
    url: bili('Linux 提权 Windows 提权 实战 教程')
  },
  {
    id: 'r311',
    title: 'GTFOBins',
    kind: 'doc',
    stage: 's3',
    tags: ['提权', 'Linux', '速查'],
    desc: 'SUID / sudo 可滥用的二进制速查表，赛场上直接搜命令拿提权姿势，比翻笔记快。',
    url: 'https://gtfobins.github.io/'
  },
  {
    id: 'r312',
    title: 'LOLBAS（Windows 原生程序滥用）',
    kind: 'doc',
    stage: 's3',
    tags: ['提权', 'Windows', '速查'],
    desc: 'Windows 自带程序被滥用执行、下载、绕过的技巧合集，白加黑与免杀分析也用得上。',
    url: 'https://lolbas-project.github.io/'
  },
  {
    id: 'r313',
    title: 'HackTricks 渗透百科',
    kind: 'doc',
    stage: 's3',
    tags: ['渗透', '百科', '速查'],
    desc: '覆盖 Web、内网、云、移动端的渗透知识库，遇到没见过的服务先来这里查攻击面。',
    url: 'https://book.hacktricks.wiki/'
  },
  {
    id: 'r314',
    title: 'PayloadsAllTheThings',
    kind: 'doc',
    stage: 's3',
    tags: ['Payload', '速查', '绕过'],
    desc: '各种注入、上传、绕过、反序列化 payload 合集，做题卡住时的高效参考。',
    url: 'https://github.com/swisskyrepo/PayloadsAllTheThings'
  },
  {
    id: 'r315',
    title: 'Kali Linux 官方文档',
    kind: 'doc',
    stage: 's3',
    tags: ['Kali', '工具', '官方'],
    desc: '工具分类说明与用法入口，配合 `kali-tools-*` 元包可以按方向精简安装。',
    url: 'https://www.kali.org/docs/'
  },
  {
    id: 'r316',
    title: 'Burp Suite 使用教程',
    kind: 'bilibili',
    stage: 's3',
    tags: ['Burp', '抓包', '改包'],
    desc: '代理配置、Repeater 改包、Intruder 爆破、插件（Logger、Autorize 越权检测），Web 题的核心工作台。',
    url: bili('Burp Suite 教程 使用 抓包 改包')
  },

  // ---------- 理论 / 法规 / 素养 ----------
  {
    id: 'r401',
    title: '网络安全等级保护 2.0 解读',
    kind: 'bilibili',
    stage: 's3',
    tags: ['等保2.0', '理论', '标准'],
    desc: '五大技术要求的框架、二级与三级的差异、定级备案测评流程，理论题的必考区。',
    url: bili('等级保护2.0 解读 等保 技术要求')
  },
  {
    id: 'r402',
    title: 'GB/T 22239-2019 信息安全技术 网络安全等级保护基本要求',
    kind: 'law',
    stage: 's3',
    tags: ['国家标准', '等保', '原文'],
    desc: '国家标准全文公开系统可在线查看原文，考试引用条款时以原文为准。',
    url: 'https://openstd.samr.gov.cn/bzgk/gb/index'
  },
  {
    id: 'r403',
    title: '国家法律法规数据库',
    kind: 'law',
    stage: 's3',
    tags: ['网络安全法', '数据安全法', '个人信息保护法'],
    desc: '查《网络安全法》《数据安全法》《个人信息保护法》《密码法》原文，法规题只认原文表述。',
    url: 'https://flk.npc.gov.cn/'
  },
  {
    id: 'r404',
    title: '网络安全法条文精讲',
    kind: 'bilibili',
    stage: 's3',
    tags: ['网络安全法', '理论', '法规'],
    desc: '重点条款：等级保护制度、日志留存六个月、关键信息基础设施、法律责任。配合案例记更牢。',
    url: bili('网络安全法 解读 条文 讲解')
  },
  {
    id: 'r405',
    title: '密码学基础（对称 / 非对称 / 哈希）',
    kind: 'bilibili',
    stage: 's3',
    tags: ['密码学', '理论'],
    desc: 'AES、RSA、哈希、数字签名与证书链，理论题与 CTF Crypto 题共用同一套基础。',
    url: bili('密码学 基础 对称加密 非对称 RSA 讲解')
  },
  {
    id: 'r406',
    title: 'SANS 安全速查海报',
    kind: 'doc',
    stage: 'base',
    tags: ['速查', '事件响应', '取证'],
    desc: '事件响应、日志分析、Windows 取证等速查表，打印出来贴墙或考前过一遍都合适。',
    url: 'https://www.sans.org/posters/'
  },
  {
    id: 'r407',
    title: 'FreeBuf / 安全客 / 先知社区',
    kind: 'blog',
    stage: 'base',
    tags: ['社区', '实战文章', '资讯'],
    desc: '国内安全社区，找「应急响应实战」「漏洞复现」「CTF WriteUp」类文章，比教材更新更快。',
    url: 'https://www.freebuf.com/'
  },
  {
    id: 'r408',
    title: '先知社区（阿里云安全）',
    kind: 'blog',
    stage: 'base',
    tags: ['社区', '漏洞分析', 'WriteUp'],
    desc: '高质量漏洞分析与渗透实战文章，适合作为阶段三的思路来源。',
    url: 'https://xz.aliyun.com/'
  },
  {
    id: 'r409',
    title: '吾爱破解论坛',
    kind: 'blog',
    stage: 'base',
    tags: ['逆向', '破解', '样本'],
    desc: '逆向与恶意样本分析的中文社区，样本分析题遇到陌生壳或保护可以先来搜思路。',
    url: 'https://www.52pojie.cn/'
  },
  {
    id: 'r410',
    title: 'CTFHub 技能树',
    kind: 'lab',
    stage: 's3',
    tags: ['CTF', '技能树', '循序渐进'],
    desc: '按技能树组织的练习平台，从 Web 基础到进阶漏洞逐级解锁，适合零基础打地基。',
    url: 'https://www.ctfhub.com/'
  }
]

export function resourcesByStage(stage) {
  if (!stage || stage === 'all') return resources
  return resources.filter((r) => r.stage === stage)
}
