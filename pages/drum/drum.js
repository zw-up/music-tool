// pages/drum/drum.js

// 鼓声合成参数
const DRUM_SOUNDS = {
  kick: {
    name: '底鼓', emoji: '🥁',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    synth: { type: 'kick', freq: 150, decay: 0.4 }
  },
  snare: {
    name: '军鼓', emoji: '🪘',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    synth: { type: 'snare', freq: 200, decay: 0.2 }
  },
  hihat: {
    name: '踩镲', emoji: '🔔',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    synth: { type: 'hihat', freq: 800, decay: 0.08 }
  },
  openhat: {
    name: '开镲', emoji: '💿',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    synth: { type: 'hihat', freq: 800, decay: 0.3 }
  },
  ride: {
    name: '骑镲', emoji: '🛎',
    color: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    synth: { type: 'hihat', freq: 1000, decay: 0.5 }
  },
  crash: {
    name: '吊镲', emoji: '💥',
    color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    synth: { type: 'hihat', freq: 600, decay: 0.8 }
  },
  tomHi: {
    name: '高筒鼓', emoji: '🎯',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    synth: { type: 'tom', freq: 300, decay: 0.25 }
  },
  tomMid: {
    name: '中筒鼓', emoji: '⭕',
    color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    synth: { type: 'tom', freq: 200, decay: 0.3 }
  },
  tomLow: {
    name: '低筒鼓', emoji: '🟤',
    color: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    synth: { type: 'tom', freq: 120, decay: 0.35 }
  }
}

