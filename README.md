更新时间: 2026-02-13

==============

## 项目架构图

```
music-tool/
├── app.js                    # 小程序入口文件
├── app.json                  # 小程序全局配置
├── app.wxss                  # 全局样式
├── sitemap.json              # 站点地图配置
│
├── pages/                    # 页面目录
│   │
│   ├── index/                # 首页 - 功能入口
│   │   ├── index.js          # 首页逻辑、页面跳转
│   │   ├── index.wxml        # 首页布局（2×2工具网格）
│   │   ├── index.wxss        # 首页样式
│   │   └── index.json        # 首页配置
│   │
│   ├── tuner/                # 调音器 - 乐器调音工具
│   │   ├── tuner.js          # 自相关音高检测、多种调弦模式、A4频率调整
│   │   ├── tuner.wxml        # 调音仪表盘、弦位显示、状态指示
│   │   ├── tuner.wxss        # 调音器样式、指针动画、渐变背景
│   │   └── tuner.json        # 页面配置
│   │
│   ├── spectrum/             # 钢琴指板图 - 虚拟钢琴键盘
│   │   ├── spectrum.js       # 音频池预加载、真实钢琴音播放
│   │   ├── spectrum.wxml     # 钢琴键盘UI（C3-B5，3个八度）
│   │   ├── spectrum.wxss     # 钢琴键样式、黑白键布局
│   │   └── spectrum.json     # 页面配置
│   │
│   ├── guitarfretboard/      # 吉他指板图 - 吉他指板音符展示
│   │   ├── guitarfretboard.js    # 指板逻辑、音符显示
│   │   ├── guitarfretboard.wxml  # 指板UI、弦与品位布局
│   │   ├── guitarfretboard.wxss  # 指板样式
│   │   └── guitarfretboard.json  # 页面配置
│   │
│   ├── chord/                # 吉他和弦查询 - 调式和弦指法
│   │   ├── chord.js          # 和弦生成、指法数据、滑动切换
│   │   ├── chord.wxml        # 和弦卡片、指法图展示
│   │   ├── chord.wxss        # 和弦样式、指板图样式
│   │   └── chord.json        # 页面配置
│   │
│   ├── interval/             # 音程训练 - 听力训练工具
│   │   ├── interval.js       # 音程识别、相对音感、真实钢琴音
│   │   ├── interval.wxml     # 训练UI、钢琴键盘、选项按钮
│   │   ├── interval.wxss     # 训练样式
│   │   └── interval.json     # 页面配置
│   │
│   ├── staffreading/         # 五线谱训练 - 识谱练习
│   │   ├── staffreading.js   # 识谱逻辑、调号识别、真实钢琴音
│   │   ├── staffreading.wxml # 五线谱UI、音符显示
│   │   ├── staffreading.wxss # 五线谱样式
│   │   └── staffreading.json # 页面配置
│   │
│   ├── fretboard/            # 指板找音 - 吉他指板训练
│   │   ├── fretboard.js      # 指板逻辑、音符生成、测试模式
│   │   ├── fretboard.wxml    # 指板UI、弦与品位布局
│   │   ├── fretboard.wxss    # 指板样式、动画效果
│   │   └── fretboard.json    # 页面配置
│   │
│   ├── rhythm/               # 节奏拨弦 - 节奏型练习
│   │   ├── rhythm.js         # 节奏逻辑
│   │   ├── rhythm.wxml       # 节奏UI
│   │   ├── rhythm.wxss       # 节奏样式
│   │   └── rhythm.json       # 页面配置
│   │
│   ├── metronome/            # 节拍器 - 节拍辅助工具
│   │   ├── metronome.js      # 节拍器逻辑、BPM控制
│   │   ├── metronome.wxml    # 节拍器UI
│   │   ├── metronome.wxss    # 节拍器样式
│   │   └── metronome.json    # 页面配置
│   │
│   └── drum/                 # 鼓机 - 打击乐练习
│       ├── drum.js           # 鼓机逻辑
│       ├── drum.wxml         # 鼓机UI
│       ├── drum.wxss         # 鼓机样式
│       └── drum.json         # 页面配置
│
├── piano/                    # 钢琴音频资源目录
│   ├── 28.mp3               # C3 (MIDI 48)
│   ├── 29.mp3               # C#3 (MIDI 49)
│   ├── ...                  # 中间音符
│   └── 63.mp3               # B5 (MIDI 83)
│
└── pic/                      # 图片资源目录
    └── yamaha.jpg            # 首页Banner图片 (已压缩至76KB)
```

### 功能模块关系图

```
┌─────────────────────────────────────────────────────────────────┐
│                         首页 (index)                            │
│                     工具入口（2×2网格布局）                       │
└─────────────────────────────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
        ▼                       ▼                       ▼
┌───────────────┐      ┌───────────────┐      ┌───────────────┐
│   乐器工具     │      │   训练工具     │      │   辅助工具     │
├───────────────┤      ├───────────────┤      ├───────────────┤
│ - 调音器      │      │ - 音程训练    │      │ - 指板找音    │
│ - 钢琴指板图  │      │ - 五线谱训练  │      │ - 节奏拨弦    │
│ - 吉他指板图  │      │ - 相对音感    │      │ - 节拍器      │
│ - 吉他和弦查询│      │               │      │ - 鼓机        │
└───────────────┘      └───────────────┘      └───────────────┘
```

