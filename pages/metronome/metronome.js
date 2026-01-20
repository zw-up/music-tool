// pages/metronome/metronome.js

// 常用拍号
const TIME_SIGNATURES = [
  { beats: 2, noteValue: 4, display: '2/4' },
  { beats: 3, noteValue: 4, display: '3/4' },
  { beats: 4, noteValue: 4, display: '4/4' },
  { beats: 6, noteValue: 8, display: '6/8' }
]

// 预设速度
const TEMPO_PRESETS = [
  { name: 'Largo', bpm: 50, description: '广板' },
  { name: 'Adagio', bpm: 70, description: '柔板' },
  { name: 'Andante', bpm: 90, description: '行板' },
  { name: 'Moderato', bpm: 110, description: '中板' },
  { name: 'Allegro', bpm: 130, description: '快板' },
  { name: 'Vivace', bpm: 160, description: '活泼' },
  { name: 'Presto', bpm: 180, description: '急板' }
]

// 节拍强度: 'strong' 重音, 'medium' 次强音, 'weak' 弱音
// 优化：拉大频率差距和音量差距，让强弱更明显
const BEAT_TYPES = {
  strong: { freq: 1800, volume: 1.0, duration: 0.15, vibrate: 'medium', label: '强' },
  medium: { freq: 1200, volume: 0.7, duration: 0.12, vibrate: 'light', label: '中' },
  weak: { freq: 700, volume: 0.45, duration: 0.08, vibrate: 'light', label: '弱' }
}

