// 赛项三阶段内容数据
// 依据：全国职业院校技能大赛高职组「信息安全管理与评估」赛项规程与样题，
// 以及甘肃省职业院校技能大赛（电子与信息大类）「信息安全管理与评估」赛项规程 / 样题。
// 赛场上设备品牌与软件版本以当场任务书为准，本文件给出的是通用考点。

export const compInfo = {
  name: '信息安全管理与评估',
  en: 'Information Security Management and Evaluation',
  host: '甘肃省职业院校技能大赛 · 电子与信息大类',
  school: '庆阳职业技术学院 · 数字信息系',
  group: '高职组（学生团体赛，3 人一队，设队长 1 名）',
  total: 1000,
  totalTime: '三个模块各 180 分钟，通常分 1.5 天进行',
  modules: [
    { no: '一', name: '网络平台搭建与设备安全防护', score: 300, weight: '30%', time: '180 分钟' },
    { no: '二', name: '网络安全事件响应、数字取证调查、应用程序安全', score: 300, weight: '30%', time: '180 分钟' },
    { no: '三', name: '网络安全渗透 · 理论技能与职业素养', score: 400, weight: '40%', time: '180 分钟' }
  ],
  core: [
    '安全网络组建与拓扑规划',
    '安全设备部署与策略配置',
    '按等级保护要求做系统加固',
    '安全事件应急响应与溯源',
    '电子数据取证与证据固定',
    '渗透测试与漏洞利用',
    '文档撰写与团队协作'
  ]
}

