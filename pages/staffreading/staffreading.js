// pages/staffreading/staffreading.js

// 音符数据 - 高音谱表常见音符位置
// onLine: true表示在线上，false表示在线间
const TREBLE_NOTES = [
  { note: 'C4', name: 'C', octave: 4, position: -2, ledgerLines: 1, onLine: true, posDesc: '下加一线' },
  { note: 'D4', name: 'D', octave: 4, position: -1, ledgerLines: 0, onLine: false, posDesc: '下加一间' },
  { note: 'E4', name: 'E', octave: 4, position: 0, ledgerLines: 0, onLine: true, posDesc: '第一线' },
  { note: 'F4', name: 'F', octave: 4, position: 1, ledgerLines: 0, onLine: false, posDesc: '第一间' },
  { note: 'G4', name: 'G', octave: 4, position: 2, ledgerLines: 0, onLine: true, posDesc: '第二线' },
  { note: 'A4', name: 'A', octave: 4, position: 3, ledgerLines: 0, onLine: false, posDesc: '第二间' },
  { note: 'B4', name: 'B', octave: 4, position: 4, ledgerLines: 0, onLine: true, posDesc: '第三线' },
  { note: 'C5', name: 'C', octave: 5, position: 5, ledgerLines: 0, onLine: false, posDesc: '第三间' },
  { note: 'D5', name: 'D', octave: 5, position: 6, ledgerLines: 0, onLine: true, posDesc: '第四线' },
  { note: 'E5', name: 'E', octave: 5, position: 7, ledgerLines: 0, onLine: false, posDesc: '第四间' },
  { note: 'F5', name: 'F', octave: 5, position: 8, ledgerLines: 0, onLine: true, posDesc: '第五线' },
  { note: 'G5', name: 'G', octave: 5, position: 9, ledgerLines: 0, onLine: false, posDesc: '上加一间' },
  { note: 'A5', name: 'A', octave: 5, position: 10, ledgerLines: 1, onLine: true, posDesc: '上加一线' }
]

// 低音谱表音符位置
const BASS_NOTES = [
  { note: 'E2', name: 'E', octave: 2, position: -2, ledgerLines: 1, onLine: true, posDesc: '下加一线' },
  { note: 'F2', name: 'F', octave: 2, position: -1, ledgerLines: 0, onLine: false, posDesc: '下加一间' },
  { note: 'G2', name: 'G', octave: 2, position: 0, ledgerLines: 0, onLine: true, posDesc: '第一线' },
  { note: 'A2', name: 'A', octave: 2, position: 1, ledgerLines: 0, onLine: false, posDesc: '第一间' },
  { note: 'B2', name: 'B', octave: 2, position: 2, ledgerLines: 0, onLine: true, posDesc: '第二线' },
  { note: 'C3', name: 'C', octave: 3, position: 3, ledgerLines: 0, onLine: false, posDesc: '第二间' },
  { note: 'D3', name: 'D', octave: 3, position: 4, ledgerLines: 0, onLine: true, posDesc: '第三线' },
  { note: 'E3', name: 'E', octave: 3, position: 5, ledgerLines: 0, onLine: false, posDesc: '第三间' },
  { note: 'F3', name: 'F', octave: 3, position: 6, ledgerLines: 0, onLine: true, posDesc: '第四线' },
  { note: 'G3', name: 'G', octave: 3, position: 7, ledgerLines: 0, onLine: false, posDesc: '第四间' },
  { note: 'A3', name: 'A', octave: 3, position: 8, ledgerLines: 0, onLine: true, posDesc: '第五线' },
  { note: 'B3', name: 'B', octave: 3, position: 9, ledgerLines: 0, onLine: false, posDesc: '上加一间' },
  { note: 'C4', name: 'C', octave: 4, position: 10, ledgerLines: 1, onLine: true, posDesc: '上加一线' }
]

// 调号数据 - 升号调
const SHARP_KEYS = [
  { name: 'C大调', sharps: 0, positions: [] },
  { name: 'G大调', sharps: 1, positions: [8] },           // F#
  { name: 'D大调', sharps: 2, positions: [8, 5] },        // F#, C#
  { name: 'A大调', sharps: 3, positions: [8, 5, 9] },     // F#, C#, G#
  { name: 'E大调', sharps: 4, positions: [8, 5, 9, 6] },  // F#, C#, G#, D#
  { name: 'B大调', sharps: 5, positions: [8, 5, 9, 6, 3] } // F#, C#, G#, D#, A#
]

