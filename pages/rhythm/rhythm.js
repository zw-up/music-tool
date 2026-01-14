// pages/rhythm/rhythm.js

// 基础节奏型
const RHYTHM_PATTERNS = [
  {
    name: '全音符',
    beats: [1, 0, 0, 0],
    display: '○ - - -',
    difficulty: 1
  },
  {
    name: '二分音符',
    beats: [1, 0, 1, 0],
    display: '● - ● -',
    difficulty: 1
  },
  {
    name: '四分音符',
    beats: [1, 1, 1, 1],
    display: '● ● ● ●',
    difficulty: 1
  },
  {
    name: '八分音符',
    beats: [1, 0.5, 1, 0.5, 1, 0.5, 1, 0.5],
    display: '●○ ●○ ●○ ●○',
    difficulty: 2
  },
  {
    name: '附点四分',
    beats: [1.5, 0.5, 1.5, 0.5],
    display: '●. ○ ●. ○',
    difficulty: 2
  },
  {
    name: '切分节奏',
    beats: [0.5, 1, 0.5, 0.5, 1, 0.5],
    display: '○●○ ○●○',
    difficulty: 3
  },
  {
    name: '三连音',
    beats: [0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34],
    display: '●●● ●●● ●●● ●●●',
    difficulty: 3
  },
  {
    name: '十六分音符',
    beats: [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25],
    display: '●●●● ●●●● ●●●● ●●●●',
    difficulty: 4
  }
]

// 常用节奏组合练习
const RHYTHM_EXERCISES = [
  {
    name: '基础四拍',
    pattern: [1, 1, 1, 1],
    bpm: 60,
    description: '稳定的四分音符节奏'
  },
  {
    name: '摇滚节奏',
    pattern: [1, 0, 0.5, 0.5, 1, 0, 0.5, 0.5],
    bpm: 80,
    description: '经典摇滚拨弦节奏'
  },
  {
    name: '民谣分解',
    pattern: [1, 0.5, 0.5, 1, 0.5, 0.5],
    bpm: 70,
    description: '民谣常用分解和弦节奏'
  },
  {
    name: '流行扫弦',
    pattern: [1, 0, 0.5, 1, 0.5],
    bpm: 90,
    description: '流行歌曲常用扫弦节奏'
  }
]

Page({
  data: {
    patterns: RHYTHM_PATTERNS,
    exercises: RHYTHM_EXERCISES,
    currentPattern: null,
    currentExercise: null,
    isPlaying: false,
    bpm: 80,
    currentBeat: -1,
    practiceMode: 'pattern', // 'pattern' 或 'exercise'
    stats: {
      total: 0,
      correct: 0
    },
    accuracy: 0
  },

  onLoad() {
    this.audioContext = wx.createWebAudioContext()
    const stats = wx.getStorageSync('rhythmStats') || { total: 0, correct: 0 }
    this.setData({
      stats,
      accuracy: stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0
    })
  },

  onUnload() {
    this.stopRhythm()
  },

  // 选择节奏型
  selectPattern(e) {
    const index = e.currentTarget.dataset.index
    this.stopRhythm()
    this.setData({
      currentPattern: this.data.patterns[index],
      currentExercise: null,
      practiceMode: 'pattern',
      currentBeat: -1
    })
  },

  // 选择练习
  selectExercise(e) {
    const index = e.currentTarget.dataset.index
    this.stopRhythm()
    const exercise = this.data.exercises[index]
    this.setData({
      currentExercise: exercise,
      currentPattern: null,
      practiceMode: 'exercise',
      bpm: exercise.bpm,
      currentBeat: -1
    })
  },

  // 播放节奏
  playRhythm() {
    if (this.data.isPlaying) {
      this.stopRhythm()
      return
    }

    const pattern = this.data.currentPattern || this.data.currentExercise
    if (!pattern) {
      wx.showToast({ title: '请先选择节奏型', icon: 'none' })
      return
    }

    this.setData({ isPlaying: true, currentBeat: 0 })
    this.startRhythmLoop()
  },

  // 节奏循环
  startRhythmLoop() {
    const pattern = this.data.currentPattern || this.data.currentExercise
    const beats = pattern.beats || pattern.pattern
    const beatDuration = 60000 / this.data.bpm

    let beatIndex = 0

    const playBeat = () => {
      if (!this.data.isPlaying) return

      const beat = beats[beatIndex]
      if (beat > 0) {
        this.playClick(beat >= 1)
      }

      this.setData({ currentBeat: beatIndex })

      beatIndex = (beatIndex + 1) % beats.length

      // 计算下一拍的延迟
      const nextBeat = beats[beatIndex] || 1
      const delay = beatDuration * (beat || 0.25)

      this.beatTimer = setTimeout(playBeat, delay)
    }

    playBeat()
  },

  // 停止节奏
  stopRhythm() {
    this.setData({ isPlaying: false, currentBeat: -1 })
    if (this.beatTimer) {
      clearTimeout(this.beatTimer)
      this.beatTimer = null
    }
  },

  // 播放点击声
  playClick(isAccent = false) {
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    const now = ctx.currentTime

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(isAccent ? 1000 : 800, now)

    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(isAccent ? 0.5 : 0.3, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.1)
  },

  // 调整BPM
  adjustBpm(e) {
    const action = e.currentTarget.dataset.action
    let bpm = this.data.bpm
    if (action === 'increase') {
      bpm = Math.min(200, bpm + 5)
    } else {
      bpm = Math.max(40, bpm - 5)
    }
    this.setData({ bpm })
  },

  // 重置统计
  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置节奏练习的统计数据吗?',
      success: (res) => {
        if (res.confirm) {
          const stats = { total: 0, correct: 0 }
          this.setData({ stats, accuracy: 0 })
          wx.setStorageSync('rhythmStats', stats)
        }
      }
    })
  },

  // 返回首页
  goBack() {
    this.stopRhythm()
    wx.reLaunch({ url: '/pages/index/index' })
  }
})
