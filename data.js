/* ============================================================
   入口数据
   正常只改这个文件，index.html 不用动。
   注意：这是页面的唯一数据源，index.html 不再保留任何内置副本或兜底列表。
        请与 index.html 放在同一目录，改完本文件刷新页面即可生效。

   name  项目名
   desc  一句话介绍
   tags  搜索用的标签，不会直接显示
   icon  图标名：heart / id / clock / terminal / trophy / plane / compass
   color 图标颜色
   url   点击打开的地址
   ============================================================ */

var projects = [
  {
    name: "表白墙(维护不可用)",
    desc: "校园表白墙，网页版入口。",
    tags: ["校园", "表白墙"],
    icon: "heart",
    color: "#ff5d8f",
    url: "https://yalingyizhong.xzbox.link/index.php"
  },
  {
    name: "学生信息查询",
    desc: "查学生信息用的小工具。",
    tags: ["工具", "学生"],
    icon: "id",
    color: "#3b82f6",
    url: "https://ylyzkh.pages.dev/"
  },
  {
    name: "短视频刷刷",
    desc: "随机刷小姐姐短视频，点开就能看。",
    tags: ["短视频", "娱乐", "刷刷"],
    icon: "compass",
    color: "#ec4899",
    url: "https://myzrx8x986.hdply.com/"
  },
  {
    name: "和她的时间",
    desc: "和她的时间，一天一天记着。",
    tags: ["记录", "时间"],
    icon: "clock",
    color: "#f97316",
    url: "https://loveyoucyx.pages.dev/"
  },
  {
  name: "llh独家音乐",
  desc: "llh独家音乐，云音乐热歌榜在线听。",
  tags: ["音乐", "听歌", "热歌榜"],
  icon: "compass",
  color: "#ec4899",
  url: "https://yinyuellh.pages.dev/"
  },
  {
    name: "黑客攻击终端",
    desc: "电影里那种黑客终端，敲着玩。",
    tags: ["终端", "好玩"],
    icon: "terminal",
    color: "#10b981",
    url: "https://hkllhnb666.pages.dev/"
  },
  {
    name: "主线程烤机台",
    desc: "模拟主线程阻塞的烤机工具，调占空比让页面卡死。",
    tags: ["工具", "烤机", "性能", "好玩"],
    icon: "terminal",
    color: "#f97316",
    url: "http://hcp.j3.ink/usersadd/llhnb666/index.html"
  },
  {
    name: "聊天室",
    desc: "在线聊天室，进来就能聊。",
    tags: ["聊天室", "聊天", "交流"],
    icon: "compass",
    color: "#22c5e7",
    url: "https://ltllhnb.xzbox.link/"
  },
  {
    name: "打飞机游戏",
    desc: "打飞机小游戏，点开就能玩。",
    tags: ["游戏", "射击"],
    icon: "plane",
    color: "#8b5cf6",
    url: "https://gamellh.pages.dev/"
  },
  {
    name: "网站导航",
    desc: "自己常用的网站，归在一起。",
    tags: ["导航", "网站"],
    icon: "compass",
    color: "#06b6d4",
    url: "https://wangzhanllh.pages.dev/"
  },
  {
    name: "宇宙时间钟",
    desc: "展示此刻的恒星时、太阳高度、月相等天文地理信息。",
    tags: ["时间", "天文", "地理", "时钟"],
    icon: "clock",
    color: "#6366f1",
    url: "https://timellh.pages.dev/"
  },
  {
    name: "雪迹 Cold Smoke",
    desc: "3D 滑雪游戏，一个人一座山一直往下，低端机很难运行。",
    tags: ["游戏", "滑雪", "3D", "低端机慎入"],
    icon: "plane",
    color: "#0ea5e9",
    url: "https://3dgamellh.pages.dev/"
  }
];

/* 计时起点 / 最近整理时间，页面直接读这两个值 */
var siteMeta = {
  since: "2026-10-24T00:00:00+08:00",
  sinceLabel: "2026.10.24",
  updated: "2026.11"
};
