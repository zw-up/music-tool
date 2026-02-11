// pages/interval/interval.js

// 音名列表（简谱和音名对照）
const NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const SOLFA_NAMES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si']

// 音区定义（相对音感训练用）
const PITCH_REGIONS = [
  { name: '低音区', key: 'low', baseNote: 'C3', octave: 3 },
  { name: '中音区', key: 'mid', baseNote: 'C4', octave: 4 },
  { name: '高音区', key: 'high', baseNote: 'C5', octave: 5 }
]

// 音符数据（相对音感训练用）
const NOTES_IN_OCTAVE = [
  { name: 'C', solfa: 'Do', solfaNum: '1', index: 0 },
  { name: 'D', solfa: 'Re', solfaNum: '2', index: 1 },
  { name: 'E', solfa: 'Mi', solfaNum: '3', index: 2 },
  { name: 'F', solfa: 'Fa', solfaNum: '4', index: 3 },
  { name: 'G', solfa: 'Sol', solfaNum: '5', index: 4 },
  { name: 'A', solfa: 'La', solfaNum: '6', index: 5 },
  { name: 'B', solfa: 'Si', solfaNum: '7', index: 6 }
]

// 完整音程数据（根据图片中的音程表）
const ALL_INTERVALS = [
  // 一度
  { name: '纯一度', semitones: 0, degree: 1, type: 'perfect', category: 'basic' },
  { name: '增一度', semitones: 1, degree: 1, type: 'augmented', category: 'advanced' },
  // 二度
  { name: '减二度', semitones: 0, degree: 2, type: 'diminished', category: 'expert' },
  { name: '小二度', semitones: 1, degree: 2, type: 'minor', category: 'intermediate' },
  { name: '大二度', semitones: 2, degree: 2, type: 'major', category: 'basic' },
  { name: '增二度', semitones: 3, degree: 2, type: 'augmented', category: 'advanced' },
  // 三度
  { name: '减三度', semitones: 2, degree: 3, type: 'diminished', category: 'expert' },
  { name: '小三度', semitones: 3, degree: 3, type: 'minor', category: 'intermediate' },
  { name: '大三度', semitones: 4, degree: 3, type: 'major', category: 'basic' },
  { name: '增三度', semitones: 5, degree: 3, type: 'augmented', category: 'advanced' },
  // 四度
  { name: '减四度', semitones: 4, degree: 4, type: 'diminished', category: 'expert' },
  { name: '纯四度', semitones: 5, degree: 4, type: 'perfect', category: 'basic' },
  { name: '增四度', semitones: 6, degree: 4, type: 'augmented', category: 'intermediate' },
  // 五度
  { name: '减五度', semitones: 6, degree: 5, type: 'diminished', category: 'intermediate' },
  { name: '纯五度', semitones: 7, degree: 5, type: 'perfect', category: 'basic' },
  { name: '增五度', semitones: 8, degree: 5, type: 'augmented', category: 'advanced' },
  // 六度
  { name: '减六度', semitones: 7, degree: 6, type: 'diminished', category: 'expert' },
  { name: '小六度', semitones: 8, degree: 6, type: 'minor', category: 'intermediate' },
  { name: '大六度', semitones: 9, degree: 6, type: 'major', category: 'basic' },
  { name: '增六度', semitones: 10, degree: 6, type: 'augmented', category: 'advanced' },
  // 七度
  { name: '减七度', semitones: 9, degree: 7, type: 'diminished', category: 'expert' },
  { name: '小七度', semitones: 10, degree: 7, type: 'minor', category: 'intermediate' },
  { name: '大七度', semitones: 11, degree: 7, type: 'major', category: 'intermediate' },
  { name: '增七度', semitones: 12, degree: 7, type: 'augmented', category: 'advanced' },
  // 八度
  { name: '减八度', semitones: 11, degree: 8, type: 'diminished', category: 'expert' },
  { name: '纯八度', semitones: 12, degree: 8, type: 'perfect', category: 'basic' },
  { name: '增八度', semitones: 13, degree: 8, type: 'augmented', category: 'advanced' }
]