### 核心技术栈

| 模块 | 技术要点 |
|------|----------|
| 音频播放 | InnerAudioContext + WebAudioImplement (真实钢琴音) |
| 音频预加载 | 音频池机制，每音符2实例，减少播放延迟 |
| 音高检测 | 自相关算法 (调音器) |
| 数据存储 | wx.setStorageSync (本地统计、收藏、历史) |
| 交互体验 | 左右滑动切换模式/调式 |

==============

## 版本更新内容 (2026-02-13)

### 新增功能

#### 1. 吉他指板图页面 (guitarfretboard)
- 完整吉他指板展示
- 显示所有品位的音符名称
- 支持查看不同把位的音符分布

#### 2. 吉他和弦查询页面 (chord) - 全新重构
- **调式和弦展示**: 7个常用调式 (C, D, E, F, G, A, B)
- **完整和弦指法图**:
  - 可视化吉他指板图
  - 显示按弦位置和手指编号
  - 横按标记
  - 空弦(○)和不弹(×)标记
- **和弦类型**: 每个调式展示7个基本和弦 (I, ii, iii, IV, V, vi, vii°)
- **试听功能**: 点击播放和弦音
- **滑动切换**: 左右滑动快速切换调式

### 音频优化

#### 真实钢琴音替代合成音
所有涉及C3-B5音域的功能现已使用真实钢琴音频:

| 页面 | 优化内容 |
|------|----------|
| 钢琴指板图 (spectrum) | 36个真实钢琴音 (C3-B5) |
| 音程训练 (interval) | 判断音程、辨识音程、相对音感全部使用真实音 |
| 五线谱训练 (staffreading) | 辨识音符播放真实钢琴音 |

#### 音频技术优化
- **音频池预加载**: 页面加载时预加载所有音频
- **双实例机制**: 每个音符2个音频实例，支持快速连续播放
- **WebAudioImplement**: 使用微信小程序WebAudio实现，降低延迟
- **加载提示**: 显示"音频加载中..."，3秒超时保护
- **资源清理**: 页面卸载时自动销毁音频实例

### 视觉优化

#### 调音器页面 (tuner)
- **背景优化**: 紫蓝渐变背景 (145deg)
- **按钮样式**: 渐变背景 + 毛玻璃效果 (backdrop-filter)
- **控制按钮**: 160rpx圆形按钮，脉冲动画效果
- **卡片样式**: 半透明背景 + 细边框 + 圆角
- **状态指示灯**: 发光效果 (box-shadow)

#### 吉他和弦查询页面 (chord)
- **紫色主题**: 统一使用紫色渐变
- **圆形调式按钮**: 选中时放大+发光
- **卡片式和弦展示**: 点击展开指法详情
- **指板图**: 仿真吉他指板样式

### 交互优化

#### 滑动切换功能
以下页面支持左右滑动切换:
- **音程训练**: 滑动切换4种训练模式
- **五线谱训练**: 滑动切换3种训练模式
- **吉他和弦查询**: 滑动切换7个调式

### 首页更新
- **工具顺序调整**: 调音器 → 钢琴指板图 → 吉他指板图 → 吉他和弦查询
- **名称更新**: "和弦查询"改为"吉他和弦查询"
- **移除页面**: 删除未使用的 eartraining 页面

### 项目优化

#### 包体积优化
- **音频压缩**: 36个钢琴音频共156KB (16kbps, 16000Hz, mono)
- **图片压缩**: yamaha.jpg 从1.4MB压缩至76KB
- **总包大小**: 控制在2MB以内 (约940KB)

### 文件变更

| 操作 | 文件路径 |
|------|----------|
| 新增 | pages/guitarfretboard/guitarfretboard.js |
| 新增 | pages/guitarfretboard/guitarfretboard.wxml |
| 新增 | pages/guitarfretboard/guitarfretboard.wxss |
| 新增 | pages/guitarfretboard/guitarfretboard.json |
| 新增 | piano/*.mp3 (36个钢琴音频文件) |
| 重构 | pages/chord/chord.js (简化为调式和弦) |
| 重构 | pages/chord/chord.wxml |
| 重构 | pages/chord/chord.wxss |
| 修改 | pages/spectrum/spectrum.js (真实钢琴音) |
| 修改 | pages/spectrum/spectrum.wxml |
| 修改 | pages/spectrum/spectrum.wxss |
| 修改 | pages/interval/interval.js (真实钢琴音) |
| 修改 | pages/interval/interval.wxml |
| 修改 | pages/interval/interval.wxss |
| 修改 | pages/staffreading/staffreading.js (真实钢琴音) |
| 修改 | pages/staffreading/staffreading.wxml |
| 修改 | pages/staffreading/staffreading.wxss |
| 修改 | pages/tuner/tuner.wxss (视觉优化) |
| 修改 | pages/index/index.wxml (工具顺序调整) |
| 修改 | app.json (添加guitarfretboard，移除eartraining) |
| 压缩 | pic/yamaha.jpg (1.4MB → 76KB) |

### 音频文件映射

| MIDI范围 | 音符范围 | 文件编号 | 文件数量 |
|----------|----------|----------|----------|
| 48-59 | C3-B3 | 28-39 | 12个 |
| 60-71 | C4-B4 | 40-51 | 12个 |
| 72-83 | C5-B5 | 52-63 | 12个 |

**映射公式**: `文件编号 = MIDI - 20`
