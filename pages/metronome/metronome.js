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
const BEAT_TYPES = {
  strong: { freq: 1200, volume: 1.0, vibrate: 'medium', label: '强' },
  medium: { freq: 1000, volume: 0.7, vibrate: 'light', label: '中' },
  weak: { freq: 800, volume: 0.5, vibrate: 'light', label: '弱' }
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
      { duration: 0.25, accent: 'medium' },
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
    totalSubdivisionDots: [] // 节奏型模式下的所有细分点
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

    // 获取当前细分的强弱
    let accent = subdivision[subBeat].accent
    // 如果是每拍的第一个音且是小节第一拍，加强
    if (subBeat === 0 && beat === 0) {
      accent = 'strong'
    } else if (subBeat === 0) {
      accent = subdivision[subBeat].accent === 'strong' ? 'medium' : subdivision[subBeat].accent
    }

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
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    const now = ctx.currentTime
    const masterVolume = this.data.volume
    const typeConfig = BEAT_TYPES[beatType]

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(typeConfig.freq, now)

    const clickVolume = masterVolume * typeConfig.volume
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(clickVolume, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.08)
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
    for (let i = 0; i < totalDots; i++) {
      totalSubdivisionDots.push(i)
    }

    this._currentSubBeat = 0
    this._currentBeat = 0
    this.setData({
      currentBasicRhythm: rhythm,
      currentBeat: 0,
      currentSubBeat: 0,
      totalSubdivisionDots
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