// 音程参考数据（用于显示参考表）
const INTERVAL_REFERENCE = [
  { degree: '一度', intervals: ['纯一度', '增一度'] },
  { degree: '二度', intervals: ['减二度', '小二度', '大二度', '增二度'] },
  { degree: '三度', intervals: ['减三度', '小三度', '大三度', '增三度'] },
  { degree: '四度', intervals: ['减四度', '纯四度', '增四度'] },
  { degree: '五度', intervals: ['减五度', '纯五度', '增五度'] },
  { degree: '六度', intervals: ['减六度', '小六度', '大六度', '增六度'] },
  { degree: '七度', intervals: ['减七度', '小七度', '大七度', '增七度'] },
  { degree: '八度', intervals: ['减八度', '纯八度', '增八度'] }
]

// 高音谱表音符位置数据
const TREBLE_NOTES = [
  { note: 'C4', name: 'C', octave: 4, position: -2, ledgerLines: 1, onLine: true },
  { note: 'D4', name: 'D', octave: 4, position: -1, ledgerLines: 0, onLine: false },
  { note: 'E4', name: 'E', octave: 4, position: 0, ledgerLines: 0, onLine: true },
  { note: 'F4', name: 'F', octave: 4, position: 1, ledgerLines: 0, onLine: false },
  { note: 'G4', name: 'G', octave: 4, position: 2, ledgerLines: 0, onLine: true },
  { note: 'A4', name: 'A', octave: 4, position: 3, ledgerLines: 0, onLine: false },
  { note: 'B4', name: 'B', octave: 4, position: 4, ledgerLines: 0, onLine: true },
  { note: 'C5', name: 'C', octave: 5, position: 5, ledgerLines: 0, onLine: false },
  { note: 'D5', name: 'D', octave: 5, position: 6, ledgerLines: 0, onLine: true },
  { note: 'E5', name: 'E', octave: 5, position: 7, ledgerLines: 0, onLine: false },
  { note: 'F5', name: 'F', octave: 5, position: 8, ledgerLines: 0, onLine: true },
  { note: 'G5', name: 'G', octave: 5, position: 9, ledgerLines: 0, onLine: false },
  { note: 'A5', name: 'A', octave: 5, position: 10, ledgerLines: 1, onLine: true }
]

// 计算两个音之间的半音数（基于自然音阶）
function calculateSemitones(note1Index, note2Index) {
  const semitonesFromC = [0, 2, 4, 5, 7, 9, 11]
  const semitones1 = semitonesFromC[note1Index]
  const semitones2 = semitonesFromC[note2Index]
  let diff = semitones2 - semitones1
  if (diff < 0) diff += 12
  return diff
}

// MIDI音符转频率
function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

// 音名转MIDI
function noteToMidi(noteIndex, octave) {
  const semitonesFromC = [0, 2, 4, 5, 7, 9, 11]
  return (octave + 1) * 12 + semitonesFromC[noteIndex]
}

