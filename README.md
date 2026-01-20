# 胡大王音乐工具集 - 微信小程序

一款帮助音乐学习者练习乐理知识的微信小程序。

## 功能特性

- **指板找音训练**: 根据提示的音符，在指板上找到所有对应位置
- **多位置识别**: 同一音符在指板上的多个位置都需要找到
- **音名/简谱切换**: 支持音名(C, D, E...)和简谱(1, 2, 3...)两种显示模式
- **实时音频反馈**: 点击指板发出模拟吉他音色
- **统计功能**: 记录正确率和练习次数

## 项目结构

```
guitar/
├── app.js                    # 小程序入口文件
├── app.json                  # 小程序全局配置
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置文件
├── sitemap.json              # 站点地图配置
│
├── pages/                    # 页面目录
│   ├── index/                # 首页
│   │   ├── index.js
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   └── index.json
│   │
│   ├── fretboard/            # 指板找音页面 (核心功能)
│   │   ├── fretboard.js      # 页面逻辑
│   │   ├── fretboard.wxml    # 页面结构
│   │   ├── fretboard.wxss    # 页面样式
│   │   └── fretboard.json    # 页面配置
│   │
│   ├── rhythm/               # 节奏练习页面
│   │   ├── rhythm.js
│   │   ├── rhythm.wxml
│   │   ├── rhythm.wxss
│   │   └── rhythm.json
│   │
│   ├── metronome/            # 节拍器页面
│   │   ├── metronome.js
│   │   ├── metronome.wxml
│   │   ├── metronome.wxss
│   │   └── metronome.json
│   │
│   ├── staffreading/         # 五线谱识读页面
│   │   ├── staffreading.js
│   │   ├── staffreading.wxml
│   │   ├── staffreading.wxss
│   │   └── staffreading.json
│   │
│   └── eartraining/          # 听音训练页面
│       ├── eartraining.js
│       ├── eartraining.wxml
│       ├── eartraining.wxss
│       └── eartraining.json
│
└── pic/                      # 图片资源
    ├── guitar.jpg            # 吉他指板参考图
    └── yamaha.jpg            # Yamaha 吉他图片
```

## 核心模块说明

### 指板找音 (fretboard)

**数据结构:**
- `strings[]`: 6根弦的音符数据，每根弦包含0-12品的音符信息
- `allCorrectPositions[]`: 目标音符在指板上的所有正确位置
- `foundPositions[]`: 用户已找到的位置
- `noteClassMap{}`: 用于渲染音符点样式的映射表
- `revealedMap{}`: 用于控制音符显示的映射表

**音符信息:**
```javascript
{
  midi: 60,           // MIDI 编号
  noteName: 'C',      // 音名
  jianpuNum: '1',     // 简谱数字
  jianpuDots: 0,      // 八度点数 (-2:倍低音, -1:低音, 0:中音, 1:高音, 2:倍高音)
  octave: 4,          // 八度
  octaveText: '中音', // 八度文字描述
  frequency: 261.63,  // 频率(Hz)
  stringNum: 2,       // 弦号
  fret: 1             // 品位
}
```

**音频合成:**
使用 Web Audio API 合成吉他音色:
- 5个正弦波泛音叠加 (基频 + 2/3/4/5倍频)
- 低通滤波器模拟温暖音色
- 三角波模拟拨弦瞬态

### 音符映射

**标准调弦 (6弦到1弦):**
- 6弦: E2 (MIDI 40)
- 5弦: A2 (MIDI 45)
- 4弦: D3 (MIDI 50)
- 3弦: G3 (MIDI 55)
- 2弦: B3 (MIDI 59)
- 1弦: E4 (MIDI 64)

**简谱对照 (1=C):**
| 音名 | C | C# | D | D# | E | F | F# | G | G# | A | A# | B |
|------|---|----|----|----|----|---|----|----|----|----|----|----|
| 简谱 | 1 | #1 | 2 | #2 | 3 | 4 | #4 | 5 | #5 | 6 | #6 | 7 |

## 使用方法

1. 打开微信开发者工具
2. 导入项目目录
3. 编译运行

## 练习流程

1. 点击「开始训练」生成随机音符
2. 根据提示找到指板上该音符的所有位置
3. 点击正确位置会标记为绿色
4. 点击错误位置会标记为红色，可选择:
   - **重试**: 继续寻找剩余位置
   - **答案**: 显示所有正确位置(橙色)
   - **下一题**: 跳过当前题目
5. 找到所有位置后自动进入下一题

## 技术栈

- 微信小程序原生开发
- Web Audio API (音频合成)
- WXML + WXSS (界面布局)

## 开发环境

- 微信开发者工具
- 基础库版本: 3.3.4+
