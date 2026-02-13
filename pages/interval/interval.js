// pages/interval/interval.js

// 音名列表（简谱和音名对照）
const NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const SOLFA_NAMES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si']
const JIANPU_NUMS = ['1', '2', '3', '4', '5', '6', '7']

// 带升降号的完整音名列表（半音）- 升降号统一放右边
const CHROMATIC_NOTES = [
  { name: 'C', solfa: 'Do', jianpu: '1', semitone: 0 },
  { name: 'C#', altName: 'D♭', solfa: 'Do#', altSolfa: 'Re♭', jianpu: '1#', altJianpu: '2♭', semitone: 1 },
  { name: 'D', solfa: 'Re', jianpu: '2', semitone: 2 },
  { name: 'D#', altName: 'E♭', solfa: 'Re#', altSolfa: 'Mi♭', jianpu: '2#', altJianpu: '3♭', semitone: 3 },
  { name: 'E', solfa: 'Mi', jianpu: '3', semitone: 4 },
  { name: 'F', solfa: 'Fa', jianpu: '4', semitone: 5 },
  { name: 'F#', altName: 'G♭', solfa: 'Fa#', altSolfa: 'Sol♭', jianpu: '4#', altJianpu: '5♭', semitone: 6 },
  { name: 'G', solfa: 'Sol', jianpu: '5', semitone: 7 },
  { name: 'G#', altName: 'A♭', solfa: 'Sol#', altSolfa: 'La♭', jianpu: '5#', altJianpu: '6♭', semitone: 8 },
  { name: 'A', solfa: 'La', jianpu: '6', semitone: 9 },
  { name: 'A#', altName: 'B♭', solfa: 'La#', altSolfa: 'Si♭', jianpu: '6#', altJianpu: '7♭', semitone: 10 },
  { name: 'B', solfa: 'Si', jianpu: '7', semitone: 11 }
]

// 自然音的半音数（从C开始）
const NATURAL_SEMITONES = [0, 2, 4, 5, 7, 9, 11]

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

