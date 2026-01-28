更新时间: 2026-01-28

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
│   │   ├── index.js          # 首页逻辑、统计数据加载、页面跳转
│   │   ├── index.wxml        # 首页布局
│   │   ├── index.wxss        # 首页样式
│   │   └── index.json        # 首页配置
│   │
│   ├── fretboard/            # 指板找音 - 吉他指板训练
│   │   ├── fretboard.js      # 指板逻辑、音符生成、测试模式、音频播放
│   │   ├── fretboard.wxml    # 指板UI、弦与品位布局
│   │   ├── fretboard.wxss    # 指板样式、动画效果
│   │   └── fretboard.json    # 页面配置
│   │
│   ├── spectrum/             # 频率分析 - 音频频谱分析器
│   │   ├── spectrum.js       # FFT频谱分析、音高检测、麦克风录音
│   │   ├── spectrum.wxml     # 频谱图、波形图、音高测试UI
│   │   ├── spectrum.wxss     # 频谱样式、仪表盘样式
│   │   └── spectrum.json     # 页面配置
│   │
│   ├── tuner/                # 调音器 - 乐器调音工具
│   │   ├── tuner.js          # 自相关音高检测、多种调弦模式、A4频率调整
│   │   ├── tuner.wxml        # 调音仪表盘、弦位显示、状态指示
│   │   ├── tuner.wxss        # 调音器样式、指针动画
│   │   └── tuner.json        # 页面配置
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
│   ├── staffreading/         # 五线谱识谱 - 五线谱训练
│   │   ├── staffreading.js   # 识谱逻辑
│   │   ├── staffreading.wxml # 五线谱UI
│   │   ├── staffreading.wxss # 五线谱样式
│   │   └── staffreading.json # 页面配置
│   │
│   └── eartraining/          # 钢琴听音 - 听音辨音训练
│       ├── eartraining.js    # 听音逻辑、音频播放
│       ├── eartraining.wxml  # 听音UI
│       ├── eartraining.wxss  # 听音样式
│       └── eartraining.json  # 页面配置
│
└── pic/                      # 图片资源目录
    └── yamaha.jpg            # 首页Banner图片
```

### 功能模块关系图

```
┌─────────────────────────────────────────────────────────────────┐
│                         首页 (index)                            │
│                     统计总览 / 功能入口                          │
└─────────────────────────────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
        ▼                       ▼                       ▼
┌───────────────┐      ┌───────────────┐      ┌───────────────┐
│   实战训练     │      │   基础训练     │      │   其他工具     │
├───────────────┤      ├───────────────┤      ├───────────────┤
│ - 指板找音    │      │ - 频率分析    │      │ - 节拍器      │
│ - 节奏拨弦    │      │ - 五线谱识谱  │      │ - 调音器      │
│               │      │ - 钢琴听音    │      │ - 指板图      │
│               │      │ - 分辨音程    │      │ - 和弦查询    │
└───────────────┘      └───────────────┘      └───────────────┘
```

### 核心技术栈

| 模块 | 技术要点 |
|------|----------|
| 音频播放 | Web Audio API (振荡器合成、泛音叠加) |
| 音高检测 | FFT频谱分析 + 自相关算法 |
| 频谱显示 | Canvas 2D 实时绘制 |
| 录音采集 | RecorderManager (PCM格式) |
| 数据存储 | wx.setStorageSync (本地统计) |

==============

## 版本更新内容 (2026-01-28)

### 新增功能

#### 1. 频率分析页面 (spectrum)
- **自由分析模式**: 实时检测声音频率，显示对应音符和音高
- **音高测试模式**:
  - 支持选择目标音 (C3-C5范围，12个音名 × 3个八度)
  - 实时对比目标频率与实际频率
  - 偏差仪表显示 (±50 cents)
  - 准确度判定: ±5cents=准确, ±15cents=接近
- **频谱分析图**: 横坐标频率(0-8kHz)，纵坐标响度(dB)
- **波形图**: 实时音频波形显示
- **FFT实现**: 纯JavaScript实现快速傅里叶变换

#### 2. 调音器页面 (tuner)
- **自相关音高检测**: 比FFT更适合乐器调音的算法
- **调音仪表盘**:
  - 指针式显示，居中表示音准
  - 三色状态灯 (蓝=偏低/绿=准确/红=偏高)
  - 偏差以cents显示
- **多种调弦模式**:
  - 标准调弦 (E A D G B E)
  - Drop D 调弦
  - 降半音调弦
  - Open G 调弦
  - 尤克里里 (G C E A)
  - 贝斯 (E A D G)
- **可调基准音**: A4 = 430-450 Hz 可调
- **弦位显示**: 点击选择目标弦，调准变绿

### 优化改进

#### 指板页面 (fretboard)
- **弦序修正**: 从上到下正确显示为 1-2-3-4-5-6 弦
- **弦粗细调整**: 1弦最细(顶部)，6弦最粗(底部)
- **圆心点居中**: 3、5、9品的标记点移至3弦和4弦正中间
- **空弦提示优化**:
  - 添加"空弦↓"箭头提示
  - 按钮缩小为18rpx，更精致
- **品位扩展**: 支持0-13品完整显示
- **底部标记**: 1弦下方添加品位圆点标记(3,5,7,9,12品)

### 首页更新
- "定位音名"改为"频率分析"，链接到新页面
- "调音器"从"敬请期待"改为可用状态

### 文件变更

| 操作 | 文件路径 |
|------|----------|
| 新增 | pages/spectrum/spectrum.js |
| 新增 | pages/spectrum/spectrum.wxml |
| 新增 | pages/spectrum/spectrum.wxss |
| 新增 | pages/spectrum/spectrum.json |
| 新增 | pages/tuner/tuner.js |
| 新增 | pages/tuner/tuner.wxml |
| 新增 | pages/tuner/tuner.wxss |
| 新增 | pages/tuner/tuner.json |
| 修改 | pages/fretboard/fretboard.js |
| 修改 | pages/fretboard/fretboard.wxml |
| 修改 | pages/fretboard/fretboard.wxss |
| 修改 | pages/index/index.js |
| 修改 | pages/index/index.wxml |
| 修改 | app.json |