// 调号数据 - 降号调
const FLAT_KEYS = [
  { name: 'F大调', flats: 1, positions: [4] },            // Bb
  { name: 'Bb大调', flats: 2, positions: [4, 7] },        // Bb, Eb
  { name: 'Eb大调', flats: 3, positions: [4, 7, 3] },     // Bb, Eb, Ab
  { name: 'Ab大调', flats: 4, positions: [4, 7, 3, 6] },  // Bb, Eb, Ab, Db
  { name: 'Db大调', flats: 5, positions: [4, 7, 3, 6, 2] } // Bb, Eb, Ab, Db, Gb
]

const NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 音高频率 (A4 = 440Hz)
function noteToFrequency(noteName, octave) {
  const noteIndex = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].indexOf(noteName)
  const midi = (octave + 1) * 12 + noteIndex
  return 440 * Math.pow(2, (midi - 69) / 12)
}

Page({
  data: {
    mode: 'note', // 'note' 音符识别, 'keysig' 调号识别
    clef: 'treble', // 'treble' 高音谱号, 'bass' 低音谱号
    currentNote: null,
    notePosition: 0, // 音符在谱表上的位置
    currentKeySignature: null, // 当前调号题目
    answered: false,
    isCorrect: false,
    correctAnswer: '',
    stats: {
      total: 0,
      correct: 0
    },
    accuracy: 0,
    staffLines: [0, 1, 2, 3, 4], // 五条线
    keySignatureOptions: [] // 调号答案选项
  },

  onLoad() {
    const stats = wx.getStorageSync('staffReadingStats') || { total: 0, correct: 0 }
    this.setData({
      stats,
      accuracy: stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0
    })
    this.audioContext = wx.createWebAudioContext()
    this.generateQuestion()
  },

  onUnload() {
    const app = getApp()
    if (app && app.globalData) {
      app.globalData.staffReadingStats = this.data.stats
    }
  },

  // 切换练习模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({
      mode,
      answered: false,
      currentNote: null,
      currentKeySignature: null
    })
    this.generateQuestion()
  },

  // 切换谱号
  switchClef(e) {
    const clef = e.currentTarget.dataset.clef
    this.setData({
      clef,
      answered: false,
      currentNote: null,
      currentKeySignature: null
    })
    this.generateQuestion()
  },

  // 生成新题目
  generateQuestion() {
    if (this.data.mode === 'note') {
      this.generateNoteQuestion()
    } else {
      this.generateKeySignatureQuestion()
    }
  },

  // 生成音符题目
  generateNoteQuestion() {
    const notes = this.data.clef === 'treble' ? TREBLE_NOTES : BASS_NOTES
    const randomIndex = Math.floor(Math.random() * notes.length)
    const note = notes[randomIndex]

    this.setData({
      currentNote: note,
      notePosition: note.position,
      answered: false,
      isCorrect: false
    })

    // 播放音符
    setTimeout(() => {
      this.playNoteSound(note.name, note.octave)
    }, 300)
  },

  // 生成调号题目
  generateKeySignatureQuestion() {
    // 随机选择升号或降号调
    const useSharp = Math.random() > 0.5
    const keys = useSharp ? SHARP_KEYS.slice(1) : FLAT_KEYS // 排除C大调（无升降号）
    const randomIndex = Math.floor(Math.random() * keys.length)
    const keySignature = keys[randomIndex]

    // 生成选项
    const allKeys = [...SHARP_KEYS, ...FLAT_KEYS]
    const options = [keySignature.name]
    while (options.length < 4) {
      const randomKey = allKeys[Math.floor(Math.random() * allKeys.length)]
      if (!options.includes(randomKey.name)) {
        options.push(randomKey.name)
      }
    }
    // 打乱选项顺序
    options.sort(() => Math.random() - 0.5)

    this.setData({
      currentKeySignature: {
        ...keySignature,
        isSharp: useSharp || keySignature.sharps > 0
      },
      keySignatureOptions: options,
      answered: false,
      isCorrect: false
    })
  },

  // 播放音符声音 - 钢琴音色
  playNoteSound(noteName, octave) {
    const frequency = noteToFrequency(noteName, octave)

    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    const now = ctx.currentTime
    const duration = 1.0

    // 创建振荡器 - 模拟钢琴泛音
    const fundamental = ctx.createOscillator()
    fundamental.type = 'sine'
    fundamental.frequency.setValueAtTime(frequency, now)

    const harmonic2 = ctx.createOscillator()
    harmonic2.type = 'sine'
    harmonic2.frequency.setValueAtTime(frequency * 2, now)

    const harmonic3 = ctx.createOscillator()
    harmonic3.type = 'sine'
    harmonic3.frequency.setValueAtTime(frequency * 3, now)

    // 增益节点 - 钢琴包络
    const fundamentalGain = ctx.createGain()
    fundamentalGain.gain.setValueAtTime(0, now)
    fundamentalGain.gain.linearRampToValueAtTime(0.5, now + 0.01)
    fundamentalGain.gain.exponentialRampToValueAtTime(0.3, now + 0.1)
    fundamentalGain.gain.exponentialRampToValueAtTime(0.01, now + duration)

    const harmonic2Gain = ctx.createGain()
    harmonic2Gain.gain.setValueAtTime(0, now)
    harmonic2Gain.gain.linearRampToValueAtTime(0.15, now + 0.01)
    harmonic2Gain.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.7)

    const harmonic3Gain = ctx.createGain()
    harmonic3Gain.gain.setValueAtTime(0, now)
    harmonic3Gain.gain.linearRampToValueAtTime(0.08, now + 0.01)
    harmonic3Gain.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.5)

    // 主音量
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.6, now)

    // 连接节点
    fundamental.connect(fundamentalGain)
    harmonic2.connect(harmonic2Gain)
    harmonic3.connect(harmonic3Gain)

    fundamentalGain.connect(masterGain)
    harmonic2Gain.connect(masterGain)
    harmonic3Gain.connect(masterGain)

    masterGain.connect(ctx.destination)

    // 开始播放
    fundamental.start(now)
    harmonic2.start(now)
    harmonic3.start(now)

    fundamental.stop(now + duration)
    harmonic2.stop(now + duration)
    harmonic3.stop(now + duration)
  },

  // 重新播放音符
  playCurrentNote() {
    if (this.data.currentNote) {
      this.playNoteSound(this.data.currentNote.name, this.data.currentNote.octave)
    }
  },

  // 选择音符答案
  selectAnswer(e) {
    if (this.data.answered) return

    const answer = e.currentTarget.dataset.note
    const correct = this.data.currentNote.name
    const isCorrect = answer === correct

    const stats = { ...this.data.stats }
    stats.total++
    if (isCorrect) {
      stats.correct++
      wx.vibrateShort({ type: 'light' })
    } else {
      wx.vibrateShort({ type: 'heavy' })
    }

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer: correct,
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100)
    })

    wx.setStorageSync('staffReadingStats', stats)
  },

  // 选择调号答案
  selectKeyAnswer(e) {
    if (this.data.answered) return

    const answer = e.currentTarget.dataset.key
    const correct = this.data.currentKeySignature.name
    const isCorrect = answer === correct

    const stats = { ...this.data.stats }
    stats.total++
    if (isCorrect) {
      stats.correct++
      wx.vibrateShort({ type: 'light' })
    } else {
      wx.vibrateShort({ type: 'heavy' })
    }

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer: correct,
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100)
    })

    wx.setStorageSync('staffReadingStats', stats)
  },

  // 下一题
  nextQuestion() {
    this.generateQuestion()
  },

  // 重置统计
  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置五线谱练习的统计数据吗?',
      success: (res) => {
        if (res.confirm) {
          const stats = { total: 0, correct: 0 }
          this.setData({ stats, accuracy: 0 })
          wx.setStorageSync('staffReadingStats', stats)
        }
      }
    })
  },

  // 返回首页
  goBack() {
    wx.reLaunch({ url: '/pages/index/index' })
  }
})