// 低音谱表音符位置数据（包含倍低音，一线G2=低音Sol）
const BASS_NOTES = [
  // 下加线 - 倍低音区
  { note: 'C2', name: 'C', octave: 2, position: -4, ledgerLines: 2, onLine: true },
  { note: 'D2', name: 'D', octave: 2, position: -3, ledgerLines: 1, onLine: false },
  { note: 'E2', name: 'E', octave: 2, position: -2, ledgerLines: 1, onLine: true },
  { note: 'F2', name: 'F', octave: 2, position: -1, ledgerLines: 0, onLine: false },
  // 五线谱主体 - 低音区
  { note: 'G2', name: 'G', octave: 2, position: 0, ledgerLines: 0, onLine: true },   // 一线=低音Sol
  { note: 'A2', name: 'A', octave: 2, position: 1, ledgerLines: 0, onLine: false },
  { note: 'B2', name: 'B', octave: 2, position: 2, ledgerLines: 0, onLine: true },
  { note: 'C3', name: 'C', octave: 3, position: 3, ledgerLines: 0, onLine: false },
  { note: 'D3', name: 'D', octave: 3, position: 4, ledgerLines: 0, onLine: true },
  { note: 'E3', name: 'E', octave: 3, position: 5, ledgerLines: 0, onLine: false },
  { note: 'F3', name: 'F', octave: 3, position: 6, ledgerLines: 0, onLine: true },
  { note: 'G3', name: 'G', octave: 3, position: 7, ledgerLines: 0, onLine: false },
  { note: 'A3', name: 'A', octave: 3, position: 8, ledgerLines: 0, onLine: true },   // 五线=La
  // 上加线 - 中音区
  { note: 'B3', name: 'B', octave: 3, position: 9, ledgerLines: 0, onLine: false },
  { note: 'C4', name: 'C', octave: 4, position: 10, ledgerLines: 1, onLine: true }   // 上加一线=中央Do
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
    // 音频加载状态
    audioLoading: true,
    // 显示方式: 'noteName' 音名, 'solfa' 简谱
    displayType: 'noteName',
    // 是否播放声音
    playSound: true,
    // 难度等级
    difficulty: 'basic',
    // 难度详细说明
    difficultyDetails: {
      basic: {
        title: '初阶模式',
        intervals: ['纯一度', '小二度', '大二度', '小三度', '大三度', '纯四度', '纯五度', '小六度', '大六度', '小七度', '大七度', '纯八度'],
        description: '包含纯音程、大音程、小音程，共12种常用音程，只使用自然音。'
      },
      all: {
        title: '高阶模式',
        intervals: ['纯一度', '增一度', '减二度', '小二度', '大二度', '增二度', '减三度', '小三度', '大三度', '增三度', '减四度', '纯四度', '增四度', '减五度', '纯五度', '增五度', '减六度', '小六度', '大六度', '增六度', '减七度', '小七度', '大七度', '增七度', '减八度', '纯八度', '增八度'],
        description: '包含全部27种音程，含增音程和减音程，引入升降号参与判断。'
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
    showedAnswer: false,  // 是否是主动查看答案
    // 答题选项
    intervalOptions: [],
    noteOptions: [],
    noteOptionsAdvanced: [],  // 高阶模式音符选项（含升降号）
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
    melodyAnswersDisplay: [],  // 用于显示简谱格式的答案
    melodyCorrectNotes: [],
    melodyCorrectDisplay: '',  // 用于显示正确答案（根据displayType转换）
    currentMelodyIndex: 0,
    melodyCompleted: false,
    melodyClef: 'treble',      // 谱号: 'treble' 高音谱号, 'bass' 低音谱号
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
    pitchOptions: NOTES_IN_OCTAVE, // 音符选项
    activeKey: '',                 // 当前按下的琴键
    showMelodyReference: false,    // 显示旋律谱号参考表
    selectClef: 'treble'           // 辨识音程谱号: 'treble' 高音谱号, 'bass' 低音谱号
  },

  // 音频池（使用真实钢琴音）
  audioPool: {},
  audioIndex: {},
  loadedCount: 0,
  totalCount: 0,

  // MIDI转文件编号
  midiToFileNumber(midi) {
    return midi - 20
  },

  // 预加载钢琴音频
  preloadAudio() {
    const midiStart = 48  // C3
    const midiEnd = 83    // B5
    this.totalCount = (midiEnd - midiStart + 1) * 2

    for (let midi = midiStart; midi <= midiEnd; midi++) {
      const fileNum = this.midiToFileNumber(midi)
      const src = `/piano/${fileNum}.mp3`

      this.audioPool[midi] = []
      this.audioIndex[midi] = 0

      for (let i = 0; i < 2; i++) {
        const audio = wx.createInnerAudioContext({
          useWebAudioImplement: true
        })
        audio.src = src
        audio.volume = 1.0
        audio.obeyMuteSwitch = false

        audio.onCanplay(() => {
          this.loadedCount++
          if (this.loadedCount >= this.totalCount) {
            this.setData({ audioLoading: false })
          }
        })

        audio.onError(() => {
          this.loadedCount++
        })

        this.audioPool[midi].push(audio)
      }
    }

    // 超时后强制完成加载
    setTimeout(() => {
      if (this.data.audioLoading) {
        this.setData({ audioLoading: false })
      }
    }, 3000)
  },

  // 播放真实钢琴音（使用音频池）
  playRealPianoNote(midi) {
    // 限制在有效范围内
    if (midi < 48) midi = 48
    if (midi > 83) midi = 83

    const pool = this.audioPool[midi]
    if (!pool || pool.length === 0) return

    const index = this.audioIndex[midi]
    const audio = pool[index]
    this.audioIndex[midi] = (index + 1) % pool.length

    audio.seek(0)
    audio.play()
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

    // 预加载钢琴音频
    this.preloadAudio()

    // 自动生成第一道题目
    setTimeout(() => {
      this.startPractice()
    }, 300)
  },

  onUnload() {
    // 清理音频资源
    Object.values(this.audioPool).forEach(pool => {
      pool.forEach(audio => audio.destroy())
    })
    this.audioPool = {}
    this.audioIndex = {}
  },

  onHide() {
    // 页面隐藏时不需要额外保存，题目已在生成时保存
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
    // 基础模式：只有自然音
    const options = NOTE_NAMES.map((name, index) => ({
      noteName: name,
      solfa: SOLFA_NAMES[index],
      jianpu: JIANPU_NUMS[index],
      index: index,
      semitone: NATURAL_SEMITONES[index]
    }))

    // 高阶模式：包含所有半音（升号和降号分开显示）
    const advancedOptions = []
    CHROMATIC_NOTES.forEach((note, index) => {
      // 添加主名称（自然音或升号）
      advancedOptions.push({
        noteName: note.name,
        solfa: note.solfa,
        jianpu: note.jianpu,
        index: index,
        semitone: note.semitone,
        isAccidental: note.name.includes('#'),
        isSharp: note.name.includes('#'),
        isFlat: false
      })
      // 如果有降号别名，也添加
      if (note.altName) {
        advancedOptions.push({
          noteName: note.altName,
          solfa: note.altSolfa,
          jianpu: note.altJianpu,
          index: index,
          semitone: note.semitone,
          isAccidental: true,
          isSharp: false,
          isFlat: true
        })
      }
    })

    this.setData({ noteOptions: options, noteOptionsAdvanced: advancedOptions })
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode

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
      melodyAnswersDisplay: [],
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
      melodyAnswersDisplay: [],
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
    // 题目生成后立即保存到历史记录
    setTimeout(() => {
      this.saveToHistory()
    }, 100)
  },

  // 生成识别音程题目
  generateIdentifyQuestion() {
    const isAdvanced = this.data.difficulty === 'all'
    const intervals = this.data.intervalOptions
    const randomInterval = intervals[Math.floor(Math.random() * intervals.length)]

    let note1, note2, note1Octave, note2Octave

    if (isAdvanced) {
      // 高阶模式：使用半音系统，支持升降号
      const startSemitone = Math.floor(Math.random() * 12)
      const endSemitone = (startSemitone + randomInterval.semitones) % 12
      const note1Chromatic = this.getRandomChromaticNote(startSemitone)
      const note2Chromatic = this.getRandomChromaticNote(endSemitone)

      note1Octave = 4
      note2Octave = startSemitone + randomInterval.semitones >= 12 ? 5 : 4

      note1 = this.createNoteWithOctaveChromatic(note1Chromatic, note1Octave)
      note2 = this.createNoteWithOctaveChromatic(note2Chromatic, note2Octave)
    } else {
      // 初阶模式：只使用自然音
      const note1Index = Math.floor(Math.random() * 7)
      const degree = randomInterval.degree || Math.ceil(randomInterval.semitones / 2) + 1
      let note2Index = (note1Index + degree - 1) % 7

      note1Octave = 4
      note2Octave = 4
      if (note2Index < note1Index || (note2Index === note1Index && degree > 1)) {
        note2Octave = 5
      }

      note1 = this.createNoteWithOctave(note1Index, note1Octave)
      note2 = this.createNoteWithOctave(note2Index, note2Octave)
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
        if (isAdvanced) {
          this.playTwoNotesChromatic(note1, note2)
        } else {
          this.playTwoNotes(note1.index, note2.index, note1.octave, note2.octave)
        }
      }, 300)
    }
  },

  // 随机获取升号或降号形式的音符
  getRandomChromaticNote(semitone) {
    const note = CHROMATIC_NOTES[semitone]
    // 如果有降号别名，随机选择升号或降号
    if (note.altName && Math.random() > 0.5) {
      return {
        name: note.altName,
        solfa: note.altSolfa,
        jianpu: note.altJianpu,
        semitone: note.semitone
      }
    }
    return {
      name: note.name,
      solfa: note.solfa,
      jianpu: note.jianpu,
      semitone: note.semitone
    }
  },

  // 生成选择音符题目
  generateSelectQuestion() {
    const isAdvanced = this.data.difficulty === 'all'
    const intervals = this.data.intervalOptions
    const randomInterval = intervals[Math.floor(Math.random() * intervals.length)]

    let note1, note2, note1Octave, note2Octave

    if (isAdvanced) {
      // 高阶模式：使用半音系统，支持升降号
      const startSemitone = Math.floor(Math.random() * 12)
      const endSemitone = (startSemitone + randomInterval.semitones) % 12
      const note1Chromatic = this.getRandomChromaticNote(startSemitone)
      const note2Chromatic = this.getRandomChromaticNote(endSemitone)

      note1Octave = 4
      note2Octave = startSemitone + randomInterval.semitones >= 12 ? 5 : 4

      note1 = this.createNoteWithOctaveChromatic(note1Chromatic, note1Octave)
      note2 = this.createNoteWithOctaveChromatic(note2Chromatic, note2Octave)
    } else {
      // 初阶模式：只使用自然音
      const note1Index = Math.floor(Math.random() * 7)
      const degree = this.getDegreeFromInterval(randomInterval.name)
      const note2Index = (note1Index + degree - 1) % 7

      note1Octave = 4
      note2Octave = 4
      if (note2Index < note1Index || (note2Index === note1Index && degree > 1)) {
        note2Octave = 5
      }

      note1 = this.createNoteWithOctave(note1Index, note1Octave)
      note2 = this.createNoteWithOctave(note2Index, note2Octave)
    }

    this.setData({
      currentQuestion: {
        type: 'select',
        interval: randomInterval,
        note1,
        correctNote2: note2,
        isAdvanced
      },
      note1,
      note2: null,
      answered: false,
      isCorrect: false
    })

    if (this.data.playSound) {
      setTimeout(() => {
        if (isAdvanced) {
          this.playNoteChromatic(note1)
        } else {
          this.playNote(note1.index, note1Octave)
        }
      }, 300)
    }
  },

  // 生成旋律识别题目
  generateMelodyQuestion() {
    // 生成3-5个音符的旋律
    const noteCount = Math.floor(Math.random() * 3) + 3
    const melodyNotes = []
    const melodyCorrectNotes = []

    // 根据谱号选择音符数据
    const clef = this.data.melodyClef
    const allNotes = clef === 'bass' ? BASS_NOTES : TREBLE_NOTES

    // 从五线谱范围内选择起始音（位置0-8）
    const staffNotes = allNotes.filter(n => n.position >= 0 && n.position <= 8)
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
      melodyAnswersDisplay: new Array(noteCount).fill(''),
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

  // 切换旋律谱号
  switchMelodyClef(e) {
    const clef = e.currentTarget.dataset.clef
    this.setData({
      melodyClef: clef,
      melodyNotes: [],
      melodyAnswers: [],
      melodyAnswersDisplay: [],
      melodyCompleted: false,
      answered: false
    })
    // 自动生成新题目
    setTimeout(() => {
      this.generateMelodyQuestion()
    }, 100)
  },

  // 切换辨识音程谱号
  switchSelectClef(e) {
    const clef = e.currentTarget.dataset.clef
    this.setData({
      selectClef: clef,
      currentQuestion: null,
      answered: false
    })
    // 自动生成新题目
    setTimeout(() => {
      this.generateSelectQuestion()
    }, 100)
  },

  // 选择旋律中的音符
  selectMelodyNote(e) {
    if (this.data.melodyCompleted) return

    const noteName = e.currentTarget.dataset.note
    const { currentMelodyIndex, melodyAnswers, melodyCorrectNotes, displayType } = this.data

    const newAnswers = [...melodyAnswers]
    newAnswers[currentMelodyIndex] = noteName

    const isCorrectNote = noteName === melodyCorrectNotes[currentMelodyIndex]

    if (isCorrectNote) {
      wx.vibrateShort({ type: 'light' })

      // 检查是否全部完成
      if (currentMelodyIndex === melodyCorrectNotes.length - 1) {
        this.updateStats(true)
        // 根据displayType生成正确答案的显示文本
        const melodyCorrectDisplay = displayType === 'solfa'
          ? melodyCorrectNotes.map(n => JIANPU_NUMS[NOTE_NAMES.indexOf(n)]).join('-')
          : melodyCorrectNotes.join('-')
        // 生成答案的简谱显示格式
        const melodyAnswersDisplay = newAnswers.map(n => JIANPU_NUMS[NOTE_NAMES.indexOf(n)])
        this.setData({
          melodyAnswers: newAnswers,
          melodyAnswersDisplay,
          melodyCompleted: true,
          answered: true,
          isCorrect: true,
          melodyCorrectDisplay
        })
      } else {
        // 更新答案的简谱显示格式
        const newAnswersDisplay = newAnswers.map(n => n ? JIANPU_NUMS[NOTE_NAMES.indexOf(n)] : '')
        this.setData({
          melodyAnswers: newAnswers,
          melodyAnswersDisplay: newAnswersDisplay,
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
    // 根据displayType生成正确答案的显示文本
    const { melodyCorrectNotes, displayType } = this.data
    const melodyCorrectDisplay = displayType === 'solfa'
      ? melodyCorrectNotes.map(n => JIANPU_NUMS[NOTE_NAMES.indexOf(n)]).join('-')
      : melodyCorrectNotes.join('-')
    // 生成答案的简谱显示格式
    const melodyAnswersDisplay = melodyCorrectNotes.map(n => JIANPU_NUMS[NOTE_NAMES.indexOf(n)])

    this.setData({
      melodyCompleted: true,
      answered: true,
      isCorrect: false,
      melodyAnswers: [...this.data.melodyCorrectNotes],
      melodyAnswersDisplay,
      melodyCorrectDisplay,
      showedAnswer: true  // 标记是主动查看答案
    })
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
    this.playRealPianoNote(midi)
  },

  // 播放两个音符
  playTwoNotes(note1Index, note2Index, octave1 = 4, octave2 = 4) {
    const midi1 = noteToMidi(note1Index, octave1)
    const midi2 = noteToMidi(note2Index, octave2)

    this.playRealPianoNote(midi1)
    setTimeout(() => {
      this.playRealPianoNote(midi2)
    }, 600)
  },

  // 播放半音音符（支持升降号）
  playNoteChromatic(note) {
    const midi = (note.octave + 1) * 12 + note.semitone
    this.playRealPianoNote(midi)
  },

  // 播放两个半音音符
  playTwoNotesChromatic(note1, note2) {
    const midi1 = (note1.octave + 1) * 12 + note1.semitone
    const midi2 = (note2.octave + 1) * 12 + note2.semitone

    this.playRealPianoNote(midi1)
    setTimeout(() => {
      this.playRealPianoNote(midi2)
    }, 600)
  },

  // 创建带八度信息的音符对象
  createNoteWithOctave(noteIndex, octave) {
    // 计算八度点: octave 3 = 低音(-1), octave 4 = 中音(0), octave 5 = 高音(1)
    let octaveDots = 0
    if (octave <= 3) {
      octaveDots = -(4 - octave) // octave 3 = -1, octave 2 = -2
    } else if (octave >= 5) {
      octaveDots = octave - 4 // octave 5 = 1, octave 6 = 2
    }

    // 生成点数组用于渲染
    const dotsCount = Math.abs(octaveDots)
    const octaveDotsArray = []
    for (let i = 0; i < dotsCount; i++) {
      octaveDotsArray.push(i)
    }

    return {
      index: noteIndex,
      noteName: NOTE_NAMES[noteIndex],
      solfa: SOLFA_NAMES[noteIndex],
      jianpu: JIANPU_NUMS[noteIndex],
      octave: octave,
      octaveDots: octaveDots,
      octaveDotsArray: octaveDotsArray,
      semitone: NATURAL_SEMITONES[noteIndex],
      isChromatic: false
    }
  },

  // 创建带八度信息的半音音符对象（支持升降号）
  createNoteWithOctaveChromatic(chromaticNote, octave) {
    let octaveDots = 0
    if (octave <= 3) {
      octaveDots = -(4 - octave)
    } else if (octave >= 5) {
      octaveDots = octave - 4
    }

    const dotsCount = Math.abs(octaveDots)
    const octaveDotsArray = []
    for (let i = 0; i < dotsCount; i++) {
      octaveDotsArray.push(i)
    }

    return {
      index: chromaticNote.semitone,
      noteName: chromaticNote.name,
      altName: chromaticNote.altName || null,
      solfa: chromaticNote.solfa,
      jianpu: chromaticNote.jianpu,
      octave: octave,
      octaveDots: octaveDots,
      octaveDotsArray: octaveDotsArray,
      semitone: chromaticNote.semitone,
      isChromatic: true,
      isAccidental: chromaticNote.name.includes('#') || chromaticNote.name.includes('♭')
    }
  },

  // 重新播放
  replay() {
    if (!this.data.playSound) return

    if (this.data.mode === 'identify' && this.data.note1 && this.data.note2) {
      if (this.data.note1.isChromatic) {
        this.playTwoNotesChromatic(this.data.note1, this.data.note2)
      } else {
        this.playTwoNotes(this.data.note1.index, this.data.note2.index, this.data.note1.octave, this.data.note2.octave)
      }
    } else if (this.data.mode === 'select' && this.data.note1) {
      if (this.data.note1.isChromatic) {
        this.playNoteChromatic(this.data.note1)
      } else {
        this.playNote(this.data.note1.index, this.data.note1.octave)
      }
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
      correctAnswer: correct,
      showedAnswer: false  // 是用户主动回答的
    })

    wx.vibrateShort({ type: isCorrect ? 'light' : 'heavy' })
  },

  // 选择音符答案
  selectNoteAnswer(e) {
    if (this.data.answered || !this.data.currentQuestion) return

    const isAdvanced = this.data.currentQuestion.isAdvanced
    const correctNote2 = this.data.currentQuestion.correctNote2

    let isCorrect = false
    let selectedNote = null

    if (isAdvanced) {
      // 高阶模式：比较半音值（支持等音，如 C# = D♭）
      const answerSemitone = parseInt(e.currentTarget.dataset.semitone)
      const answerNoteName = e.currentTarget.dataset.notename
      isCorrect = answerSemitone === correctNote2.semitone

      // 找到选中的音符
      const chromaticNote = CHROMATIC_NOTES.find(n => n.semitone === answerSemitone)
      if (chromaticNote) {
        // 使用用户选择的音名（可能是升号或降号形式）
        const noteData = {
          name: answerNoteName,
          solfa: answerNoteName.includes('♭') ? chromaticNote.altSolfa : chromaticNote.solfa,
          jianpu: answerNoteName.includes('♭') ? chromaticNote.altJianpu : chromaticNote.jianpu,
          semitone: chromaticNote.semitone
        }
        selectedNote = this.createNoteWithOctaveChromatic(noteData, correctNote2.octave)
      }
    } else {
      // 初阶模式：比较索引
      const answerIndex = e.currentTarget.dataset.index
      isCorrect = answerIndex === correctNote2.index
      selectedNote = this.createNoteWithOctave(answerIndex, correctNote2.octave)
    }

    this.updateStats(isCorrect)

    const displayType = this.data.displayType
    const correctAnswer = displayType === 'solfa'
      ? correctNote2.jianpu
      : correctNote2.noteName

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer,
      note2: selectedNote,
      showedAnswer: false
    })

    if (this.data.playSound && selectedNote) {
      if (isAdvanced) {
        this.playNoteChromatic(selectedNote)
      } else {
        this.playNote(selectedNote.index, correctNote2.octave)
      }
    }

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

    wx.setStorageSync('intervalStats', stats)
  },

  // 下一题
  nextQuestion() {
    this.startPractice()
  },

  // 重试当前题目
  retryQuestion() {
    const { mode, currentQuestion, note1, note2, melodyNotes, melodyCorrectNotes } = this.data

    if (mode === 'melody') {
      // 旋律模式：重置答案状态，重新开始
      this.setData({
        melodyAnswers: new Array(melodyNotes.length).fill(''),
        melodyAnswersDisplay: new Array(melodyNotes.length).fill(''),
        currentMelodyIndex: 0,
        melodyCompleted: false,
        answered: false,
        isCorrect: false
      })
      if (this.data.playSound) {
        this.playMelody()
      }
    } else {
      // 其他模式：重置答案状态
      this.setData({
        answered: false,
        isCorrect: false,
        note2: mode === 'select' ? null : note2
      })
      if (this.data.playSound) {
        if (mode === 'identify') {
          const q = this.data.currentQuestion
          if (note1.isChromatic) {
            this.playTwoNotesChromatic(note1, q.note2)
          } else {
            this.playTwoNotes(note1.index, q.note2.index, note1.octave, q.note2.octave)
          }
        } else if (mode === 'select') {
          if (note1.isChromatic) {
            this.playNoteChromatic(note1)
          } else {
            this.playNote(note1.index, note1.octave)
          }
        }
      }
    }
  },

  // 显示判断音程答案
  showIdentifyAnswer() {
    if (!this.data.currentQuestion) return

    this.updateStats(false)
    const correct = this.data.currentQuestion.interval.name

    this.setData({
      answered: true,
      isCorrect: false,
      correctAnswer: correct,
      showedAnswer: true  // 标记是主动查看答案
    })
  },

  // 显示辨识音程答案
  showSelectAnswer() {
    if (!this.data.currentQuestion) return

    this.updateStats(false)
    const correctNote2 = this.data.currentQuestion.correctNote2
    const displayType = this.data.displayType
    const correctAnswer = displayType === 'solfa' ? correctNote2.jianpu : correctNote2.noteName

    this.setData({
      answered: true,
      isCorrect: false,
      correctAnswer,
      showedAnswer: true,  // 标记是主动查看答案
      note2: correctNote2  // 使用完整的 correctNote2 对象（包含八度点信息）
    })
  },

  // 显示相对音感答案
  showPitchAnswer() {
    if (!this.data.pitchTestNote) return

    this.updateStats(false)
    const correctAnswer = this.data.displayType === 'solfa'
      ? this.data.pitchTestNote.solfaNum
      : this.data.pitchTestNote.name

    this.setData({
      answered: true,
      isCorrect: false,
      correctAnswer,
      showedAnswer: true  // 标记是主动查看答案
    })
  },

  // 重试相对音感题目
  retryPitchQuestion() {
    this.setData({
      answered: false,
      isCorrect: false
    })

    // 重新播放测试音
    if (this.data.pitchTestNote) {
      const midi = noteToMidi(this.data.pitchTestNote.index, this.data.pitchTestNote.octave)
      this.playRealPianoNote(midi)
    }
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

  // 切换显示旋律谱号参考表
  toggleMelodyReference() {
    this.setData({ showMelodyReference: !this.data.showMelodyReference })
  },

  // ===== 收藏功能 =====
  toggleFavoritePanel() {
    this.setData({ showFavoritePanel: !this.data.showFavoritePanel })
  },

  saveToFavorite() {
    const { mode, difficulty, displayType, currentQuestion, note1, note2, melodyCorrectNotes, melodyNotes, melodyClef, pitchTestNote, pitchRegion } = this.data
    const modeNames = { identify: '判断音程', select: '辨识音程', melody: '辨识旋律', pitch: '相对音感' }
    const diffNames = { basic: '初阶', all: '高阶' }
    const displayNames = { noteName: '音名', solfa: '简谱' }
    const regionNames = { low: '低音', mid: '中音', high: '高音' }
    const clefNames = { treble: '高音谱', bass: '低音谱' }

    // 辅助函数：根据八度获取显示字符串
    const getNoteDisplay = (note, usesolfa) => {
      if (!note) return ''
      if (usesolfa) {
        // 简谱模式：添加八度点
        const num = note.jianpu
        if (note.octave >= 5) return num + '̇'  // 高音点
        if (note.octave <= 3) return num + '̣'  // 低音点
        return num  // 中音无点
      } else {
        // 音名模式：添加八度数字
        return note.noteName + note.octave
      }
    }

    // 辅助函数：获取旋律音符的显示字符串（带八度信息）
    const getMelodyNoteDisplay = (melodyNote, usesolfa) => {
      if (!melodyNote) return ''
      const noteIndex = NOTE_NAMES.indexOf(melodyNote.name)
      if (usesolfa) {
        // 简谱模式：添加八度点
        const num = JIANPU_NUMS[noteIndex]
        if (melodyNote.octave >= 5) return num + '̇'  // 高音点
        if (melodyNote.octave <= 3) return num + '̣'  // 低音点
        return num  // 中音无点
      } else {
        // 音名模式：添加八度数字
        return melodyNote.name + melodyNote.octave
      }
    }

    let summary = `${modeNames[mode]} · ${diffNames[difficulty]} · ${displayNames[displayType]}`

    // 根据 displayType 选择显示方式
    if (currentQuestion) {
      if (mode === 'identify' && note1 && note2) {
        // 判断音程：根据 displayType 显示音名或简谱，带八度信息
        const note1Display = getNoteDisplay(note1, displayType === 'solfa')
        const note2Display = getNoteDisplay(note2, displayType === 'solfa')
        summary += ` · ${note1Display}→${note2Display} (${currentQuestion.interval.name})`
      } else if (mode === 'select' && currentQuestion.interval && note1) {
        // 辨识音程：显示起始音和音程，带八度信息
        const note1Display = getNoteDisplay(note1, displayType === 'solfa')
        summary += ` · ${note1Display}的${currentQuestion.interval.name}`
      } else if (mode === 'melody' && melodyNotes && melodyNotes.length > 0) {
        // 辨识旋律：显示谱号和旋律音符，带八度信息
        const clefName = clefNames[melodyClef] || '高音谱'
        const melodyDisplay = melodyNotes.map(n => getMelodyNoteDisplay(n, displayType === 'solfa')).join('-')
        summary += ` · ${clefName} · ${melodyDisplay}`
      }
    } else if (mode === 'pitch' && pitchTestNote) {
      // 相对音感：显示测试音，带音区信息
      const regionName = regionNames[pitchRegion] || '中音'
      if (displayType === 'solfa') {
        let noteDisplay = pitchTestNote.solfaNum
        if (pitchTestNote.octave >= 5) noteDisplay += '̇'
        else if (pitchTestNote.octave <= 3) noteDisplay += '̣'
        summary += ` · ${regionName} · ${noteDisplay}`
      } else {
        summary += ` · ${regionName} · ${pitchTestNote.name}${pitchTestNote.octave}`
      }
    }

    const record = {
      id: Date.now(),
      mode,
      difficulty,
      displayType,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      questionData: { currentQuestion, note1, note2, melodyNotes, melodyCorrectNotes, melodyClef, pitchTestNote, pitchRegion }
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
    const { mode, difficulty, displayType, currentQuestion, note1, note2, melodyCorrectNotes, melodyNotes, melodyClef, pitchTestNote, pitchRegion } = this.data

    // 没有题目时不保存
    if (!currentQuestion && !pitchTestNote) return

    const modeNames = { identify: '判断音程', select: '辨识音程', melody: '辨识旋律', pitch: '相对音感' }
    const diffNames = { basic: '初阶', all: '高阶' }
    const displayNames = { noteName: '音名', solfa: '简谱' }
    const regionNames = { low: '低音', mid: '中音', high: '高音' }
    const clefNames = { treble: '高音谱', bass: '低音谱' }

    // 辅助函数：根据八度获取显示字符串
    const getNoteDisplay = (note, usesolfa) => {
      if (!note) return ''
      if (usesolfa) {
        // 简谱模式：添加八度点
        const num = note.jianpu
        if (note.octave >= 5) return num + '̇'  // 高音点
        if (note.octave <= 3) return num + '̣'  // 低音点
        return num  // 中音无点
      } else {
        // 音名模式：添加八度数字
        return note.noteName + note.octave
      }
    }

    // 辅助函数：获取旋律音符的显示字符串（带八度信息）
    const getMelodyNoteDisplay = (melodyNote, usesolfa) => {
      if (!melodyNote) return ''
      const noteIndex = NOTE_NAMES.indexOf(melodyNote.name)
      if (usesolfa) {
        // 简谱模式：添加八度点
        const num = JIANPU_NUMS[noteIndex]
        if (melodyNote.octave >= 5) return num + '̇'  // 高音点
        if (melodyNote.octave <= 3) return num + '̣'  // 低音点
        return num  // 中音无点
      } else {
        // 音名模式：添加八度数字
        return melodyNote.name + melodyNote.octave
      }
    }

    let summary = `${modeNames[mode]} · ${diffNames[difficulty]} · ${displayNames[displayType]}`

    // 根据 displayType 添加练习的题目信息
    if (currentQuestion) {
      if (mode === 'identify' && note1 && note2) {
        // 判断音程：根据 displayType 显示音名或简谱，带八度信息
        const note1Display = getNoteDisplay(note1, displayType === 'solfa')
        const note2Display = getNoteDisplay(note2, displayType === 'solfa')
        summary += ` · ${note1Display}→${note2Display} (${currentQuestion.interval.name})`
      } else if (mode === 'select' && currentQuestion.interval && note1) {
        // 辨识音程：显示起始音和音程，带八度信息
        const note1Display = getNoteDisplay(note1, displayType === 'solfa')
        summary += ` · ${note1Display}的${currentQuestion.interval.name}`
      } else if (mode === 'melody' && melodyNotes && melodyNotes.length > 0) {
        // 辨识旋律：显示谱号和旋律音符，带八度信息
        const clefName = clefNames[melodyClef] || '高音谱'
        const melodyDisplay = melodyNotes.map(n => getMelodyNoteDisplay(n, displayType === 'solfa')).join('-')
        summary += ` · ${clefName} · ${melodyDisplay}`
      }
    } else if (mode === 'pitch' && pitchTestNote) {
      // 相对音感：显示测试音，带音区信息
      const regionName = regionNames[pitchRegion] || '中音'
      if (displayType === 'solfa') {
        let noteDisplay = pitchTestNote.solfaNum
        if (pitchTestNote.octave >= 5) noteDisplay += '̇'
        else if (pitchTestNote.octave <= 3) noteDisplay += '̣'
        summary += ` · ${regionName} · ${noteDisplay}`
      } else {
        summary += ` · ${regionName} · ${pitchTestNote.name}${pitchTestNote.octave}`
      }
    }

    const record = {
      id: Date.now(),
      mode,
      difficulty,
      displayType,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      // 保存具体题目数据，以便加载时恢复
      questionData: {
        currentQuestion,
        note1,
        note2,
        melodyCorrectNotes,
        melodyNotes,
        melodyClef,
        pitchTestNote,
        pitchRegion
      }
    }

    const storageKey = `intervalHistory_${mode}`
    let historyRecords = wx.getStorageSync(storageKey) || []

    // 检查第一条记录是否与当前题目相同，避免重复添加
    if (historyRecords.length > 0 && historyRecords[0].summary === summary) {
      return
    }

    // 添加新记录，最多保留4条
    historyRecords.unshift(record)
    historyRecords = historyRecords.slice(0, 4)

    wx.setStorageSync(storageKey, historyRecords)
    this.setData({ historyRecords })
  },

  loadHistory(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.historyRecords.find(h => h.id === id)
    if (record) {
      const qd = record.questionData

      // 如果是旧格式的历史记录（没有题目数据），则切换配置后生成新题
      if (!qd || (!qd.currentQuestion && !qd.pitchTestNote)) {
        this.setData({
          mode: record.mode,
          difficulty: record.difficulty,
          displayType: record.displayType,
          answered: false,
          currentQuestion: null
        })
        this.updateIntervalOptions(record.difficulty)
        this.startPractice()
        wx.showToast({ title: '已加载配置，生成新题', icon: 'none', duration: 1500 })
        return
      }

      // 恢复具体题目数据
      this.setData({
        mode: record.mode,
        difficulty: record.difficulty,
        displayType: record.displayType,
        answered: false,
        isCorrect: false,
        currentQuestion: qd.currentQuestion || null,
        note1: qd.note1 || null,
        note2: record.mode === 'select' ? null : (qd.note2 || null),
        melodyNotes: qd.melodyNotes || [],
        melodyCorrectNotes: qd.melodyCorrectNotes || [],
        melodyClef: qd.melodyClef || 'treble',
        melodyAnswers: qd.melodyNotes ? new Array(qd.melodyNotes.length).fill('') : [],
        melodyAnswersDisplay: qd.melodyNotes ? new Array(qd.melodyNotes.length).fill('') : [],
        currentMelodyIndex: 0,
        melodyCompleted: false,
        pitchTestNote: qd.pitchTestNote || null,
        pitchDoPlayed: false
      })

      this.updateIntervalOptions(record.difficulty)

      // 播放音符
      if (this.data.playSound) {
        setTimeout(() => {
          if (record.mode === 'identify' && qd.note1 && qd.note2) {
            this.playTwoNotes(qd.note1.index, qd.note2.index, qd.note1.octave, qd.note2.octave)
          } else if (record.mode === 'select' && qd.note1) {
            this.playNote(qd.note1.index, qd.note1.octave)
          } else if (record.mode === 'melody' && qd.melodyNotes) {
            this.playMelody()
          } else if (record.mode === 'pitch' && qd.pitchTestNote) {
            const midi = noteToMidi(qd.pitchTestNote.index, qd.pitchTestNote.octave)
            this.playRealPianoNote(midi)
          }
        }, 300)
      }

      wx.showToast({ title: '已加载题目', icon: 'success' })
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
    this.playRealPianoNote(midi)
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
    this.playRealPianoNote(midi)

    // 题目生成后保存到历史记录
    setTimeout(() => {
      this.saveToHistory()
    }, 100)
  },

  // 重新播放相对音感测试音
  replayPitchNote() {
    if (!this.data.pitchTestNote) return
    const midi = noteToMidi(this.data.pitchTestNote.index, this.data.pitchTestNote.octave)
    this.playRealPianoNote(midi)
  },

  // 选择相对音感答案
  selectPitchAnswer(e) {
    if (this.data.answered || !this.data.pitchTestNote) return

    const answer = e.currentTarget.dataset.note
    const correct = this.data.pitchTestNote.name
    const isCorrect = answer === correct

    this.updateStats(isCorrect)

    const correctAnswer = this.data.displayType === 'solfa'
      ? this.data.pitchTestNote.solfaNum
      : this.data.pitchTestNote.name

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer,
      showedAnswer: false  // 是用户主动回答的
    })

    wx.vibrateShort({ type: isCorrect ? 'light' : 'heavy' })
  },

  // 播放预览音符（钢琴键试听 - 白键）
  playPreviewNote(e) {
    const noteIndex = e.currentTarget.dataset.index
    const noteName = e.currentTarget.dataset.name
    const region = PITCH_REGIONS.find(r => r.key === this.data.pitchRegion)
    const midi = noteToMidi(noteIndex, region.octave)
    this.playRealPianoNote(midi)

    // 高亮按键
    this.setData({ activeKey: noteName })
    setTimeout(() => {
      this.setData({ activeKey: '' })
    }, 300)
  },

  // 播放预览音符（钢琴键试听 - 黑键）
  playPreviewNoteBlack(e) {
    const semitone = parseInt(e.currentTarget.dataset.semitone)
    const noteName = e.currentTarget.dataset.name
    const region = PITCH_REGIONS.find(r => r.key === this.data.pitchRegion)
    const midi = (region.octave + 1) * 12 + semitone
    this.playRealPianoNote(midi)

    // 高亮按键
    this.setData({ activeKey: noteName })
    setTimeout(() => {
      this.setData({ activeKey: '' })
    }, 300)
  }
})