export const stages = [
  {
    id: 's1',
    no: 1,
    module: '模块一',
    title: '网络平台搭建与设备安全防护',
    sub: '网络平台搭建 ｜ 网络安全设备配置与防护',
    score: 300,
    weight: '30%',
    minutes: 180,
    accent: '#38bdf8',
    accent2: '#0ea5e9',
    tagline: '先把网通起来，再把设备焊死。这一阶段拼的是配置的准确度与文档的规范度。',
    overview:
      '假定你是某企业的信息安全工程师，赛场给出一张拓扑图、一份 IP 地址规划表和一批初始化设备。你要在 180 分钟内完成设备互联、协议与业务打通，再按等级保护思路把防火墙、WAF、IPS、上网行为管理、VPN、日志审计逐台配好，最后把配置与截图整理成规范文档提交。分值集中在「设备配置与防护」，失分大多不是不会配，而是漏配、配错位置、忘了保存、文档不合格。',
    deliverables: [
      '配置类任务：交换机 / 路由器需提供 show run（或 display current-configuration）完整配置，按题号粘贴进 Word 文档。',
      '安全设备类任务：防火墙、无线控制器、WAF、上网行为管理等需提交配置过程截图，截图内要有配置说明。',
      '文档命名严格按任务书要求（如「第一阶段-任务二-网络安全设备配置与防护.docx」），工位信息只允许出现在指定目录名中。',
      '所有配置必须写入启动配置并在重启后生效，提交前逐项 save / write。'
    ],
    tasks: [
      {
        no: '任务 1',
        title: '网络平台搭建',
        score: 50,
        desc: '按拓扑与地址规划表完成物理/逻辑连接，让全网互通，并满足业务对 VLAN、路由、冗余、无线的基本要求。',
        points: [
          {
            name: '地址规划：VLSM / CIDR / 路由汇总',
            detail: [
              '根据主机数需求切分子网，写出网络地址、掩码、可用范围、广播地址。',
              '多区域场景做路由汇总，减少 OSPF / RIP 通告条目。',
              'IPv6 基础：地址类型、前缀、SLAAC 与静态路由（部分年份会考）。'
            ],
            drill: '给一张 172.16.0.0/16 的规划表，能在 10 分钟内切出 6 个业务段 + 1 个管理段并算出汇总路由。'
          },
          {
            name: 'VLAN / Trunk / SVI / 端口安全',
            detail: [
              'access 口划 VLAN、trunk 口放行指定 VLAN、native vlan 与 allowed vlan 的写法。',
              '三层交换机 SVI 起网关，或路由器单臂路由（子接口 + dot1q）。',
              '端口安全：最大 MAC 数、sticky、违例动作 shutdown/protect/restrict。',
              '常用排查：show vlan brief、show interfaces trunk、show mac address-table。'
            ],
            drill: '能不看笔记写出「两端交换机 trunk 互通 + 服务器 access 归属 VLAN 30 + 网关在核心 SVI」的完整配置。'
          },
          {
            name: 'STP / RSTP / 链路聚合 / VRRP',
            detail: [
              'STP 选举根桥（优先级 + MAC）、端口角色与状态、边缘端口（portfast / edged-port）。',
              '链路聚合：静态聚合与 LACP，注意两端模式与成员口配置一致。',
              'VRRP：虚拟 IP、优先级、抢占、上行链路跟踪，实现网关冗余。'
            ],
            drill: '双核心 + 双上行拓扑，做到断一条链路业务不中断且能说清流量走向。'
          },
          {
            name: '路由：静态 / RIPv2 / OSPF',
            detail: [
              '静态路由与默认路由、浮动静态路由做备份。',
              'RIPv2：network 宣告、version 2、no auto-summary、被动接口。',
              'OSPF：单区域到多区域、router-id、cost、hello/dead、DR/BDR 选举、区域间汇总、默认路由下发。',
              '路由重分布与路由过滤（distribute-list / route-map）常见于综合题。'
            ],
            drill: '三台路由器串成链 + 一台 ABR 的双区域 OSPF，要求任意两台业务网段互通且路由表条目符合题目数量要求。'
          },
          {
            name: 'DHCP / NAT / ACL / 无线',
            detail: [
              'DHCP 地址池、排除地址、DNS 与网关下发、中继（ip helper-address）。',
              'NAT：静态一对一、动态地址池、PAT（easy ip）。',
              'ACL：标准 / 扩展、时间ACL、应用方向与位置（离源近还是离目的近）。',
              'WLAN：AC + AP 上线、SSID、认证与加密（WPA2-PSK / 企业级）、CAPWAP 隧道。'
            ],
            drill: '内网 200 台终端自动获取地址、经 NAT 访问外网、管理段只允许运维主机 SSH 登录设备。'
          },
          {
            name: '设备初始化与基础加固',
            detail: [
              '主机名、时区与 NTP、登录 banner（题目常要求指定告警文字，一个字都不能错）。',
              'telnet / ssh 开启与用户名密码、特权密码、AAA 本地认证。',
              'SNMP：版本 v2c、读团体值、Trap 目的地址与发送间隔、MAC 变化告警。',
              '日志送 syslog 服务器、关闭不必要服务（http、cdp 视题目要求）。'
            ],
            drill: '按任务书逐条对照把「banner、SNMP、NTP、syslog、SSH」这五项基础配置做全，一项不漏。'
          }
        ],
        approach: [
          '先读完整张任务书再动手：把每个小问需要的 IP、VLAN、接口编号在草稿上标出来。',
          '拓扑连线与接口编号是最容易错的地方，配完先 show ip interface brief / display ip interface brief 核对。',
          '每完成一个小问立刻在小问旁打勾，避免最后 20 分钟发现漏了三问。',
          '配置顺序建议：基础（主机名/接口 IP）→ 二层（VLAN/Trunk/STP/聚合）→ 三层（路由）→ 业务（DHCP/NAT/ACL/WLAN）→ 加固（SNMP/日志/SSH）。'
        ]
      },
      {
        no: '任务 2',
        title: '网络安全设备配置与防护',
        score: 250,
        desc: '在已通的网络上部署安全能力：边界防火墙策略与 NAT、入侵防御、Web 防护、上网行为管理、VPN 与审计，并完成设备自身加固。',
        points: [
          {
            name: '防火墙基础：区域、策略、会话',
            detail: [
              '安全区域划分（trust / untrust / dmz / 自定义），接口加入区域。',
              '安全策略五元组（源/目的 安全区域、源/目的地址、服务）+ 时间 + 用户，动作 permit/deny。',
              '策略匹配顺序与默认拒绝；地址对象、服务对象、时间对象的复用。',
              '会话表查看、长连接、ASPF/ALG 对 FTP、SIP 等协议的处理。'
            ],
            drill: '给出 8 条业务访问需求，写出刚好覆盖、互不冲突、顺序正确的策略表。'
          },
          {
            name: 'NAT 与服务器发布',
            detail: [
              '源 NAT（SNAT）让内网上网、NAT Server / 目的 NAT 发布 DMZ 服务。',
              '双向 NAT、NAT 与策略的先后关系（多数设备先做目的转换再匹配策略）。',
              '端口映射与安全策略要同时放通，只做映射不改策略是最常见的失分配置。'
            ],
            drill: '外网通过 公网IP:8080 访问内网 Web 服务器，同时内网用户能正常上网，两件事都通。'
          },
          {
            name: 'IPS / IDS 与威胁防护',
            detail: [
              '入侵防御策略绑定区域与流量方向、特征库升级、动作为告警或阻断。',
              '僵尸网络 / 木马 / 蠕虫检测、病毒防护、URL 过滤、DDoS 防护（SYN Flood、CC）。',
              '日志与告警联动：把攻击日志送到日志服务器或态势感知平台。'
            ],
            drill: '能验证「开启前扫描能过、开启后扫描被阻断并产生日志」这条链路。'
          },
          {
            name: 'WAF 与 Web 业务防护',
            detail: [
              '站点接入（域名/端口/后端服务器），防护策略：SQL 注入、XSS、命令执行、webshell 上传。',
              'CC 防护与访问频率限制、防篡改、敏感信息（身份证/手机号）脱敏。',
              '黑白名单与放行例外（避免把正常业务请求拦掉）。'
            ],
            drill: '用 sqlmap 与一个上传脚本做自测，确认 WAF 告警且业务正常访问不受影响。'
          },
          {
            name: '上网行为管理与流量控制',
            detail: [
              '应用识别与控制（P2P、视频、游戏）、URL 分类过滤、发帖与邮件审计。',
              '带宽管理：每 IP 限速、通道优先级、保证带宽与最大带宽。',
              '实名认证与免认证例外、审计日志留存要求。'
            ],
            drill: '按「研发部优先、访客限速 2Mbps、禁止 P2P」三条要求配出可用策略。'
          },
          {
            name: 'VPN：IPSec 与 SSL',
            detail: [
              'IPSec 站点到站点：IKE 阶段一（预共享密钥、加密/认证算法、DH 组）、阶段二（感兴趣流、ESP、PFS）。',
              '感兴趣流（ACL）两端必须互为镜像，否则隧道起不来。',
              'SSL VPN：用户/角色/资源授权、客户端地址池、WEB 与 TCP 应用发布。',
              '排错：display ike sa、display ipsec sa、看协商卡在阶段一还是阶段二。'
            ],
            drill: '两个站点内网互 ping 通、且抓包看到 ESP 封装，说明隧道真的起来了。'
          },
          {
            name: '审计、堡垒机与态势类设备',
            detail: [
              '日志审计：资产接入、日志采集、告警规则、报表导出。',
              '堡垒机：资产管理、账号纳管、命令审计与回放、双人复核。',
              '数据库审计与漏洞扫描：策略下发、扫描任务、报告解读与复扫验证。'
            ],
            drill: '能把「谁在什么时候登录了哪台服务器、执行了什么命令」从审计系统里查出来。'
          },
          {
            name: '设备自身加固与运维',
            detail: [
              '管理面收敛：管理 VLAN、管理地址 ACL 白名单、关闭 telnet 改 SSH。',
              '账号与口令策略、登录失败锁定、会话超时、配置备份。',
              '双机热备（主备/双主）与配置同步，切换验证。'
            ],
            drill: '模拟主设备断电，业务在 1 分钟内由备机接管。'
          }
        ],
        approach: [
          '设备配置前先把地址对象、服务对象建好，策略表就好写；临时拼命令最容易漏项。',
          '每配完一台设备立刻截图 + 写说明，别等最后统一整理，时间不够会整段丢分。',
          '凡涉及「能通/不能通」的题目，一定要用 ping、telnet、curl、浏览器实测，不要只看策略。',
          '文档里写清「设备名 + 配置意图 + 关键命令」，评卷看的是可复核的证据链。'
        ]
      }
    ],
    toolchain: [
      { name: 'eNSP / HCL / Packet Tracer', use: '课后练拓扑与命令，模拟交换机、路由器、防火墙基础配置' },
      { name: 'SecureCRT / Xshell / MobaXterm', use: '串口与 SSH 登录设备，批量保存配置与日志' },
      { name: 'Wireshark', use: '验证 VPN 封装、NAT 转换、协议交互是否真的通了' },
      { name: '设备官方手册 / 命令参考', use: '赛场只认设备实际语法，考前把目标品牌的手册翻熟' }
    ],
    checklist: [
      '拓扑连线与接口编号逐条核对过',
      'VLAN、Trunk、SVI 网关全部互通',
      'STP 根桥与边缘端口符合题目要求',
      '路由协议邻居全 UP，路由表条目数正确',
      'DHCP 终端能自动获取地址并上网',
      'NAT 与安全策略同时放通，外网能访问发布的服务',
      '防火墙策略顺序正确、默认拒绝生效',
      'IPS / WAF / 上网行为管理策略已下发并实测生效',
      'VPN 隧道 UP，两端内网互通',
      'SNMP、NTP、syslog、banner、SSH 等基础项无遗漏',
      '所有设备 write / save，重启后配置不丢',
      '截图带说明、命名与目录符合任务书要求'
    ],
    pitfalls: [
      'banner 文字、团体值、时间间隔这类「原文照抄」项写错一个字就零分，务必复制粘贴核对。',
      'trunk 忘记 allowed vlan，业务 VLAN 根本没通。',
      'NAT 做了但策略没放通，或者策略放通但方向反了。',
      'IPSec 两端感兴趣流不镜像，隧道一直卡在阶段二。',
      '配置只存在 running-config，没写 startup，中途断电全丢。',
      '文档里出现多余工位信息，按作弊处理，这是赛项明写的红线。'
    ],
    resourceKeywords: ['eNSP 基础配置教程', '华为 防火墙 安全策略 NAT 配置', 'VLAN Trunk 三层交换 实验', 'OSPF 多区域 配置 实验', 'IPSec VPN 配置 实验', 'WAF 配置 实战', '上网行为管理 配置']
  },
  {
    id: 's2',
    no: 2,
    module: '模块二',
    title: '应急响应 · 数字取证 · 应用程序安全',
    sub: '网络安全事件响应 ｜ 数字取证调查 ｜ 应用程序安全',
    score: 300,
    weight: '30%',
    minutes: 180,
    accent: '#a78bfa',
    accent2: '#8b5cf6',
    tagline: 'A 集团被打了，你是那个要去现场找证据的人：日志、内存、镜像、APK，一个都别放过。',
    overview:
      '这一阶段是「事后诸葛亮」的主场。题目通常给一台被入侵的服务器、一份内存或磁盘镜像、一个可疑流量包、一个 APK 或一段恶意脚本，要求你还原攻击链、回答具体取证问题（进程名、PID、木马文件名、攻击者 IP、被加密数据的地址、隐藏的 Flag 等），并给出加固建议。答案必须精确到「一字不差」，因此工具用熟、路径记牢、答题卷填对，比什么都重要。',
    deliverables: [
      '按任务书填写答题卷（电子表格 / Word 模板），答案要写全路径、全文件名、全 IP，不要写「大概是」。',
      '取证类任务需要保留操作过程与工具输出（命令行结果、截图），部分赛题要求写明使用的工具与命令。',
      '应急响应任务常要求同时给出「攻击链还原 + 加固方案」，两部分都算分。'
    ],
    tasks: [
      {
        no: '任务 1',
        title: '网络安全事件响应（应急响应）',
        score: 100,
        desc: '服务器被入侵，需要全面检查日志、进程、系统文件、账号、计划任务，定位攻击者、木马与漏洞，并完成处置与加固。',
        points: [
          {
            name: 'Linux 日志与账号排查',
            detail: [
              '重点文件：/var/log/secure（或 auth.log）、messages、syslog、cron、btmp、wtmp、lastlog。',
              'last / lastb / who / w 看登录来源与失败爆破记录，定位攻击者 IP。',
              '/etc/passwd 中 UID=0 的可疑账号、/etc/shadow 空口令、sudoers 提权配置。',
              '定时任务：crontab -l、/etc/crontab、/etc/cron.*、/var/spool/cron，挖矿与持久化最爱藏这里。'
            ],
            drill: '给一台 Linux 靶机，10 分钟内列出：攻击者 IP、首次登录时间、被创建的后门账号、3 处持久化位置。'
          },
          {
            name: '进程、网络连接与文件排查',
            detail: [
              'ps aux / ps -ef 找异常进程（高 CPU、可疑路径、随机名），pstree 看父子关系。',
              'ss -antp / netstat -antp / lsof -i 找反弹 shell 与监听端口。',
              '/proc/<pid>/ 下的 exe、cwd、cmdline 可定位被删除但仍运行的恶意程序。',
              'find 按时间与属性找落地文件：find / -mtime -2、-perm -4000（SUID）、-name "*.php"。'
            ],
            drill: '从 ps 里一条可疑进程出发，找到它的可执行文件、配置文件、回连地址与启动方式。'
          },
          {
            name: 'Web 日志与 WebShell 排查',
            detail: [
              'Nginx / Apache access.log：找异常 UA、超长 URL、编码后的命令执行参数、上传后的访问。',
              '常见一句话木马特征：eval、assert、base64_decode、gzinflate、$_POST 拼接、@ 抑制符。',
              '冰蝎 / 哥斯拉流量特征（固定密钥、加密 body、特定 User-Agent），配合 WAF 日志对照。',
              '定位上传点 → 找到漏洞参数 → 写明漏洞类型与修复方式。'
            ],
            drill: '在一份 access.log 里筛出攻击者的 5 条关键请求，串成「探测 → 上传 → 连接 → 提权」的时间线。'
          },
          {
            name: 'Windows 应急与事件日志',
            detail: [
              '关键事件 ID：4624 登录成功、4625 登录失败、4634 注销、4648 显式凭据、4672 特权登录、4720 新建用户、7045 新服务安装。',
              'IIS 日志路径 %SystemDrive%\\inetpub\\logs\\LogFiles，字段解读（c-ip、cs-uri-stem、sc-status）。',
              '持久化点：注册表 Run/RunOnce、计划任务、服务、启动目录、WMI 事件订阅。',
              'PowerShell 日志：4104 脚本块日志是恶意脚本分析的金矿。'
            ],
            drill: '只看事件日志就能说出：攻击者从哪个 IP、用哪个账号、在几点登录，装了哪个服务做持久化。'
          },
          {
            name: '攻击链还原与加固',
            detail: [
              '把发现串成时间线：侦察 → 初始访问 → 执行 → 持久化 → 提权 → 横向 → 外传。',
              '加固建议要具体到可执行：升级组件版本、删除后门账号、关闭对外管理端口、加 WAF 规则、补 ACL。',
              '提交前再核对题目要求的是「文件名」「路径」「IP」还是「命令」，答非所问不得分。'
            ],
            drill: '写一份 1 页应急报告：事件概述、证据清单、根因、处置动作、加固建议。'
          }
        ],
        approach: [
          '先做信息固化：把可疑文件、日志、进程列表复制一份到工作目录再做分析，避免破坏现场。',
          '时间线优先：所有证据都转成统一时区的时间轴，攻击链自然浮出来。',
          '工具输出即答案：命令行结果直接抄进答题卷，减少手抄错误。'
        ]
      },
      {
        no: '任务 2',
        title: '数字取证调查',
        score: 100,
        desc: '对磁盘镜像、内存镜像、流量包做取证分析，提取关键字证据、还原被删除或隐藏的数据，回答固定问题。',
        points: [
          {
            name: '取证流程与镜像处理',
            detail: [
              '只读挂载 / 校验哈希（MD5、SHA256）固定证据，先算哈希再分析。',
              '镜像格式：E01、DD、RAW、VMDK、VHD，工具 FTK Imager / Autopsy / ewftools。',
              '分区与文件系统：MBR/GPT、NTFS（$MFT、$LogFile、USN Journal）、FAT、EXT3/EXT4。'
            ],
            drill: '挂载一个 NTFS 镜像，导出 $MFT 并说清每个文件的时间戳含义（创建/修改/MFT 修改/访问）。'
          },
          {
            name: '文件恢复与关键字检索',
            detail: [
              '已删除文件恢复（Autopsy ingest、photorec、testdisk）、回收站与缩略图缓存。',
              '按关键字检索 evidence 1…evidence 10，注意文本与图片两种形式、不区分大小写。',
              '按文件签名（magic number）识别被改扩展名的文件，binwalk 拆包。'
            ],
            drill: '在一个 20GB 镜像里，30 分钟内定位 10 个关键字证据并记录完整路径。'
          },
          {
            name: '编码转换、加解密与隐写',
            detail: [
              '常见编码：Base64、URL 编码、Hex、ROT13、Unicode 转义，CyberChef 一把梭。',
              '隐写：steghide、outguess、zsteg（PNG）、binwalk 提取、图片 LSB、音频频谱图。',
              '压缩包：伪加密、CRC 碰撞、明文攻击、弱口令爆破（john / hashcat + rockyou）。'
            ],
            drill: '一张「看起来正常」的图片，能依次试出隐写 → 提取 → 解码 → 得到 Flag 的完整链路。'
          },
          {
            name: '内存取证（Volatility）',
            detail: [
              '先 imageinfo / banners 识别 profile 或符号表，再选插件。',
              '常用插件：pslist、pstree、psscan、cmdline、cmdscan、consoles、netscan、connscan、malfind、dlllist、hivelist、hashdump、dumpfiles、filescan。',
              '典型问题：恶意进程 PID、父进程、最后执行的命令、被加密数据的内存地址、内存中的 Flag。'
            ],
            drill: '给一个 raw 内存镜像，5 分钟内答出：恶意进程名与 PID、外联 IP、最后一条命令行。'
          },
          {
            name: '网络流量分析',
            detail: [
              'Wireshark 过滤：http.request、ip.addr==、tcp.port==、frame contains、tls.handshake。',
              '导出 HTTP 对象还原下载的文件、跟踪 TCP 流看明文交互、还原 FTP/Telnet 口令。',
              '常见考法：USB HID 键盘流量还原输入、DNS 隧道提取数据、ICMP 隐蔽信道、无线握手包。'
            ],
            drill: '从 pcap 里还原出攻击者上传的木马文件与一句话密码。'
          }
        ],
        approach: [
          '先看题目问什么，再决定用哪个插件/工具，取证题最忌漫无目的乱翻。',
          '每答一题就把证据文件路径与命令记下来，答题卷要求可复核。',
          '工具版本要固定：Volatility 2 与 3 的命令差异很大，考前确认赛场装的是哪一版。'
        ]
      },
      {
        no: '任务 3',
        title: '应用程序安全',
        score: 100,
        desc: '对移动应用、可执行样本与 Web 代码做逆向与审计：找出恶意行为、权限滥用、漏洞点与利用方式。',
        points: [
          {
            name: 'Android 应用逆向',
            detail: [
              'apktool 反编译资源与 smali、jadx 直接看 Java 伪代码、dex2jar + JD-GUI 辅助。',
              'AndroidManifest.xml：危险权限、导出组件（exported=true）、调试开关、备份开关。',
              '定位关键逻辑：搜字符串（URL、密钥、Flag）、看网络请求封装、看加固与反调试。',
              '动态分析：frida hook 关键函数、模拟器抓包、SSL Pinning 绕过（objection / frida 脚本）。'
            ],
            drill: '给一个 APK，说出它申请了哪些敏感权限、把数据发到哪个域名、Flag 藏在哪个方法里。'
          },
          {
            name: '恶意样本静态与动态分析',
            detail: [
              '静态：strings、PEiD/DIE 查壳、导入表看 API（CreateRemoteThread、WriteProcessMemory、URLDownloadToFile）、IDA / Ghidra 看主逻辑、x64dbg 动态调试。',
              '动态：沙箱行为报告、Procmon 文件与注册表行为、Process Explorer 看进程树、火绒剑/PC Hunter 辅助。',
              '输出：样本类型、C2 地址、持久化方式、破坏行为、IOC 列表。'
            ],
            drill: '给一个 exe，写出它的 C2 域名、落地路径、启动项位置与加密算法特征。'
          },
          {
            name: 'Web 代码审计与恶意脚本',
            detail: [
              'PHP 危险函数：eval、assert、system、exec、shell_exec、passthru、popen、include、unserialize。',
              '常见漏洞：SQL 注入（拼接）、文件包含、文件上传、命令执行、反序列化、变量覆盖、越权。',
              'JavaScript / VBScript / PowerShell 恶意脚本：混淆还原、解码（base64、chr、FromBase64String）、找出最终载荷 URL。'
            ],
            drill: '在一段混淆脚本里手动还原出真实下载地址与执行参数。'
          }
        ],
        approach: [
          '先静态后动态：静态能拿到 80% 的答案，动态用来验证。',
          '样本一律在隔离虚拟机里跑，快照先做好，跑完回滚。',
          '答案写 IOC 时统一格式（域名、IP、文件哈希、注册表路径），评卷更好给分。'
        ]
      }
    ],
    toolchain: [
      { name: 'Volatility 2 / 3', use: '内存镜像取证：进程、网络、命令历史、恶意代码定位' },
      { name: 'Autopsy / FTK Imager', use: '磁盘镜像取证：文件系统解析、删除恢复、关键字检索' },
      { name: 'Wireshark / tshark', use: '流量分析、协议还原、隐蔽信道提取' },
      { name: 'CyberChef', use: '编码转换、加解密、数据提取的瑞士军刀' },
      { name: 'jadx / apktool / frida', use: 'Android 逆向与动态 Hook' },
      { name: 'IDA Free / Ghidra / x64dbg', use: '可执行样本逆向与调试' },
      { name: 'Autoruns / Process Explorer / Procmon', use: 'Windows 主机侧行为与持久化排查' }
    ],
    checklist: [
      '知道每个工具在赛场机器上的实际版本与路径',
      '能默写 Linux 与 Windows 的关键日志位置与事件 ID',
      'Volatility 常用插件与参数不查文档也能敲出来',
      '镜像取证会算哈希、会挂载、会做关键字检索',
      '常见编码与隐写套路能在 5 分钟内判断方向',
      'APK 反编译与 Manifest 分析流程熟练',
      '答题卷字段（路径/文件名/IP/PID）填写规范，无错别字'
    ],
    pitfalls: [
      '镜像直接双击挂载成可写，破坏证据完整性。',
      'Volatility profile / 符号表选错，所有插件报错还以为是镜像坏了。',
      '题目要「文件名」，答了「完整路径」被判错；要「IP」，答了「域名」也一样。',
      '流量包直接用 strings 找 Flag，忽略了要先重组 TCP 流。',
      '样本在物理机上运行，被真感染。'
    ],
    resourceKeywords: ['Linux 应急响应 排查', 'Windows 应急响应 事件日志', 'Volatility 内存取证 教程', 'Autopsy 取证 教程', 'Wireshark 流量分析 CTF', 'Android 逆向 jadx frida', '恶意样本分析 入门']
  },
  {
    id: 's3',
    no: 3,
    module: '模块三',
    title: '网络安全渗透 · 理论技能与职业素养',
    sub: 'CTF 夺旗 / 靶场渗透 ｜ 理论测试 ｜ 职业素养',
    score: 400,
    weight: '40%',
    minutes: 180,
    accent: '#34d399',
    accent2: '#10b981',
    tagline: '分值最高、节奏最快的一段：手上有刀（工具），脑里有图（攻击路径），还得答得对理论题。',
    overview:
      '第三阶段通常拆成两块：一块是对靶场/靶机做完整渗透拿 Flag（团队分工、限时抢分），一块是理论技能与职业素养在线测试（安全法规、等级保护、密码学与安全常识）。这一阶段分值占 40%，也是拉开差距的地方——会打的人要在 30 分钟内打完一台机器，理论题则靠平时积累，临时抱佛脚收益很低。',
    deliverables: [
      '渗透部分：按题目要求提交 Flag 或指定凭证，部分赛题要求提交渗透过程文档（利用的漏洞、payload、权限提升路径）。',
      '理论部分：按测试系统说明登录作答，注意时间分配，别在难题上耗太久。',
      '团队协作：3 人分工（Web / 主机 / 取证与理论），Flag 汇总在一处，避免重复劳动。'
    ],
    tasks: [
      {
        no: '任务 1',
        title: '信息收集与 Web 渗透',
        score: 180,
        desc: '对目标站点做资产与漏洞发现，利用 Web 漏洞获取权限或敏感数据。',
        points: [
          {
            name: '信息收集',
            detail: [
              '主机发现与端口：nmap -sS -sV -p-、masscan 快速扫全端口、whatweb 指纹。',
              '目录与文件：dirsearch / ffuf / gobuster 搭配字典，关注 backup、www.zip、.git、phpinfo。',
              '前端信息：JS 里挖接口（api/、token、AK/SK）、注释、robots.txt、sitemap。',
              '子域与旁站、C 段、历史解析记录（DNS 日志、证书透明度）。'
            ],
            drill: '拿到一个 IP，10 分钟内产出：开放端口清单、Web 指纹、目录结构、可疑接口列表。'
          },
          {
            name: 'SQL 注入',
            detail: [
              '手工判断：单引号报错、and 1=1 / 1=2、order by 探列数、union 回显位。',
              'sqlmap：-u / --data / -r 请求文件、--dbs --tables --dump、--os-shell、--tamper 绕 WAF。',
              '盲注与时间盲注脚本、堆叠注入、二次注入、宽字节注入。',
              '写文件拿 shell：--file-write / into outfile，注意 secure_file_priv 与目录权限。'
            ],
            drill: '在 DVWA / sqli-labs 上把 low 到 high 全部手工打通，再用 sqlmap 复现。'
          },
          {
            name: '文件上传 / 包含 / 命令执行',
            detail: [
              '上传绕过：Content-Type、扩展名（php3/phtml/php5/大小写/双写/.htaccess）、图片马 + 解析漏洞、%00 截断（老环境）。',
              '文件包含：php://filter 读源码、php://input、日志包含、session 包含拿 shell。',
              '命令执行：; | || && $() 反引号、无回显时用 DNSlog / 延时判断、编码绕过过滤。'
            ],
            drill: '把一句话木马用 3 种不同方式传上去并连上蚁剑。'
          },
          {
            name: 'SSRF / XXE / 反序列化 / 逻辑漏洞',
            detail: [
              'SSRF：内网探测、redis 未授权 gopher 打点、云元数据 169.254.169.254。',
              'XXE：外部实体读文件、盲 XXE 外带（OAST）、DTD 绕过。',
              '反序列化：PHP __wakeup/__destruct 魔术方法链、Java CommonsCollections、ysoserial 利用。',
              '逻辑漏洞：越权（水平/垂直）、支付金额篡改、验证码复用、JWT 伪造（none 算法 / 弱密钥）。'
            ],
            drill: '每个类型至少有一个亲手打通并写过笔记的靶场案例。'
          }
        ],
        approach: [
          '先广度后深度：把所有入口（端口、目录、参数）扫一遍再决定主攻方向，别一上来死磕一个点。',
          '拿 shell 优先于拿数据，拿数据优先于拿 Flag（有 shell 后大部分 Flag 都能自己找）。',
          '每台机器记一张攻击路径图，队友之间同步进度。'
        ]
      },
      {
        no: '任务 2',
        title: '主机渗透、提权与内网',
        score: 120,
        desc: '从 Web 入口进入主机后，做权限提升、凭据窃取与内网横向，扩大控制面。',
        points: [
          {
            name: '常见入口与弱口令',
            detail: [
              '弱口令爆破：ssh、rdp、mysql、mssql、redis、tomcat manager（hydra / medusa / 自写脚本）。',
              '已知漏洞：MS17-010（永恒之蓝）、Weblogic、Shiro 反序列化、Struts2、Fastjson、Log4j2。',
              '数据库：MySQL UDF 提权、Redis 未授权写 SSH key / 计划任务、MSSQL xp_cmdshell。'
            ],
            drill: '能不看笔记复现 MS17-010 与 Redis 未授权写 key。'
          },
          {
            name: 'Linux 提权',
            detail: [
              'sudo -l 配置滥用、SUID/SGID 程序（GTFOBins）、cron 任务劫持、环境变量 PATH 劫持。',
              '内核漏洞（DirtyPipe、PwnKit）、Capabilities、NFS no_root_squash、docker 组逃逸。',
              '自动化枚举：linpeas / linux-exploit-suggester。'
            ],
            drill: '在靶机上从 www-data 提到 root，并写清每一步原理。'
          },
          {
            name: 'Windows 提权与域基础',
            detail: [
              'whoami /priv 看令牌特权、未引用服务路径、AlwaysInstallElevated、计划任务、弱权限目录。',
              '凭据窃取：mimikatz、注册表 SAM、浏览器密码、配置文件明文口令。',
              '域内：BloodHound 路径分析、Kerberoasting、AS-REP Roasting、票据传递、GPP 密码。'
            ],
            drill: '拿到一个普通域用户后，画出到域管的可行路径。'
          },
          {
            name: '后渗透与横向',
            detail: [
              'payload：msfvenom 生成 exe/elf/apk、meterpreter 会话管理、Cobalt Strike / Viper 基本使用。',
              '隧道与代理：frp、chisel、ew、proxychains 打通不出网内网。',
              '持久化与痕迹清理（靶场内允许范围内），以及最重要的：清楚哪些行为越界。'
            ],
            drill: '构造一条「外网 Web 入口 → DMZ 主机 → 内网数据库」的完整链路。'
          }
        ],
        approach: [
          '提权前先枚举：系统版本、内核、服务、计划任务、可写目录、凭据文件，枚举到位提权就快。',
          '能用现成 exp 就别手写，赛场上时间最贵。',
          '横向前先确认网络可达性（能不能出网、有没有代理）。'
        ]
      },
      {
        no: '任务 3',
        title: '理论技能与职业素养',
        score: 100,
        desc: '在线理论测试：安全法律法规、等级保护、密码学与安全基础、职业道德与应急处置规范。',
        points: [
          {
            name: '法律法规',
            detail: [
              '《网络安全法》：关键信息基础设施、网络运营者义务、日志留存不少于六个月、等级保护制度。',
              '《数据安全法》《个人信息保护法》：数据分类分级、个人信息处理规则、跨境传输。',
              '《密码法》《网络安全等级保护条例》、刑法 285/286 条相关罪名。'
            ],
            drill: '把「日志留存 6 个月」「等保五级」「个人信息最小必要」这类硬数字背牢。'
          },
          {
            name: '等级保护 2.0',
            detail: [
              'GB/T 22239-2019 技术要求：安全物理环境、安全通信网络、安全区域边界、安全计算环境、安全管理中心。',
              '管理要求：安全管理制度、安全管理机构、安全管理人员、安全建设管理、安全运维管理。',
              '定级流程：定级 → 备案 → 建设整改 → 等级测评 → 监督检查。'
            ],
            drill: '能说出三级系统相比二级在「安全计算环境」上多了哪些要求。'
          },
          {
            name: '安全基础与密码学',
            detail: [
              'CIA 三要素、访问控制模型（DAC/MAC/RBAC）、身份认证与多因子。',
              '对称（AES/DES/SM4）、非对称（RSA/SM2）、哈希（MD5/SHA256/SM3）、数字签名与证书链。',
              '常见攻击类型：ARP 欺骗、DNS 劫持、DDoS、中间人、供应链攻击。'
            ],
            drill: '看到一道密码学题能立刻判断该用哪种算法与攻击方向。'
          },
          {
            name: '职业素养与应急规范',
            detail: [
              '渗透测试授权边界、取证合规、证据链完整性、保密义务。',
              '应急响应六阶段：准备、检测、抑制、根除、恢复、总结。',
              '报告撰写规范：结论先行、证据支撑、风险分级、整改建议可执行。'
            ],
            drill: '给自己写一份「授权测试红线清单」，比赛前默读一遍。'
          }
        ],
        approach: [
          '理论题先做会的，标记不确定的，最后统一回看，别卡在单题上。',
          '法规类题目注意「必须/应当/可以」的差别，选项常在这里设陷阱。',
          '渗透与理论穿插进行：等扫描结果的时候顺手做理论题，时间利用率最高。'
        ]
      }
    ],
    toolchain: [
      { name: 'Kali Linux', use: '渗透主工作环境，工具集齐全' },
      { name: 'Burp Suite', use: 'Web 抓包改包、Intruder 爆破、插件扩展' },
      { name: 'sqlmap / dirsearch / ffuf / nmap', use: '注入、目录、端口，渗透前三板斧' },
      { name: 'Metasploit / Cobalt Strike / Viper', use: '漏洞利用与后渗透会话管理' },
      { name: '蚁剑 / 冰蝎 / 哥斯拉', use: 'WebShell 管理与流量特征认知' },
      { name: 'BloodHound / mimikatz / hashcat', use: '域内路径分析、凭据窃取与破解' },
      { name: 'CTF 平台（BUUCTF / NSSCTF / 攻防世界）', use: '日常刷题积累题型手感' }
    ],
    checklist: [
      '常用工具的命令参数不查文档也能敲',
      'DVWA / sqli-labs / upload-labs 全级别通关',
      '至少 3 台 VulnHub / HTB 靶机从外网打到 root',
      '能独立复现 5 个常见 CVE',
      '有自己整理的信息收集清单与提权 checklist',
      '理论题库刷过一遍，法规数字记牢',
      '团队分工与 Flag 汇总方式演练过'
    ],
    pitfalls: [
      '一上来就对单一入口猛攻，漏掉真正好打的点。',
      '扫描全端口用默认速率被 IDS 阻断，还以为目标不可达。',
      '拿到 shell 就停手，没做提权与横向，丢掉后面的大分值。',
      'Flag 抄错大小写或漏字符。',
      '理论题在一道题上耗 10 分钟，导致后面送分题没做。'
    ],
    resourceKeywords: ['CTF Web 入门 教程', 'SQL注入 手工 教学', '内网渗透 从零到一', 'Linux 提权 实战', 'Windows 提权 实战', '等级保护2.0 讲解', '网络安全法 解读']
  }
]

export function getStage(id) {
  return stages.find((s) => s.id === id) || null
}