Page({
  data: {
    // 模式: 'identify' 识别音程, 'select' 选择音符, 'melody' 旋律识别, 'pitch' 相对音感
    mode: 'identify',
    // 显示方式: 'noteName' 音名, 'solfa' 简谱
    displayType: 'noteName',
    // 是否播放声音
    playSound: true,
    // 难度等级
    difficulty: 'basic',
    // 难度详细说明
    difficultyDetails: {
      basic: {
        title: '初级模式',
        intervals: ['纯一度', '小二度', '大二度', '小三度', '大三度', '纯四度', '纯五度', '小六度', '大六度', '小七度', '大七度', '纯八度'],
        description: '包含纯音程、大音程、小音程，共12种常用音程。'
      },
      all: {
        title: '高级模式',
        intervals: ['纯一度', '增一度', '减二度', '小二度', '大二度', '增二度', '减三度', '小三度', '大三度', '增三度', '减四度', '纯四度', '增四度', '减五度', '纯五度', '增五度', '减六度', '小六度', '大六度', '增六度', '减七度', '小七度', '大七度', '增七度', '减八度', '纯八度', '增八度'],
        description: '包含全部27种音程，含增音程和减音程。'
      }
    },
    // 难度说明弹窗
    showDifficultyPopup: false,
    // 当前题目
    currentQuestion: null,
    // 答题状态
    answered: false,
    isCorrect: false,
    correctAnswer: '',
    // 答题选项
    intervalOptions: [],
    noteOptions: [],
    // 统计
    stats: {
      total: 0,
      correct: 0
    },
    accuracy: 0,
    // 题目中的两个音符
    note1: null,
    note2: null,
    // 旋律模式相关
    melodyNotes: [],
    melodyAnswers: [],
    melodyCorrectNotes: [],
    currentMelodyIndex: 0,
    melodyCompleted: false,
    // 五线谱相关
    mainStaffLines: [0, 2, 4, 6, 8],
    lowerLedgerLines: [],
    upperLedgerLines: [],
    // 音程参考表
    intervalReference: INTERVAL_REFERENCE,
    showReference: false,
    // 收藏和历史记录
    favorites: [],
    historyRecords: [],
    showFavoritePanel: false,
    // 相对音感训练
    pitchRegion: 'mid',           // 当前音区: 'low', 'mid', 'high'
    pitchTestNote: null,          // 当前测试音符
    pitchDoPlayed: false,         // 是否已播放do音
    pitchOptions: NOTES_IN_OCTAVE // 音符选项
  },

  onLoad() {
    // 加载统计数据
    const stats = wx.getStorageSync('intervalStats') || { total: 0, correct: 0 }
    const mode = this.data.mode
    const favorites = wx.getStorageSync(`intervalFavorites_${mode}`) || []
    const historyRecords = wx.getStorageSync(`intervalHistory_${mode}`) || []

    this.setData({
      stats,
      favorites,
      historyRecords,
      accuracy: stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0
    })

    // 初始化音程选项
    this.updateIntervalOptions('basic')
    // 生成音符选项
    this.generateNoteOptions()

    this.audioContext = wx.createWebAudioContext()

    // 自动生成第一道题目
    setTimeout(() => {
      this.startPractice()
    }, 300)
  },

  onUnload() {
    this.saveToHistory()
  },

  onHide() {
    this.saveToHistory()
  },

  // 更新音程选项
  updateIntervalOptions(level) {
    let intervalOptions = []

    switch (level) {
      case 'basic':
        intervalOptions = ALL_INTERVALS.filter(i =>
          i.type === 'perfect' || i.type === 'major' || i.type === 'minor'
        )
        break
      case 'all':
      default:
        intervalOptions = [...ALL_INTERVALS]
        break
    }

    intervalOptions.sort((a, b) => {
      if (a.semitones !== b.semitones) return a.semitones - b.semitones
      return a.degree - b.degree
    })

    this.setData({ intervalOptions, difficulty: level })
  },

  // 生成音符选项
  generateNoteOptions() {
    const options = NOTE_NAMES.map((name, index) => ({
      noteName: name,
      solfa: SOLFA_NAMES[index],
      index: index
    }))
    this.setData({ noteOptions: options })
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.saveToHistory()

    const favorites = wx.getStorageSync(`intervalFavorites_${mode}`) || []
    const historyRecords = wx.getStorageSync(`intervalHistory_${mode}`) || []

    this.setData({
      mode,
      currentQuestion: null,
      answered: false,
      favorites,
      historyRecords,
      showFavoritePanel: false,
      melodyNotes: [],
      melodyAnswers: [],
      melodyCompleted: false,
      // 相对音感重置
      pitchTestNote: null,
      pitchDoPlayed: false
    })

    // 自动生成新题目（非相对音感模式）
    if (mode !== 'pitch') {
      setTimeout(() => {
        this.startPractice()
      }, 100)
    }
  },

  // 滑动切换模式
  onTouchStart(e) {
    this.touchStartX = e.touches[0].clientX
    this.touchStartY = e.touches[0].clientY
  },

  onTouchEnd(e) {
    if (!this.touchStartX) return

    const touchEndX = e.changedTouches[0].clientX
    const touchEndY = e.changedTouches[0].clientY
    const deltaX = touchEndX - this.touchStartX
    const deltaY = touchEndY - this.touchStartY

    // 确保是水平滑动（水平移动距离大于垂直移动距离）
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      const modes = ['identify', 'select', 'melody', 'pitch']
      const currentIndex = modes.indexOf(this.data.mode)

      let newIndex
      if (deltaX < 0) {
        // 向左滑动 → 切换到下一个模式
        newIndex = (currentIndex + 1) % modes.length
      } else {
        // 向右滑动 → 切换到上一个模式
        newIndex = (currentIndex - 1 + modes.length) % modes.length
      }

      const newMode = modes[newIndex]
      this.switchMode({ currentTarget: { dataset: { mode: newMode } } })
    }

    this.touchStartX = null
    this.touchStartY = null
  },

  // 切换显示方式
  switchDisplayType(e) {
    const displayType = e.currentTarget.dataset.type
    this.setData({ displayType })
  },

  // 切换难度
  switchDifficulty(e) {
    const level = e.currentTarget.dataset.level
    this.updateIntervalOptions(level)
    this.setData({
      currentQuestion: null,
      answered: false,
      melodyNotes: [],
      melodyAnswers: [],
      melodyCompleted: false
    })
    // 自动生成新题目
    setTimeout(() => {
      this.startPractice()
    }, 100)
  },

  // 显示难度详情弹窗
  showDifficultyInfo() {
    this.setData({ showDifficultyPopup: true })
  },

  // 隐藏难度说明悬浮框
  hideDifficultyInfo() {
    this.setData({ showDifficultyPopup: false })
  },

  // 切换声音
  toggleSound() {
    this.setData({ playSound: !this.data.playSound })
  },

  // 开始练习
  startPractice() {
    if (this.data.mode === 'identify') {
      this.generateIdentifyQuestion()
    } else if (this.data.mode === 'select') {
      this.generateSelectQuestion()
    } else if (this.data.mode === 'melody') {
      this.generateMelodyQuestion()
    }
  },

  // 生成识别音程题目
  generateIdentifyQuestion() {
    const note1Index = Math.floor(Math.random() * 7)
    const intervals = this.data.intervalOptions
    const randomInterval = intervals[Math.floor(Math.random() * intervals.length)]

    const degree = randomInterval.degree || Math.ceil(randomInterval.semitones / 2) + 1
    const note2Index = (note1Index + degree - 1) % 7

    const note1 = {
      index: note1Index,
      noteName: NOTE_NAMES[note1Index],
      solfa: SOLFA_NAMES[note1Index]
    }

    const note2 = {
      index: note2Index,
      noteName: NOTE_NAMES[note2Index],
      solfa: SOLFA_NAMES[note2Index]
    }

    this.setData({
      currentQuestion: {
        type: 'identify',
        interval: randomInterval,
        note1,
        note2
      },
      note1,
      note2,
      answered: false,
      isCorrect: false
    })

    if (this.data.playSound) {
      setTimeout(() => {
        this.playTwoNotes(note1Index, note2Index)
      }, 300)
    }
  },

  // 生成选择音符题目
  generateSelectQuestion() {
    const note1Index = Math.floor(Math.random() * 7)
    const intervals = this.data.intervalOptions
    const randomInterval = intervals[Math.floor(Math.random() * intervals.length)]

    const degree = this.getDegreeFromInterval(randomInterval.name)
    const note2Index = (note1Index + degree - 1) % 7

    const note1 = {
      index: note1Index,
      noteName: NOTE_NAMES[note1Index],
      solfa: SOLFA_NAMES[note1Index]
    }

    const note2 = {
      index: note2Index,
      noteName: NOTE_NAMES[note2Index],
      solfa: SOLFA_NAMES[note2Index]
    }

    this.setData({
      currentQuestion: {
        type: 'select',
        interval: randomInterval,
        note1,
        correctNote2: note2
      },
      note1,
      note2: null,
      answered: false,
      isCorrect: false
    })

    if (this.data.playSound) {
      setTimeout(() => {
        this.playNote(note1Index)
      }, 300)
    }
  },

  // 生成旋律识别题目
  generateMelodyQuestion() {
    // 生成3-5个音符的旋律
    const noteCount = Math.floor(Math.random() * 3) + 3
    const melodyNotes = []
    const melodyCorrectNotes = []

    // 从五线谱范围内选择起始音（位置0-8，即E4到F5）
    const staffNotes = TREBLE_NOTES.filter(n => n.position >= 0 && n.position <= 8)
    let currentNoteIndex = Math.floor(Math.random() * staffNotes.length)

    for (let i = 0; i < noteCount; i++) {
      const staffNote = staffNotes[currentNoteIndex]
      melodyNotes.push({
        ...staffNote,
        index: i,
        noteIndex: NOTE_NAMES.indexOf(staffNote.name)
      })
      melodyCorrectNotes.push(staffNote.name)

      // 随机移动到相邻音符（上下1-2个位置）
      const move = Math.floor(Math.random() * 5) - 2
      currentNoteIndex = Math.max(0, Math.min(staffNotes.length - 1, currentNoteIndex + move))
    }

    // 计算需要显示的加线
    const lowerLedgerLines = []
    const upperLedgerLines = []
    melodyNotes.forEach(note => {
      if (note.position < 0) {
        for (let pos = -2; pos >= note.position; pos -= 2) {
          if (!lowerLedgerLines.includes(pos)) {
            lowerLedgerLines.push(pos)
          }
        }
      }
      if (note.position > 8) {
        for (let pos = 10; pos <= note.position; pos += 2) {
          if (!upperLedgerLines.includes(pos)) {
            upperLedgerLines.push(pos)
          }
        }
      }
    })

    this.setData({
      currentQuestion: { type: 'melody' },
      melodyNotes,
      melodyCorrectNotes,
      melodyAnswers: new Array(noteCount).fill(''),
      currentMelodyIndex: 0,
      melodyCompleted: false,
      answered: false,
      isCorrect: false,
      lowerLedgerLines,
      upperLedgerLines
    })

    // 播放旋律
    if (this.data.playSound) {
      setTimeout(() => {
        this.playMelody()
      }, 300)
    }
  },

  // 播放旋律
  playMelody() {
    const { melodyNotes } = this.data
    melodyNotes.forEach((note, i) => {
      setTimeout(() => {
        this.playNote(note.noteIndex, note.octave)
      }, i * 500)
    })
  },

  // 选择旋律中的音符
  selectMelodyNote(e) {
    if (this.data.melodyCompleted) return

    const noteName = e.currentTarget.dataset.note
    const { currentMelodyIndex, melodyAnswers, melodyCorrectNotes } = this.data

    const newAnswers = [...melodyAnswers]
    newAnswers[currentMelodyIndex] = noteName

    const isCorrectNote = noteName === melodyCorrectNotes[currentMelodyIndex]

    if (isCorrectNote) {
      wx.vibrateShort({ type: 'light' })

      // 检查是否全部完成
      if (currentMelodyIndex === melodyCorrectNotes.length - 1) {
        this.updateStats(true)
        this.setData({
          melodyAnswers: newAnswers,
          melodyCompleted: true,
          answered: true,
          isCorrect: true
        })
        this.saveToHistory()
      } else {
        this.setData({
          melodyAnswers: newAnswers,
          currentMelodyIndex: currentMelodyIndex + 1
        })
      }
    } else {
      wx.vibrateShort({ type: 'heavy' })
      // 答错显示提示
      this.setData({
        melodyAnswers: newAnswers
      })
      setTimeout(() => {
        newAnswers[currentMelodyIndex] = ''
        this.setData({ melodyAnswers: newAnswers })
      }, 500)
    }
  },

  // 放弃旋律题目
  giveUpMelody() {
    this.updateStats(false)
    this.setData({
      melodyCompleted: true,
      answered: true,
      isCorrect: false,
      melodyAnswers: [...this.data.melodyCorrectNotes]
    })
    this.saveToHistory()
  },

  // 从音程名称获取度数
  getDegreeFromInterval(intervalName) {
    if (intervalName.includes('一度')) return 1
    if (intervalName.includes('二度')) return 2
    if (intervalName.includes('三度')) return 3
    if (intervalName.includes('四度')) return 4
    if (intervalName.includes('五度')) return 5
    if (intervalName.includes('六度')) return 6
    if (intervalName.includes('七度')) return 7
    if (intervalName.includes('八度')) return 8
    return 1
  },

  // 播放单个音符
  playNote(noteIndex, octave = 4) {
    const midi = noteToMidi(noteIndex, octave)
    const frequency = midiToFrequency(midi)
    this.playPianoNote(frequency)
  },

  // 播放两个音符
  playTwoNotes(note1Index, note2Index, octave = 4) {
    const midi1 = noteToMidi(note1Index, octave)
    const midi2 = noteToMidi(note2Index, octave)

    let freq1 = midiToFrequency(midi1)
    let freq2 = midiToFrequency(midi2)
    if (freq2 <= freq1) {
      freq2 = midiToFrequency(midi2 + 12)
    }

    this.playPianoNote(freq1)
    setTimeout(() => {
      this.playPianoNote(freq2)
    }, 600)
  },

  // 播放钢琴音符
  playPianoNote(frequency, duration = 1.2) {
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    const now = ctx.currentTime

    const harmonics = [1, 2, 3, 4, 5, 6]
    const harmonicGains = [1, 0.5, 0.25, 0.15, 0.1, 0.05]

    harmonics.forEach((h, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(frequency * h, now)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.25 * harmonicGains[i], now + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.1 * harmonicGains[i], now + 0.1)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + duration)
    })
  },

  // 重新播放
  replay() {
    if (!this.data.playSound) return

    if (this.data.mode === 'identify' && this.data.note1 && this.data.note2) {
      this.playTwoNotes(this.data.note1.index, this.data.note2.index)
    } else if (this.data.mode === 'select' && this.data.note1) {
      this.playNote(this.data.note1.index)
    } else if (this.data.mode === 'melody') {
      this.playMelody()
    }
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
    this.saveToHistory()
  },

  // 选择音符答案
  selectNoteAnswer(e) {
    if (this.data.answered || !this.data.currentQuestion) return

    const answerIndex = e.currentTarget.dataset.index
    const correctIndex = this.data.currentQuestion.correctNote2.index
    const isCorrect = answerIndex === correctIndex

    const selectedNote = {
      index: answerIndex,
      noteName: NOTE_NAMES[answerIndex],
      solfa: SOLFA_NAMES[answerIndex]
    }

    this.updateStats(isCorrect)

    const displayType = this.data.displayType
    const correctAnswer = displayType === 'solfa'
      ? this.data.currentQuestion.correctNote2.solfa
      : this.data.currentQuestion.correctNote2.noteName

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer,
      note2: selectedNote
    })

    if (this.data.playSound) {
      this.playNote(answerIndex)
    }

    wx.vibrateShort({ type: isCorrect ? 'light' : 'heavy' })
    this.saveToHistory()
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

    wx.setStorageSync('intervalStats', stats)
  },

  // 下一题
  nextQuestion() {
    this.startPractice()
  },

  // 重置统计
  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置音程练习的统计数据吗?',
      success: (res) => {
        if (res.confirm) {
          const stats = { total: 0, correct: 0 }
          this.setData({ stats, accuracy: 0 })
          wx.setStorageSync('intervalStats', stats)
        }
      }
    })
  },

  // 返回首页
  goBack() {
    wx.reLaunch({ url: '/pages/index/index' })
  },

  // 切换显示参考表
  toggleReference() {
    this.setData({ showReference: !this.data.showReference })
  },

  // ===== 收藏功能 =====
  toggleFavoritePanel() {
    this.setData({ showFavoritePanel: !this.data.showFavoritePanel })
  },

  saveToFavorite() {
    const { mode, difficulty, displayType, currentQuestion, note1, note2 } = this.data
    const modeNames = { identify: '识别音程', select: '选择音符', melody: '旋律识别' }
    const diffNames = { basic: '初级', all: '高级' }
    const displayNames = { noteName: '音名', solfa: '简谱' }

    let summary = `${modeNames[mode]} · ${diffNames[difficulty]} · ${displayNames[displayType]}`

    if (currentQuestion) {
      if (mode === 'identify' && note1 && note2) {
        summary += ` · ${note1.noteName}→${note2.noteName}`
      } else if (mode === 'select' && currentQuestion.interval) {
        summary += ` · ${currentQuestion.interval.name}`
      }
    }

    const record = {
      id: Date.now(),
      mode,
      difficulty,
      displayType,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      questionData: { currentQuestion, note1, note2 }
    }

    const storageKey = `intervalFavorites_${mode}`
    let favorites = wx.getStorageSync(storageKey) || []

    const existIndex = favorites.findIndex(f => f.summary === record.summary)
    if (existIndex >= 0) {
      wx.showToast({ title: '已在收藏中', icon: 'none' })
      return
    }

    favorites.unshift(record)
    wx.setStorageSync(storageKey, favorites)
    this.setData({ favorites })
    wx.showToast({ title: '已收藏', icon: 'success' })
  },

  loadFavorite(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.favorites.find(f => f.id === id)
    if (record) {
      const qd = record.questionData

      if (!qd) {
        this.setData({
          mode: record.mode,
          difficulty: record.difficulty,
          displayType: record.displayType,
          showFavoritePanel: false,
          answered: false,
          currentQuestion: null
        })
        this.updateIntervalOptions(record.difficulty)
        this.startPractice()
        wx.showToast({ title: '已加载配置', icon: 'success' })
        return
      }

      this.setData({
        mode: record.mode,
        difficulty: record.difficulty,
        displayType: record.displayType,
        showFavoritePanel: false,
        answered: false,
        isCorrect: false,
        currentQuestion: qd.currentQuestion || null,
        note1: qd.note1 || null,
        note2: qd.note2 || null
      })

      this.updateIntervalOptions(record.difficulty)

      if (record.mode === 'identify' && qd.note1 && qd.note2 && this.data.playSound) {
        setTimeout(() => {
          this.playTwoNotes(qd.note1.index, qd.note2.index)
        }, 300)
      } else if (record.mode === 'select' && qd.note1 && this.data.playSound) {
        setTimeout(() => {
          this.playNote(qd.note1.index)
        }, 300)
      }

      wx.showToast({ title: '已加载', icon: 'success' })
    }
  },

  deleteFavorite(e) {
    const id = e.currentTarget.dataset.id
    const mode = this.data.mode
    let favorites = this.data.favorites.filter(f => f.id !== id)
    wx.setStorageSync(`intervalFavorites_${mode}`, favorites)
    this.setData({ favorites })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // ===== 历史记录功能 =====
  saveToHistory() {
    const { mode, difficulty, displayType, stats } = this.data
    if (stats.total === 0) return

    const modeNames = { identify: '识别音程', select: '选择音符', melody: '旋律识别' }
    const diffNames = { basic: '初级', all: '高级' }
    const displayNames = { noteName: '音名', solfa: '简谱' }

    const summary = `${modeNames[mode]} · ${diffNames[difficulty]} · ${displayNames[displayType]}`

    const record = {
      id: Date.now(),
      mode,
      difficulty,
      displayType,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    }

    const storageKey = `intervalHistory_${mode}`
    let historyRecords = wx.getStorageSync(storageKey) || []

    historyRecords.unshift(record)
    historyRecords = historyRecords.slice(0, 4)

    wx.setStorageSync(storageKey, historyRecords)
    this.setData({ historyRecords })
  },

  loadHistory(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.historyRecords.find(h => h.id === id)
    if (record) {
      this.setData({
        mode: record.mode,
        difficulty: record.difficulty,
        displayType: record.displayType,
        answered: false,
        currentQuestion: null
      })
      this.updateIntervalOptions(record.difficulty)
      this.startPractice()
    }
  },

  deleteHistory(e) {
    const id = e.currentTarget.dataset.id
    const mode = this.data.mode
    let historyRecords = this.data.historyRecords.filter(h => h.id !== id)
    wx.setStorageSync(`intervalHistory_${mode}`, historyRecords)
    this.setData({ historyRecords })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // ===== 相对音感训练功能 =====

  // 切换音区
  switchPitchRegion(e) {
    const region = e.currentTarget.dataset.region
    this.setData({
      pitchRegion: region,
      pitchDoPlayed: false,
      pitchTestNote: null,
      answered: false
    })
  },

  // 播放do音（参考音）
  playDoNote() {
    const region = PITCH_REGIONS.find(r => r.key === this.data.pitchRegion)
    const midi = noteToMidi(0, region.octave) // C音的索引是0
    const frequency = midiToFrequency(midi)   // A4=440Hz已在midiToFrequency中使用
    this.playPianoNote(frequency)
    this.setData({ pitchDoPlayed: true })
  },

  // 生成相对音感题目
  generatePitchQuestion() {
    const region = PITCH_REGIONS.find(r => r.key === this.data.pitchRegion)
    // 随机选择一个音符
    const randomIndex = Math.floor(Math.random() * 7)
    const testNote = {
      ...NOTES_IN_OCTAVE[randomIndex],
      octave: region.octave
    }

    this.setData({
      pitchTestNote: testNote,
      answered: false,
      isCorrect: false
    })

    // 播放测试音
    const midi = noteToMidi(randomIndex, region.octave)
    this.playPianoNote(midiToFrequency(midi))
  },

  // 重新播放相对音感测试音
  replayPitchNote() {
    if (!this.data.pitchTestNote) return
    const midi = noteToMidi(this.data.pitchTestNote.index, this.data.pitchTestNote.octave)
    this.playPianoNote(midiToFrequency(midi))
  },

  // 选择相对音感答案
  selectPitchAnswer(e) {
    if (this.data.answered || !this.data.pitchTestNote) return

    const answer = e.currentTarget.dataset.note
    const correct = this.data.pitchTestNote.name
    const isCorrect = answer === correct

    this.updateStats(isCorrect)

    const correctAnswer = this.data.displayType === 'solfa'
      ? this.data.pitchTestNote.solfa
      : this.data.pitchTestNote.name

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer
    })

    wx.vibrateShort({ type: isCorrect ? 'light' : 'heavy' })
    this.saveToHistory()
  }
})