// 节奏型定义 (16步序列器，每步为十六分音符)
// kick, snare, hihat 行
const RHYTHM_PATTERNS = [
  {
    name: '基本摇滚',
    desc: 'Rock Beat — 最经典的摇滚节奏',
    timeSignature: '4/4',
    steps: 8,
    tracks: {
      hihat:  [1,1,1,1,1,1,1,1],
      snare:  [0,0,1,0,0,0,1,0],
      kick:   [1,0,0,0,1,0,0,0]
    }
  },
  {
    name: '流行节奏',
    desc: 'Pop Beat — 轻快明亮的流行风格',
    timeSignature: '4/4',
    steps: 8,
    tracks: {
      hihat:  [1,1,1,1,1,1,1,1],
      snare:  [0,0,1,0,0,0,1,0],
      kick:   [1,0,0,1,1,0,0,0]
    }
  },
  {
    name: '放克节奏',
    desc: 'Funk Beat — 切分重拍、律动感强',
    timeSignature: '4/4',
    steps: 16,
    tracks: {
      hihat:  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      snare:  [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
      kick:   [1,0,0,1,0,0,1,0,0,0,1,0,0,0,0,1]
    }
  },
  {
    name: '迪斯科',
    desc: 'Disco — 底鼓四连踩，踩镲八分音符',
    timeSignature: '4/4',
    steps: 8,
    tracks: {
      openhat:[0,1,0,1,0,1,0,1],
      snare:  [0,0,1,0,0,0,1,0],
      kick:   [1,0,1,0,1,0,1,0]
    }
  },
  {
    name: '雷鬼',
    desc: 'Reggae — 反拍重音，慵懒自在',
    timeSignature: '4/4',
    steps: 8,
    tracks: {
      hihat:  [1,1,1,1,1,1,1,1],
      snare:  [0,0,0,1,0,0,0,1],
      kick:   [1,0,0,0,1,0,1,0]
    }
  },
  {
    name: 'Bossa Nova',
    desc: 'Bossa — 巴西波萨诺瓦风格',
    timeSignature: '4/4',
    steps: 16,
    tracks: {
      ride:   [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0],
      snare:  [0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0],
      kick:   [1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0]
    }
  },
  {
    name: '三连音摇滚',
    desc: 'Shuffle — 三连音律动，蓝调风格',
    timeSignature: '4/4',
    steps: 12,
    tracks: {
      hihat:  [1,0,1,1,0,1,1,0,1,1,0,1],
      snare:  [0,0,0,1,0,0,0,0,0,1,0,0],
      kick:   [1,0,0,0,0,0,1,0,0,0,0,0]
    }
  },
  {
    name: '华尔兹',
    desc: 'Waltz — 优雅的三拍子舞曲',
    timeSignature: '3/4',
    steps: 6,
    tracks: {
      hihat:  [1,1,1,1,1,1],
      snare:  [0,0,1,0,0,1],
      kick:   [1,0,0,0,0,0]
    }
  }
]

Page({
  data: {
    drums: [],
    activeDrum: '',
    patterns: RHYTHM_PATTERNS,
    currentPattern: 0,
    bpm: 100,
    isPlaying: false,
    currentStep: -1,
    currentBeats: []
  },

  onLoad() {
    // 构建鼓列表
    const drums = Object.keys(DRUM_SOUNDS).map(id => ({
      id,
      ...DRUM_SOUNDS[id]
    }))
    this.setData({ drums })
    this.audioCtx = null
    this.playTimer = null
    this.updateBeatVisual()
  },

  onUnload() {
    this.stopPlay()
    if (this.audioCtx) {
      this.audioCtx = null
    }
  },

  getAudioContext() {
    if (!this.audioCtx) {
      this.audioCtx = wx.createWebAudioContext()
    }
    return this.audioCtx
  },

  // 合成鼓声
  playDrumSound(drumId) {
    const drum = DRUM_SOUNDS[drumId]
    if (!drum) return
    const ctx = this.getAudioContext()
    const now = ctx.currentTime
    const synth = drum.synth

    if (synth.type === 'kick') {
      // 底鼓：低频正弦波 + 快速下降
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(synth.freq, now)
      osc.frequency.exponentialRampToValueAtTime(40, now + synth.decay)
      gain.gain.setValueAtTime(1.0, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + synth.decay)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + synth.decay)
    } else if (synth.type === 'snare') {
      // 军鼓：噪音 + 短正弦波
      const bufferSize = ctx.sampleRate * synth.decay
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2)
      }
      const noise = ctx.createBufferSource()
      noise.buffer = buffer
      const noiseGain = ctx.createGain()
      noiseGain.gain.setValueAtTime(0.7, now)
      noiseGain.gain.exponentialRampToValueAtTime(0.01, now + synth.decay)
      noise.connect(noiseGain)
      noiseGain.connect(ctx.destination)
      noise.start(now)

      // 音调部分
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(synth.freq, now)
      osc.frequency.exponentialRampToValueAtTime(80, now + synth.decay * 0.5)
      oscGain.gain.setValueAtTime(0.5, now)
      oscGain.gain.exponentialRampToValueAtTime(0.01, now + synth.decay * 0.5)
      osc.connect(oscGain)
      oscGain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + synth.decay)
    } else if (synth.type === 'hihat') {
      // 镲类：带通滤波噪音
      const bufferSize = ctx.sampleRate * synth.decay
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.5)
      }
      const noise = ctx.createBufferSource()
      noise.buffer = buffer
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(synth.freq, now)
      filter.Q.setValueAtTime(1.0, now)
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.5, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + synth.decay)
      noise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      noise.start(now)
    } else if (synth.type === 'tom') {
      // 筒鼓：中频正弦波 + 适中衰减
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(synth.freq, now)
      osc.frequency.exponentialRampToValueAtTime(synth.freq * 0.4, now + synth.decay)
      gain.gain.setValueAtTime(0.8, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + synth.decay)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + synth.decay)
    }
  },

  // 点击鼓面
  tapDrum(e) {
    const id = e.currentTarget.dataset.id
    this.setData({ activeDrum: id })
    this.playDrumSound(id)
    wx.vibrateShort({ type: 'light' })
    // 短暂高亮后恢复
    setTimeout(() => {
      if (this.data.activeDrum === id) {
        this.setData({ activeDrum: '' })
      }
    }, 200)
  },

  // 选择节奏型
  selectPattern(e) {
    const index = e.currentTarget.dataset.index
    const wasPlaying = this.data.isPlaying
    if (wasPlaying) {
      this.stopPlay()
    }
    this.setData({ currentPattern: index })
    this.updateBeatVisual()
    if (wasPlaying) {
      setTimeout(() => this.startPlay(), 100)
    }
  },

  // 更新节拍可视化数据
  updateBeatVisual() {
    const pattern = RHYTHM_PATTERNS[this.data.currentPattern]
    const trackNames = { kick: '底鼓', snare: '军鼓', hihat: '踩镲', openhat: '开镲', ride: '骑镲' }
    const beats = Object.keys(pattern.tracks).map(key => ({
      label: trackNames[key] || key,
      drumId: key,
      cells: pattern.tracks[key]
    }))
    this.setData({ currentBeats: beats })
  },

  // BPM 变更
  onBpmChange(e) {
    const bpm = e.detail.value
    this.setData({ bpm })
    if (this.data.isPlaying) {
      this.stopPlay()
      this.startPlay()
    }
  },

  setBpm(e) {
    const bpm = parseInt(e.currentTarget.dataset.bpm)
    this.setData({ bpm })
    if (this.data.isPlaying) {
      this.stopPlay()
      this.startPlay()
    }
  },

  // 播放/停止
  togglePlay() {
    if (this.data.isPlaying) {
      this.stopPlay()
    } else {
      this.startPlay()
    }
  },

  startPlay() {
    const pattern = RHYTHM_PATTERNS[this.data.currentPattern]
    const steps = pattern.steps
    // 每步间隔：一拍 = 60/bpm 秒，每拍的细分取决于步数和拍号
    // 简化：8步 = 每步是八分音符，16步 = 每步是十六分音符
    const beatsPerMeasure = pattern.timeSignature === '3/4' ? 3 : 4
    const beatDuration = 60 / this.data.bpm // 四分音符时长
    const stepsPerBeat = steps / beatsPerMeasure
    const stepDuration = beatDuration / stepsPerBeat * 1000 // 毫秒

    let currentStep = 0
    this.setData({ isPlaying: true, currentStep: 0 })

    // 立即播放第一步
    this.playStep(pattern, 0)

    this.playTimer = setInterval(() => {
      currentStep = (currentStep + 1) % steps
      this.setData({ currentStep })
      this.playStep(pattern, currentStep)
    }, stepDuration)
  },

  playStep(pattern, step) {
    const tracks = pattern.tracks
    Object.keys(tracks).forEach(drumId => {
      if (tracks[drumId][step]) {
        this.playDrumSound(drumId)
      }
    })
  },

  stopPlay() {
    if (this.playTimer) {
      clearInterval(this.playTimer)
      this.playTimer = null
    }
    this.setData({ isPlaying: false, currentStep: -1 })
  }
})
