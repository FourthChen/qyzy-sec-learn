// 自测题库：覆盖三个阶段的赛项常见考点
// 每题 4 选项，answer 为正确选项下标

export const quizBank = [
  {
    q: '甘肃省职业院校技能大赛高职组「信息安全管理与评估」赛项，三个模块的分值通常是？',
    options: ['200 / 300 / 500', '300 / 300 / 400', '400 / 300 / 300', '250 / 250 / 500'],
    answer: 1,
    explain: '赛项总分 1000 分，模块一（网络平台搭建与设备防护）300 分、模块二（应急响应、数字取证、应用安全）300 分、模块三（渗透 + 理论）400 分，三个模块各 180 分钟。',
    stage: 's1'
  },
  {
    q: '模块一中「网络平台搭建」与「网络安全设备配置与防护」的典型分值分布是？',
    options: ['150 / 150', '50 / 250', '100 / 200', '250 / 50'],
    answer: 1,
    explain: '以近年样题为例：任务1 网络平台搭建 50 分，任务2 网络安全设备配置与防护 250 分，说明安全设备配置是这一阶段的主战场。',
    stage: 's1'
  },
  {
    q: 'VLAN 中承载多个 VLAN 流量、连接交换机与交换机的端口类型是？',
    options: ['access', 'trunk', 'mirror', 'console'],
    answer: 1,
    explain: 'trunk 口通过 802.1Q 打标签承载多个 VLAN；access 口只属于一个 VLAN，用于接终端。',
    stage: 's1'
  },
  {
    q: 'STP 中根桥的选举规则是？',
    options: ['MAC 地址最大者优先', '桥优先级数值最小者优先，相同则 MAC 最小者优先', '端口数量最多者优先', '由管理员手动指定的设备总是根桥'],
    answer: 1,
    explain: '先比桥优先级（默认 32768，数值越小越优），优先级相同再比 MAC 地址（越小越优）。',
    stage: 's1'
  },
  {
    q: 'OSPF 在广播型网络中，Hello 与 Dead 定时器的默认值是？',
    options: ['5s / 15s', '10s / 40s', '30s / 120s', '60s / 180s'],
    answer: 1,
    explain: '广播型与点到点网络默认 Hello 10s、Dead 40s（Dead 通常是 Hello 的 4 倍）；NBMA 与 P2MP 不同。',
    stage: 's1'
  },
  {
    q: '把内部服务器的 80 端口发布到公网，防火墙应配置？',
    options: ['源 NAT（SNAT）', 'NAT Server / 目的 NAT 加安全策略放通', '只配安全策略即可', '只配 ACL 即可'],
    answer: 1,
    explain: '需要目的地址转换（NAT Server）把公网 IP:端口 映射到内网服务器，同时安全策略必须放通该流量，两者缺一不可。',
    stage: 's1'
  },
  {
    q: 'IPSec VPN 建立隧道时，第一阶段的协商内容是？',
    options: ['感兴趣流与 ESP 参数', 'IKE SA：加密算法、认证算法、DH 组、预共享密钥', '路由表与 ACL', '证书吊销列表'],
    answer: 1,
    explain: '阶段一建立 IKE SA（管理隧道），阶段二用 IKE SA 保护协商 IPSec SA（数据隧道，含感兴趣流与 ESP 参数）。',
    stage: 's1'
  },
  {
    q: 'VRRP 的作用是？',
    options: ['链路聚合', '网关冗余，多台设备虚拟出一个虚拟网关 IP', '路由协议', '端口安全'],
    answer: 1,
    explain: 'VRRP 把多台三层设备组成一个虚拟路由器，主机网关指向虚拟 IP，主设备故障时备设备接管。',
    stage: 's1'
  },
  {
    q: '《网络安全法》要求网络运营者留存网络日志不少于？',
    options: ['1 个月', '3 个月', '6 个月', '12 个月'],
    answer: 2,
    explain: '《网络安全法》第二十一条：采取监测、记录网络运行状态、网络安全事件的技术措施，并按照规定留存相关的网络日志不少于六个月。',
    stage: 'theo'
  },
  {
    q: '我国网络安全等级保护制度将信息系统安全保护等级分为几级？',
    options: ['三级', '四级', '五级', '六级'],
    answer: 2,
    explain: '分为五级，一级最低、五级最高（专控级）。三级以上系统需每年测评，二级一般两年一次。',
    stage: 'theo'
  },
  {
    q: '等级保护 2.0 中，GB/T 22239-2019 的「安全技术」部分不包括下列哪一项？',
    options: ['安全物理环境', '安全通信网络', '安全区域边界', '安全绩效考核'],
    answer: 3,
    explain: '技术要求为：安全物理环境、安全通信网络、安全区域边界、安全计算环境、安全管理中心。「安全绩效考核」不在其中。',
    stage: 'theo'
  },
  {
    q: '下列属于对称加密算法的是？',
    options: ['RSA', 'AES', 'ECC', 'DSA'],
    answer: 1,
    explain: 'AES、DES、SM4 属于对称加密；RSA、ECC、DSA 属于非对称算法。',
    stage: 'theo'
  },
  {
    q: '数字签名验证时使用的密钥是？',
    options: ['签名者的私钥', '签名者的公钥', '接收者的私钥', '会话密钥'],
    answer: 1,
    explain: '签名用私钥，验签用公钥。这样任何持有公钥的人都能验证签名，但只有私钥持有者能生成签名。',
    stage: 'theo'
  },
  {
    q: '应急响应标准流程的正确顺序是？',
    options: ['检测 → 准备 → 抑制 → 根除 → 恢复 → 总结', '准备 → 检测 → 抑制 → 根除 → 恢复 → 总结', '准备 → 抑制 → 检测 → 恢复 → 根除 → 总结', '检测 → 抑制 → 准备 → 根除 → 总结 → 恢复'],
    answer: 1,
    explain: 'PDCERF：准备（Preparation）、检测（Detection）、抑制（Containment）、根除（Eradication）、恢复（Recovery）、总结（Follow-up）。',
    stage: 's2'
  },
  {
    q: 'Windows 事件日志中，表示「新建用户账号」的事件 ID 是？',
    options: ['4624', '4625', '4720', '7045'],
    answer: 2,
    explain: '4624 登录成功、4625 登录失败、4720 创建用户、7045 安装服务（常被用于持久化）。',
    stage: 's2'
  },
  {
    q: 'Linux 下排查「谁在什么时候从哪个 IP 登录过」，最直接的文件是？',
    options: ['/etc/passwd', '/var/log/secure（或 auth.log）与 wtmp/btmp', '/etc/shadow', '/proc/cpuinfo'],
    answer: 1,
    explain: 'secure / auth.log 记录认证事件（含失败爆破），wtmp / btmp 记录登录会话与失败记录，配合 last / lastb 查看。',
    stage: 's2'
  },
  {
    q: '下列哪个不属于 Linux 常见的持久化位置？',
    options: ['crontab 定时任务', '/etc/rc.local 或 systemd 服务', '~/.bashrc 启动脚本', '/proc/version'],
    answer: 3,
    explain: '/proc/version 是内核版本信息，只读且不参与启动过程。前三者都是攻击者常用的持久化落点。',
    stage: 's2'
  },
  {
    q: '使用 Volatility 分析内存镜像时，首先应该做的事情是？',
    options: ['直接 pslist', '先识别镜像的 profile / 符号表（imageinfo / banners）', '先 dumpfiles', '先 hashdump'],
    answer: 1,
    explain: 'profile（Vol2）或符号表（Vol3）选错会导致几乎所有插件报错，必须先确认镜像类型与版本。',
    stage: 's2'
  },
  {
    q: '数字取证中固定证据的第一步应当是？',
    options: ['直接双击挂载镜像查看', '对镜像计算哈希值并记录，之后只读分析', '先删除临时文件', '先格式化分区'],
    answer: 1,
    explain: '证据完整性是取证的生命线：先计算 MD5/SHA256 并记录，分析过程只读，保证可复现、可验证。',
    stage: 's2'
  },
  {
    q: '一句话木马最常见的核心函数是？',
    options: ['printf', 'eval / assert', 'strlen', 'sort'],
    answer: 1,
    explain: 'PHP 一句话木马本质是把外部输入当代码执行，典型形式为 eval($_POST[...]) 或 assert()，常配合 base64_decode、gzinflate 做混淆。',
    stage: 's2'
  },
  {
    q: '发现可疑进程但可执行文件已被删除，仍可获取程序路径的方式是？',
    options: ['ls /tmp', '查看 /proc/<pid>/exe 与 /proc/<pid>/cwd', 'cat /etc/hosts', 'netstat -r'],
    answer: 1,
    explain: '/proc/<pid>/exe 是进程可执行文件的符号链接，即使文件已删除仍可指向并复制出来（ls -l 会显示 deleted）。',
    stage: 's2'
  },
  {
    q: '冰蝎、哥斯拉这类 WebShell 管理工具的流量特点是？',
    options: ['完全明文，可直接看到命令', '请求与响应体加密，特征主要看固定密钥、加密载荷与特定 UA/路径', '只走 DNS 协议', '只使用 UDP'],
    answer: 1,
    explain: '它们对 payload 做 AES/异或等加密，流量上看到的是密文，需要结合密钥特征、请求长度规律与访问路径判断。',
    stage: 's2'
  },
  {
    q: 'SQL 注入中用 order by 递增数字的主要目的是？',
    options: ['判断数据库版本', '探测查询结果的列数', '读取文件', '执行系统命令'],
    answer: 1,
    explain: 'order by N 在 N 超过列数时会报错，由此确定列数，为后续 union select 回显做准备。',
    stage: 's3'
  },
  {
    q: 'SSRF 漏洞常被用来访问的云厂商元数据地址是？',
    options: ['127.0.0.1:3306', '169.254.169.254', '8.8.8.8', '224.0.0.1'],
    answer: 1,
    explain: '169.254.169.254 是多数云厂商的实例元数据服务地址，SSRF 可借此获取临时凭据，是提权与横向的常见跳板。',
    stage: 's3'
  },
  {
    q: '文件上传漏洞中，把 shell.php 改名为 shell.php.jpg 属于哪类绕过思路？',
    options: ['内容检测绕过', '扩展名检测绕过（双扩展名 / 解析顺序）', '大小限制绕过', '验证码绕过'],
    answer: 1,
    explain: '利用服务端扩展名白名单或黑名单判断缺陷与中间件解析顺序（如 Apache 从右往左解析），属于扩展名绕过。',
    stage: 's3'
  },
  {
    q: 'JWT 安全测试中，「alg: none」攻击的原理是？',
    options: ['伪造签名密钥', '把算法改为 none 使服务端跳过签名校验', '爆破用户口令', '重放 token'],
    answer: 1,
    explain: '若服务端信任 token 头部的 alg 字段且未强制校验算法，攻击者改成 none 并去掉签名即可伪造任意身份。',
    stage: 's3'
  },
  {
    q: 'Linux 提权排查中，`sudo -l` 的作用是？',
    options: ['列出所有用户', '查看当前用户可以 sudo 执行哪些命令，寻找可滥用的配置', '查看网络连接', '查看内核版本'],
    answer: 1,
    explain: '若当前用户能免密 sudo 执行 vi、find、awk 等程序，就可能借此拿到 root shell，具体姿势查 GTFOBins。',
    stage: 's3'
  },
  {
    q: 'CTF 中「图片隐写」最常用的工具组合是？',
    options: ['nmap + hydra', 'binwalk + steghide + zsteg', 'sqlmap + burp', 'volatility + autopsy'],
    answer: 1,
    explain: 'binwalk 看内嵌文件、steghide 处理 JPEG、zsteg 处理 PNG，再配合 CyberChef 做编码解码。',
    stage: 's3'
  },
  {
    q: '比赛中执行渗透测试的正确边界是？',
    options: ['可以攻击赛场外任意目标', '严格限定在赛项提供的靶场与目标范围内，不触碰范围外系统', '可以留后门以便下次使用', '可以把靶机漏洞公开细节'],
    answer: 1,
    explain: '授权范围是唯一合法边界：只在赛项指定目标内操作，范围外一律不碰，这也是职业素养题的常考点。',
    stage: 's3'
  },
  {
    q: '关于模块三「理论技能与职业素养」，下列说法正确的是？',
    options: ['只考渗透操作，不考理论', '包含安全法律法规、等级保护、密码学基础与职业道德等内容', '理论部分不计分', '理论部分可以查阅资料'],
    answer: 1,
    explain: '第三阶段除渗透外还有理论测试，覆盖法规、等保、安全基础与职业素养，占分不低，靠平时积累。',
    stage: 'theo'
  }
]
