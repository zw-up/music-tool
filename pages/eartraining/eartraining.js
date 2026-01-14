// pages/eartraining/eartraining.js

// 音名列表
const NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 音程数据
const INTERVALS = [
  { name: '纯一度', semitones: 0 },
  { name: '小二度', semitones: 1 },
  { name: '大二度', semitones: 2 },
  { name: '小三度', semitones: 3 },
  { name: '大三度', semitones: 4 },
  { name: '纯四度', semitones: 5 },
  { name: '增四度', semitones: 6 },
  { name: '纯五度', semitones: 7 },
  { name: '小六度', semitones: 8 },
  { name: '大六度', semitones: 9 },
  { name: '小七度', semitones: 10 },
  { name: '大七度', semitones: 11 },
  { name: '纯八度', semitones: 12 }
]

// MIDI音符转频率
function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

// 音名转MIDI
function noteToMidi(noteName, octave) {
  const noteIndex = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].indexOf(noteName)
  return (octave + 1) * 12 + noteIndex
}

// 根据八度范围生成音符列表
function generateNotesForOctave(octaveRange) {
  const notes = []
  let octaves = []

  switch (octaveRange) {
    case 'low':
      octaves = [3]
      break
    case 'mid':
      octaves = [4]
      break
    case 'high':
      octaves = [5]
      break
    case 'low-mid':
      octaves = [3, 4]
      break
    case 'mid-high':
      octaves = [4, 5]
      break
    case 'all':
      octaves = [3, 4, 5]
      break
    default:
      octaves = [4]
  }

  octaves.forEach(octave => {
    NOTE_NAMES.forEach(name => {
      const midi = noteToMidi(name, octave)
      notes.push({
        name,
        octave,
        midi,
        frequency: midiToFrequency(midi)
      })
    })
  })

  return notes
}