// 基础节奏型练习 (以一拍为单位)
// duration: 相对于一拍的时值比例, accent: 强弱
const BASIC_RHYTHM_PATTERNS = [
  {
    name: '四分音符',
    symbol: '♩',
    description: 'ta',
    subdivision: [
      { duration: 1, accent: 'strong' }
    ]
  },
  {
    name: '二八',
    symbol: '♫',
    description: 'ti-ti',
    subdivision: [
      { duration: 0.5, accent: 'strong' },
      { duration: 0.5, accent: 'weak' }
    ]
  },
  {
    name: '四十六',
    symbol: '♬♬',
    description: 'tika-tika',
    subdivision: [
      { duration: 0.25, accent: 'strong' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    name: '前八后十六',
    symbol: '♪♬',
    description: 'ti-tika',
    subdivision: [
      { duration: 0.5, accent: 'strong' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    name: '前十六后八',
    symbol: '♬♪',
    description: 'tika-ti',
    subdivision: [
      { duration: 0.25, accent: 'strong' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.5, accent: 'medium' }
    ]
  },
  {
    name: '大附点',
    symbol: '♩.♪',
    description: 'tam-ti',
    subdivision: [
      { duration: 0.75, accent: 'strong' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    name: '小附点',
    symbol: '♪.♬',
    description: 'tim-ka',
    subdivision: [
      { duration: 0.375, accent: 'strong' },
      { duration: 0.125, accent: 'weak' },
      { duration: 0.375, accent: 'medium' },
      { duration: 0.125, accent: 'weak' }
    ]
  },
  {
    name: '大切分',
    symbol: '♪♩♪',
    description: 'ti-ta-ti',
    subdivision: [
      { duration: 0.25, accent: 'weak' },
      { duration: 0.5, accent: 'strong' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    name: '小切分',
    symbol: '♬♪♬',
    description: 'tika-ti-tika',
    subdivision: [
      { duration: 0.125, accent: 'weak' },
      { duration: 0.25, accent: 'strong' },
      { duration: 0.125, accent: 'weak' },
      { duration: 0.125, accent: 'weak' },
      { duration: 0.25, accent: 'medium' },
      { duration: 0.125, accent: 'weak' }
    ]
  },
  {
    name: '三连音',
    symbol: '③',
    description: 'tri-o-la',
    subdivision: [
      { duration: 0.333, accent: 'strong' },
      { duration: 0.333, accent: 'weak' },
      { duration: 0.334, accent: 'weak' }
    ]
  }
]

// 默认节拍模式
function getDefaultBeatPattern(beats) {
  const pattern = []
  for (let i = 0; i < beats; i++) {
    if (i === 0) {
      pattern.push('strong')
    } else if (beats === 4 && i === 2) {
      pattern.push('medium')
    } else if (beats === 6 && i === 3) {
      pattern.push('medium')
    } else {
      pattern.push('weak')
    }
  }
  return pattern
}

Page({
  data: {
    bpm: 100,
    isPlaying: false,
    currentBeat: 0,
    currentSubBeat: 0, // 当前节奏型内的细分位置
    timeSignatures: TIME_SIGNATURES,
    currentTimeSignature: TIME_SIGNATURES[2], // 默认4/4
    tempoPresets: TEMPO_PRESETS,
    basicRhythmPatterns: BASIC_RHYTHM_PATTERNS,
    currentBasicRhythm: null, // 当前选中的基础节奏型
    volume: 0.8,
    practiceMinutes: 0,
    totalPracticeTime: 0,
    // 自定义节拍模式
    beatPattern: ['strong', 'weak', 'medium', 'weak'], // 4/4默认
    editingBeat: false,
    beatTypes: BEAT_TYPES,
    showRhythmSection: true, // 默认展开节奏型
    beatsPerMeasure: 4, // 每小节拍数
    totalSubdivisionDots: [], // 节奏型模式下的所有细分点
    // 强弱选择弹窗
    showBeatTypeSelector: false,
    selectedBeatIndex: -1,
    // 节奏型自定义强弱
    rhythmBeatPattern: [], // 存储节奏型每个细分的强弱
    isRhythmBeatEdit: false // 是否在编辑节奏型强弱
  },

  onLoad() {
    this.audioContext = wx.createWebAudioContext()
    const totalPracticeTime = wx.getStorageSync('metronomePracticeTime') || 0

    const beatPattern = getDefaultBeatPattern(4)

    this.setData({
      totalPracticeTime,
      beatPattern
    })

    this._currentBeat = 0
    this._currentSubBeat = 0
  },

  onUnload() {
    this.stopMetronome()
  },

  onHide() {
    this.stopMetronome()
  },

  toggleMetronome() {
    if (this.data.isPlaying) {
      this.stopMetronome()
    } else {
      this.startMetronome()
    }
  },

  startMetronome() {
    this._currentBeat = 0
    this._currentSubBeat = 0
    this.setData({ isPlaying: true, currentBeat: 0, currentSubBeat: 0 })
    this.practiceStartTime = Date.now()

    // 确保音频上下文已激活
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext

    // 尝试激活音频上下文
    try {
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        const resumePromise = ctx.resume()
        if (resumePromise && resumePromise.then) {
          resumePromise.then(() => {
            this._startPlaying()
          }).catch(() => {
            // 即使 resume 失败也尝试播放
            this._startPlaying()
          })
        } else {
          // resume 不返回 Promise，延迟一下再播放
          setTimeout(() => this._startPlaying(), 50)
        }
      } else {
        this._startPlaying()
      }
    } catch (e) {
      console.error('音频上下文激活失败', e)
      this._startPlaying()
    }
  },

  _startPlaying() {
    if (!this.data.isPlaying) return
    if (this.data.currentBasicRhythm) {
      this.playBasicRhythm()
    } else {
      this.playBeat()
    }
  },

  stopMetronome() {
    this.setData({ isPlaying: false, currentBeat: 0, currentSubBeat: 0 })
    this._currentBeat = 0
    this._currentSubBeat = 0
    if (this.beatTimer) {
      clearTimeout(this.beatTimer)
      this.beatTimer = null
    }

    if (this.practiceStartTime) {
      const practiceTime = Math.floor((Date.now() - this.practiceStartTime) / 60000)
      if (practiceTime > 0) {
        const totalPracticeTime = this.data.totalPracticeTime + practiceTime
        this.setData({ totalPracticeTime })
        wx.setStorageSync('metronomePracticeTime', totalPracticeTime)
      }
      this.practiceStartTime = null
    }
  },

  // 普通节拍模式
  playBeat() {
    if (!this.data.isPlaying) return

    const beat = this._currentBeat
    const { beatPattern, currentTimeSignature } = this.data
    const beatType = beatPattern[beat] || 'weak'

    this.setData({ currentBeat: beat })
    this.playClick(beatType)

    this._currentBeat = (beat + 1) % currentTimeSignature.beats

    const interval = 60000 / this.data.bpm
    this.beatTimer = setTimeout(() => this.playBeat(), interval)
  },

  // 基础节奏型模式 - 每拍内循环节奏型
  playBasicRhythm() {
    if (!this.data.isPlaying || !this.data.currentBasicRhythm) return

    const rhythm = this.data.currentBasicRhythm
    const subdivision = rhythm.subdivision
    const subBeat = this._currentSubBeat
    const beat = this._currentBeat
    const beatsPerMeasure = this.data.beatsPerMeasure

    // 使用自定义的强弱模式
    const dotIndex = beat * subdivision.length + subBeat
    const accent = this.data.rhythmBeatPattern[dotIndex] || subdivision[subBeat].accent

    this.setData({ currentBeat: beat, currentSubBeat: subBeat })
    this.playClick(accent)

    // 计算下一个细分
    const nextSubBeat = (subBeat + 1) % subdivision.length
    if (nextSubBeat === 0) {
      this._currentBeat = (beat + 1) % beatsPerMeasure
    }
    this._currentSubBeat = nextSubBeat

    // 计算时间间隔
    const beatDuration = 60000 / this.data.bpm
    const interval = beatDuration * subdivision[subBeat].duration

    this.beatTimer = setTimeout(() => this.playBasicRhythm(), interval)
  },

  playClick(beatType = 'weak') {
    try {
      if (!this.audioContext) {
        this.audioContext = wx.createWebAudioContext()
      }

      const ctx = this.audioContext

      // 每次播放前尝试 resume
      if (ctx.resume) {
        ctx.resume()
      }

      const now = ctx.currentTime
      const masterVolume = this.data.volume
      const typeConfig = BEAT_TYPES[beatType]
      const duration = typeConfig.duration || 0.1

      // 主振荡器
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(typeConfig.freq, now)

      // 音量包络 - 大幅提高音量
      const volume = typeConfig.volume * masterVolume * 10
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(volume, now + 0.003)
      gain.gain.setValueAtTime(volume, now + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      // 添加高频泛音增强清脆度
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(typeConfig.freq * 2, now)
      gain2.gain.setValueAtTime(0, now)
      gain2.gain.linearRampToValueAtTime(volume * 0.5, now + 0.003)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.6)

      // 添加低频增加厚度
      const osc3 = ctx.createOscillator()
      const gain3 = ctx.createGain()
      osc3.type = 'sine'
      osc3.frequency.setValueAtTime(typeConfig.freq * 0.5, now)
      gain3.gain.setValueAtTime(0, now)
      gain3.gain.linearRampToValueAtTime(volume * 0.6, now + 0.003)
      gain3.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.5)

      // 连接并播放
      osc.connect(gain)
      osc2.connect(gain2)
      osc3.connect(gain3)
      gain.connect(ctx.destination)
      gain2.connect(ctx.destination)
      gain3.connect(ctx.destination)

      osc.start(now)
      osc2.start(now)
      osc3.start(now)
      osc.stop(now + duration + 0.01)
      osc2.stop(now + duration + 0.01)
      osc3.stop(now + duration + 0.01)
    } catch (e) {
      console.error('playClick 错误:', e)
    }
  },

  adjustBpm(e) {
    const action = e.currentTarget.dataset.action
    let bpm = this.data.bpm
    if (action === 'increase') {
      bpm = Math.min(240, bpm + 5)
    } else if (action === 'decrease') {
      bpm = Math.max(30, bpm - 5)
    }
    this.setData({ bpm })
  },

  fineTuneBpm(e) {
    const action = e.currentTarget.dataset.action
    let bpm = this.data.bpm
    if (action === 'increase') {
      bpm = Math.min(240, bpm + 1)
    } else {
      bpm = Math.max(30, bpm - 1)
    }
    this.setData({ bpm })
  },

  selectTimeSignature(e) {
    const index = e.currentTarget.dataset.index
    const newTimeSignature = this.data.timeSignatures[index]
    const beatPattern = getDefaultBeatPattern(newTimeSignature.beats)

    this._currentBeat = 0
    this.setData({
      currentTimeSignature: newTimeSignature,
      currentBeat: 0,
      beatPattern,
      beatsPerMeasure: newTimeSignature.beats
    })
  },

  selectTempo(e) {
    const index = e.currentTarget.dataset.index
    const preset = this.data.tempoPresets[index]
    this.setData({ bpm: preset.bpm })
  },

  toggleRhythmSection() {
    this.setData({ showRhythmSection: !this.data.showRhythmSection })
  },

  // 选择基础节奏型
  selectBasicRhythm(e) {
    const index = e.currentTarget.dataset.index
    const rhythm = this.data.basicRhythmPatterns[index]

    if (this.data.isPlaying) {
      this.stopMetronome()
    }

    // 计算总细分点数：每拍的细分数 × 每小节拍数
    const subdivisionCount = rhythm.subdivision.length
    const totalDots = subdivisionCount * this.data.beatsPerMeasure
    const totalSubdivisionDots = []
    const rhythmBeatPattern = []

    for (let i = 0; i < totalDots; i++) {
      totalSubdivisionDots.push(i)
      // 初始化每个细分的强弱
      const beatIndex = Math.floor(i / subdivisionCount)
      const subIndex = i % subdivisionCount
      let accent = rhythm.subdivision[subIndex].accent
      // 小节第一拍第一个音加强
      if (i === 0) {
        accent = 'strong'
      } else if (subIndex === 0) {
        // 其他拍的第一个音
        accent = rhythm.subdivision[subIndex].accent === 'strong' ? 'medium' : rhythm.subdivision[subIndex].accent
      }
      rhythmBeatPattern.push(accent)
    }

    this._currentSubBeat = 0
    this._currentBeat = 0
    this.setData({
      currentBasicRhythm: rhythm,
      currentBeat: 0,
      currentSubBeat: 0,
      totalSubdivisionDots,
      rhythmBeatPattern
    })
  },

  // 清除节奏型选择
  clearBasicRhythm() {
    this._currentSubBeat = 0
    this._currentBeat = 0
    this.setData({
      currentBasicRhythm: null,
      currentBeat: 0,
      currentSubBeat: 0,
      totalSubdivisionDots: []
    })
  },

  toggleEditBeat() {
    this.setData({ editingBeat: !this.data.editingBeat })
  },

  // 点击拍子显示选择菜单
  onBeatTap(e) {
    if (!this.data.editingBeat) return
    const index = e.currentTarget.dataset.index
    this.setData({
      showBeatTypeSelector: true,
      selectedBeatIndex: index,
      isRhythmBeatEdit: false
    })
  },

  // 点击节奏型细分点显示选择菜单
  onRhythmBeatTap(e) {
    if (!this.data.editingBeat) return
    const index = e.currentTarget.dataset.index
    this.setData({
      showBeatTypeSelector: true,
      selectedBeatIndex: index,
      isRhythmBeatEdit: true
    })
  },

  // 选择强弱类型
  selectBeatType(e) {
    const type = e.currentTarget.dataset.type
    const index = this.data.selectedBeatIndex
    if (index >= 0) {
      if (this.data.isRhythmBeatEdit) {
        // 节奏型模式
        const rhythmBeatPattern = [...this.data.rhythmBeatPattern]
        rhythmBeatPattern[index] = type
        this.setData({
          rhythmBeatPattern,
          showBeatTypeSelector: false,
          selectedBeatIndex: -1
        })
      } else {
        // 普通模式
        const beatPattern = [...this.data.beatPattern]
        beatPattern[index] = type
        this.setData({
          beatPattern,
          showBeatTypeSelector: false,
          selectedBeatIndex: -1
        })
      }
    }
  },

  // 关闭选择菜单
  closeBeatTypeSelector() {
    this.setData({
      showBeatTypeSelector: false,
      selectedBeatIndex: -1
    })
  },

  cycleBeatType(e) {
    const index = e.currentTarget.dataset.index
    const beatPattern = [...this.data.beatPattern]
    const currentType = beatPattern[index]

    const cycle = ['strong', 'medium', 'weak']
    const currentIndex = cycle.indexOf(currentType)
    const nextIndex = (currentIndex + 1) % cycle.length
    beatPattern[index] = cycle[nextIndex]

    this.setData({ beatPattern })
  },

  resetBeatPattern() {
    const beatPattern = getDefaultBeatPattern(this.data.currentTimeSignature.beats)
    this.setData({ beatPattern })
  },

  onVolumeChange(e) {
    this.setData({ volume: e.detail.value / 100 })
  },

  onTapTempo() {
    const now = Date.now()
    if (this.lastTapTime) {
      const interval = now - this.lastTapTime
      if (interval < 2000) {
        const bpm = Math.round(60000 / interval)
        if (bpm >= 30 && bpm <= 240) {
          this.setData({ bpm })
        }
      }
    }
    this.lastTapTime = now
  },

  goBack() {
    this.stopMetronome()
    wx.reLaunch({ url: '/pages/index/index' })
  }
})