Page({
  data: {
    mode: 'note', // 'note' 单音识别, 'interval' 音程识别
    modes: [
      { value: 'note', label: '单音识别' },
      { value: 'interval', label: '音程识别' }
    ],
    // 八度范围选项
    octaveRange: 'mid',
    octaveOptions: [
      { value: 'low', label: '低音', desc: '(C3-B3)' },
      { value: 'mid', label: '中音', desc: '(C4-B4)' },
      { value: 'high', label: '高音', desc: '(C5-B5)' },
      { value: 'low-mid', label: '低+中音', desc: '(C3-B4)' },
      { value: 'mid-high', label: '中+高音', desc: '(C4-B5)' },
      { value: 'all', label: '全部', desc: '(C3-B5)' }
    ],
    currentQuestion: null,
    answered: false,
    isCorrect: false,
    correctAnswer: '',
    stats: {
      total: 0,
      correct: 0
    },
    accuracy: 0,
    pianoKeys: [], // 钢琴键盘数据
    noteOptions: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    intervalOptions: []
  },

  onLoad() {
    // 生成钢琴键盘
    this.generatePianoKeys()

    // 生成音程选项 (常用音程)
    const intervalOptions = [
      { name: '大二度', semitones: 2 },
      { name: '大三度', semitones: 4 },
      { name: '纯四度', semitones: 5 },
      { name: '纯五度', semitones: 7 },
      { name: '大六度', semitones: 9 },
      { name: '纯八度', semitones: 12 }
    ]

    // 加载统计数据
    const stats = wx.getStorageSync('earTrainingStats') || { total: 0, correct: 0 }

    this.setData({
      intervalOptions,
      stats,
      accuracy: stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0
    })

    this.audioContext = wx.createWebAudioContext()
  },

  onUnload() {
    const app = getApp()
    if (app && app.globalData) {
      app.globalData.earTrainingStats = this.data.stats
    }
  },

  // 生成钢琴键盘数据
  generatePianoKeys() {
    const keys = []
    const whiteNotes = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
    const blackNotes = ['C#', 'D#', '', 'F#', 'G#', 'A#', '']

    // 生成三个八度的键 (C3-B5)
    for (let octave = 3; octave <= 5; octave++) {
      whiteNotes.forEach((note, index) => {
        const midi = noteToMidi(note, octave)
        keys.push({
          type: 'white',
          note: note,
          octave: octave,
          midi: midi,
          frequency: midiToFrequency(midi)
        })

        // 添加黑键
        if (blackNotes[index]) {
          const blackMidi = noteToMidi(blackNotes[index], octave)
          keys.push({
            type: 'black',
            note: blackNotes[index],
            octave: octave,
            midi: blackMidi,
            frequency: midiToFrequency(blackMidi)
          })
        }
      })
    }

    this.setData({ pianoKeys: keys })
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({
      mode,
      currentQuestion: null,
      answered: false
    })
  },

  // 切换八度范围
  switchOctaveRange(e) {
    const octaveRange = e.currentTarget.dataset.range
    this.setData({
      octaveRange,
      currentQuestion: null,
      answered: false
    })
  },

  // 开始练习
  startPractice() {
    if (this.data.mode === 'note') {
      this.generateNoteQuestion()
    } else {
      this.generateIntervalQuestion()
    }
  },

  // 生成单音题目
  generateNoteQuestion() {
    const notes = generateNotesForOctave(this.data.octaveRange)
    const randomIndex = Math.floor(Math.random() * notes.length)
    const note = notes[randomIndex]

    this.setData({
      currentQuestion: {
        type: 'note',
        note: note.name,
        frequency: note.frequency,
        octave: note.octave
      },
      answered: false,
      isCorrect: false
    })

    // 播放音符
    setTimeout(() => {
      this.playPianoNote(note.frequency)
    }, 300)
  },

  // 生成音程题目
  generateIntervalQuestion() {
    const intervals = this.data.intervalOptions
    const randomInterval = intervals[Math.floor(Math.random() * intervals.length)]

    // 根据八度范围生成基础音
    const notes = generateNotesForOctave(this.data.octaveRange)
    // 选择基础音时，确保加上音程后不超出范围
    const maxSemitones = randomInterval.semitones
    const validNotes = notes.filter(n => {
      const targetMidi = n.midi + maxSemitones
      return targetMidi <= noteToMidi('B', 5) // 不超过 B5
    })

    if (validNotes.length === 0) {
      // 如果没有有效音符，使用默认范围
      this.generateIntervalQuestion()
      return
    }

    const baseNote = validNotes[Math.floor(Math.random() * validNotes.length)]
    const targetMidi = baseNote.midi + randomInterval.semitones
    const targetFrequency = midiToFrequency(targetMidi)

    this.setData({
      currentQuestion: {
        type: 'interval',
        interval: randomInterval,
        baseNote: baseNote,
        baseFrequency: baseNote.frequency,
        targetFrequency: targetFrequency
      },
      answered: false,
      isCorrect: false
    })

    // 播放音程
    setTimeout(() => {
      this.playInterval(baseNote.frequency, targetFrequency)
    }, 300)
  },

  // 播放钢琴音符 - 模拟钢琴音色
  playPianoNote(frequency, duration = 1.5) {
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    const now = ctx.currentTime

    // 创建多个振荡器模拟钢琴泛音
    const oscillators = []
    const gains = []

    // 基音 + 泛音
    const harmonics = [1, 2, 3, 4, 5, 6]
    const harmonicGains = [1, 0.5, 0.25, 0.15, 0.1, 0.05]

    harmonics.forEach((h, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(frequency * h, now)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, now)
      // 钢琴式包络 - 快速起音，长衰减
      gain.gain.linearRampToValueAtTime(0.3 * harmonicGains[i], now + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.15 * harmonicGains[i], now + 0.1)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc.connect(gain)
      oscillators.push(osc)
      gains.push(gain)
    })

    // 混合器
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.5, now)

    gains.forEach(g => g.connect(masterGain))
    masterGain.connect(ctx.destination)

    // 开始播放
    oscillators.forEach(osc => {
      osc.start(now)
      osc.stop(now + duration)
    })
  },

  // 播放音程
  playInterval(freq1, freq2) {
    // 先播放第一个音
    this.playPianoNote(freq1, 1.0)
    // 0.8秒后播放第二个音
    setTimeout(() => {
      this.playPianoNote(freq2, 1.0)
    }, 800)
  },

  // 重新播放
  replay() {
    if (!this.data.currentQuestion) return

    if (this.data.currentQuestion.type === 'note') {
      this.playPianoNote(this.data.currentQuestion.frequency)
    } else {
      this.playInterval(
        this.data.currentQuestion.baseFrequency,
        this.data.currentQuestion.targetFrequency
      )
    }
  },

  // 点击钢琴键
  onKeyTap(e) {
    const { frequency } = e.currentTarget.dataset
    this.playPianoNote(frequency)
  },

  // 选择音名答案
  selectNoteAnswer(e) {
    if (this.data.answered || !this.data.currentQuestion) return

    const answer = e.currentTarget.dataset.note
    const correct = this.data.currentQuestion.note
    const isCorrect = answer === correct

    this.updateStats(isCorrect)

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer: correct
    })

    wx.vibrateShort({ type: isCorrect ? 'light' : 'heavy' })
  },

  // 选择音程答案
  selectIntervalAnswer(e) {
    if (this.data.answered || !this.data.currentQuestion) return

    const answer = e.currentTarget.dataset.interval
    const correct = this.data.currentQuestion.interval.name
    const isCorrect = answer === correct

    this.updateStats(isCorrect)

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer: correct
    })

    wx.vibrateShort({ type: isCorrect ? 'light' : 'heavy' })
  },

  // 更新统计
  updateStats(isCorrect) {
    const stats = { ...this.data.stats }
    stats.total++
    if (isCorrect) {
      stats.correct++
    }

    this.setData({
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100)
    })

    wx.setStorageSync('earTrainingStats', stats)
  },

  // 下一题
  nextQuestion() {
    this.startPractice()
  },

  // 重置统计
  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置听音练习的统计数据吗?',
      success: (res) => {
        if (res.confirm) {
          const stats = { total: 0, correct: 0 }
          this.setData({ stats, accuracy: 0 })
          wx.setStorageSync('earTrainingStats', stats)
        }
      }
    })
  },

  // 返回首页
  goBack() {
    wx.reLaunch({ url: '/pages/index/index' })
  }
})
