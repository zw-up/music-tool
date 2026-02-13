// pages/staffreading/staffreading.js

// 所有音名（包含升降号）
const ALL_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const ALL_NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

// 大调音阶数据 - 按CDEFGAB顺序排列（共15个大调，含等音调）
const MAJOR_SCALES = [
  {
    name: 'C大调',
    root: 'C',
    notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'],
    accidentals: 0,
    type: 'none'
  },
  {
    name: 'C#大调',
    root: 'C#',
    notes: ['C#', 'D#', 'E#', 'F#', 'G#', 'A#', 'B#', 'C#'],
    accidentals: 7,
    type: 'sharp'
  },
  {
    name: 'Db大调',
    root: 'Db',
    notes: ['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C', 'Db'],
    accidentals: 5,
    type: 'flat'
  },
  {
    name: 'D大调',
    root: 'D',
    notes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#', 'D'],
    accidentals: 2,
    type: 'sharp'
  },
  {
    name: 'Eb大调',
    root: 'Eb',
    notes: ['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D', 'Eb'],
    accidentals: 3,
    type: 'flat'
  },
  {
    name: 'E大调',
    root: 'E',
    notes: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#', 'E'],
    accidentals: 4,
    type: 'sharp'
  },
  {
    name: 'F大调',
    root: 'F',
    notes: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E', 'F'],
    accidentals: 1,
    type: 'flat'
  },
  {
    name: 'F#大调',
    root: 'F#',
    notes: ['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#', 'F#'],
    accidentals: 6,
    type: 'sharp'
  },
  {
    name: 'Gb大调',
    root: 'Gb',
    notes: ['Gb', 'Ab', 'Bb', 'Cb', 'Db', 'Eb', 'F', 'Gb'],
    accidentals: 6,
    type: 'flat'
  },
  {
    name: 'G大调',
    root: 'G',
    notes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#', 'G'],
    accidentals: 1,
    type: 'sharp'
  },
  {
    name: 'Ab大调',
    root: 'Ab',
    notes: ['Ab', 'Bb', 'C', 'Db', 'Eb', 'F', 'G', 'Ab'],
    accidentals: 4,
    type: 'flat'
  },
  {
    name: 'A大调',
    root: 'A',
    notes: ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#', 'A'],
    accidentals: 3,
    type: 'sharp'
  },
  {
    name: 'Bb大调',
    root: 'Bb',
    notes: ['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'],
    accidentals: 2,
    type: 'flat'
  },
  {
    name: 'B大调',
    root: 'B',
    notes: ['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#', 'B'],
    accidentals: 5,
    type: 'sharp'
  },
  {
    name: 'Cb大调',
    root: 'Cb',
    notes: ['Cb', 'Db', 'Eb', 'Fb', 'Gb', 'Ab', 'Bb', 'Cb'],
    accidentals: 7,
    type: 'flat'
  }
]

// 首调唱名
const SOLFEGE = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do']
const SOLFEGE_NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '1']

// 大调音程模式：全全半全全全半
const INTERVALS = ['全', '全', '半', '全', '全', '全', '半']

// 音符数据 - 高音谱表常见音符位置
// onLine: true表示在线上，false表示在线间
// position: 0=第一线, 2=第二线, 4=第三线, 6=第四线, 8=第五线
// position: -2=下加一线, -4=下加二线, -6=下加三线
// position: 10=上加一线, 12=上加二线, 14=上加三线
const TREBLE_NOTES = [
  // 下加线区域
  { note: 'F3', name: 'F', octave: 3, position: -6, ledgerLines: 3, onLine: true, posDesc: '下加三线' },
  { note: 'G3', name: 'G', octave: 3, position: -5, ledgerLines: 2, onLine: false, posDesc: '下加二间' },
  { note: 'A3', name: 'A', octave: 3, position: -4, ledgerLines: 2, onLine: true, posDesc: '下加二线' },
  { note: 'B3', name: 'B', octave: 3, position: -3, ledgerLines: 1, onLine: false, posDesc: '下加一间(低)' },
  { note: 'C4', name: 'C', octave: 4, position: -2, ledgerLines: 1, onLine: true, posDesc: '下加一线' },
  { note: 'D4', name: 'D', octave: 4, position: -1, ledgerLines: 0, onLine: false, posDesc: '下加一间' },
  // 五线谱内
  { note: 'E4', name: 'E', octave: 4, position: 0, ledgerLines: 0, onLine: true, posDesc: '第一线' },
  { note: 'F4', name: 'F', octave: 4, position: 1, ledgerLines: 0, onLine: false, posDesc: '第一间' },
  { note: 'G4', name: 'G', octave: 4, position: 2, ledgerLines: 0, onLine: true, posDesc: '第二线' },
  { note: 'A4', name: 'A', octave: 4, position: 3, ledgerLines: 0, onLine: false, posDesc: '第二间' },
  { note: 'B4', name: 'B', octave: 4, position: 4, ledgerLines: 0, onLine: true, posDesc: '第三线' },
  { note: 'C5', name: 'C', octave: 5, position: 5, ledgerLines: 0, onLine: false, posDesc: '第三间' },
  { note: 'D5', name: 'D', octave: 5, position: 6, ledgerLines: 0, onLine: true, posDesc: '第四线' },
  { note: 'E5', name: 'E', octave: 5, position: 7, ledgerLines: 0, onLine: false, posDesc: '第四间' },
  { note: 'F5', name: 'F', octave: 5, position: 8, ledgerLines: 0, onLine: true, posDesc: '第五线' },
  // 上加线区域
  { note: 'G5', name: 'G', octave: 5, position: 9, ledgerLines: 0, onLine: false, posDesc: '上加一间' },
  { note: 'A5', name: 'A', octave: 5, position: 10, ledgerLines: 1, onLine: true, posDesc: '上加一线' },
  { note: 'B5', name: 'B', octave: 5, position: 11, ledgerLines: 1, onLine: false, posDesc: '上加一间(高)' },
  { note: 'C6', name: 'C', octave: 6, position: 12, ledgerLines: 2, onLine: true, posDesc: '上加二线' },
  { note: 'D6', name: 'D', octave: 6, position: 13, ledgerLines: 2, onLine: false, posDesc: '上加二间' },
  { note: 'E6', name: 'E', octave: 6, position: 14, ledgerLines: 3, onLine: true, posDesc: '上加三线' }
]

// 低音谱表音符位置
const BASS_NOTES = [
  // 下加线区域
  { note: 'A1', name: 'A', octave: 1, position: -6, ledgerLines: 3, onLine: true, posDesc: '下加三线' },
  { note: 'B1', name: 'B', octave: 1, position: -5, ledgerLines: 2, onLine: false, posDesc: '下加二间' },
  { note: 'C2', name: 'C', octave: 2, position: -4, ledgerLines: 2, onLine: true, posDesc: '下加二线' },
  { note: 'D2', name: 'D', octave: 2, position: -3, ledgerLines: 1, onLine: false, posDesc: '下加一间(低)' },
  { note: 'E2', name: 'E', octave: 2, position: -2, ledgerLines: 1, onLine: true, posDesc: '下加一线' },
  { note: 'F2', name: 'F', octave: 2, position: -1, ledgerLines: 0, onLine: false, posDesc: '下加一间' },
  // 五线谱内
  { note: 'G2', name: 'G', octave: 2, position: 0, ledgerLines: 0, onLine: true, posDesc: '第一线' },
  { note: 'A2', name: 'A', octave: 2, position: 1, ledgerLines: 0, onLine: false, posDesc: '第一间' },
  { note: 'B2', name: 'B', octave: 2, position: 2, ledgerLines: 0, onLine: true, posDesc: '第二线' },
  { note: 'C3', name: 'C', octave: 3, position: 3, ledgerLines: 0, onLine: false, posDesc: '第二间' },
  { note: 'D3', name: 'D', octave: 3, position: 4, ledgerLines: 0, onLine: true, posDesc: '第三线' },
  { note: 'E3', name: 'E', octave: 3, position: 5, ledgerLines: 0, onLine: false, posDesc: '第三间' },
  { note: 'F3', name: 'F', octave: 3, position: 6, ledgerLines: 0, onLine: true, posDesc: '第四线' },
  { note: 'G3', name: 'G', octave: 3, position: 7, ledgerLines: 0, onLine: false, posDesc: '第四间' },
  { note: 'A3', name: 'A', octave: 3, position: 8, ledgerLines: 0, onLine: true, posDesc: '第五线' },
  // 上加线区域
  { note: 'B3', name: 'B', octave: 3, position: 9, ledgerLines: 0, onLine: false, posDesc: '上加一间' },
  { note: 'C4', name: 'C', octave: 4, position: 10, ledgerLines: 1, onLine: true, posDesc: '上加一线' },
  { note: 'D4', name: 'D', octave: 4, position: 11, ledgerLines: 1, onLine: false, posDesc: '上加一间(高)' },
  { note: 'E4', name: 'E', octave: 4, position: 12, ledgerLines: 2, onLine: true, posDesc: '上加二线' },
  { note: 'F4', name: 'F', octave: 4, position: 13, ledgerLines: 2, onLine: false, posDesc: '上加二间' },
  { note: 'G4', name: 'G', octave: 4, position: 14, ledgerLines: 3, onLine: true, posDesc: '上加三线' }
]

// 调号数据 - 升号调（高音谱表位置）
// 升号顺序：F C G D A E B
// 参考标准五线谱：F#在五线，C#在第三间，G#在上加一间，D#在第四线，A#在第二间，E#在第四间，B#在第三线
const SHARP_KEYS_TREBLE = [
  { name: 'C大调', sharps: 0, positions: [] },
  { name: 'G大调', sharps: 1, positions: [8] },                    // F#(五线)
  { name: 'D大调', sharps: 2, positions: [8, 5] },                 // F#, C#(三间)
  { name: 'A大调', sharps: 3, positions: [8, 5, 9] },              // F#, C#, G#(上加一间) ★超出五线
  { name: 'E大调', sharps: 4, positions: [8, 5, 9, 6] },           // F#, C#, G#, D#(四线)
  { name: 'B大调', sharps: 5, positions: [8, 5, 9, 6, 3] },        // F#, C#, G#, D#, A#(二间)
  { name: 'F#大调', sharps: 6, positions: [8, 5, 9, 6, 3, 7] },    // +E#(四间)
  { name: 'C#大调', sharps: 7, positions: [8, 5, 9, 6, 3, 7, 4] }  // +B#(三线)
]

// 调号数据 - 降号调（高音谱表位置）
// 降号顺序：B E A D G C F
// 参考标准五线谱：Bb在三线，Eb在四间，Ab在二间，Db在四线，Gb在二线，Cb在三间，Fb在一间
const FLAT_KEYS_TREBLE = [
  { name: 'F大调', flats: 1, positions: [4] },                     // Bb(三线)
  { name: 'Bb大调', flats: 2, positions: [4, 7] },                 // Bb, Eb(四间)
  { name: 'Eb大调', flats: 3, positions: [4, 7, 3] },              // Bb, Eb, Ab(二间)
  { name: 'Ab大调', flats: 4, positions: [4, 7, 3, 6] },           // Bb, Eb, Ab, Db(四线)
  { name: 'Db大调', flats: 5, positions: [4, 7, 3, 6, 2] },        // Bb, Eb, Ab, Db, Gb(二线)
  { name: 'Gb大调', flats: 6, positions: [4, 7, 3, 6, 2, 5] },     // +Cb(三间)
  { name: 'Cb大调', flats: 7, positions: [4, 7, 3, 6, 2, 5, 1] }   // +Fb(一间)
]

// 调号数据 - 升号调（低音谱表位置）
// 低音谱升号位置：F#在四线，C#在二间，G#在四间，D#在三线，A#在一间，E#在三间，B#在二线
const SHARP_KEYS_BASS = [
  { name: 'C大调', sharps: 0, positions: [] },
  { name: 'G大调', sharps: 1, positions: [6] },                    // F#(四线)
  { name: 'D大调', sharps: 2, positions: [6, 3] },                 // F#, C#(二间)
  { name: 'A大调', sharps: 3, positions: [6, 3, 7] },              // F#, C#, G#(四间)
  { name: 'E大调', sharps: 4, positions: [6, 3, 7, 4] },           // F#, C#, G#, D#(三线)
  { name: 'B大调', sharps: 5, positions: [6, 3, 7, 4, 1] },        // F#, C#, G#, D#, A#(一间)
  { name: 'F#大调', sharps: 6, positions: [6, 3, 7, 4, 1, 5] },    // +E#(三间)
  { name: 'C#大调', sharps: 7, positions: [6, 3, 7, 4, 1, 5, 2] }  // +B#(二线)
]

// 调号数据 - 降号调（低音谱表位置）
// 低音谱降号位置：Bb在二线，Eb在三间，Ab在一间，Db在三线，Gb在一线下方，Cb在二间，Fb在一线下方
const FLAT_KEYS_BASS = [
  { name: 'F大调', flats: 1, positions: [2] },                     // Bb(二线)
  { name: 'Bb大调', flats: 2, positions: [2, 5] },                 // Bb, Eb(三间)
  { name: 'Eb大调', flats: 3, positions: [2, 5, 1] },              // Bb, Eb, Ab(一间)
  { name: 'Ab大调', flats: 4, positions: [2, 5, 1, 4] },           // Bb, Eb, Ab, Db(三线)
  { name: 'Db大调', flats: 5, positions: [2, 5, 1, 4, 0] },        // Bb, Eb, Ab, Db, Gb(一线)
  { name: 'Gb大调', flats: 6, positions: [2, 5, 1, 4, 0, 3] },     // +Cb(二间)
  { name: 'Cb大调', flats: 7, positions: [2, 5, 1, 4, 0, 3, -1] }  // +Fb(下加一间) ★超出五线
]

const NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 可选答案（包含升降号）
const ALL_ANSWER_OPTIONS = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C#', 'D#', 'F#', 'G#', 'A#', 'Cb', 'Db', 'Eb', 'Gb', 'Ab', 'Bb']

// 音高频率 (A4 = 440Hz)
function noteToFrequency(noteName, octave) {
  const noteIndex = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].indexOf(noteName)
  const midi = (octave + 1) * 12 + noteIndex
  return 440 * Math.pow(2, (midi - 69) / 12)
}

Page({
  data: {
    mode: 'note', // 'note' 音符识别, 'keysig' 调号判断, 'scale' 调号识别
    clef: 'treble', // 'treble' 高音谱号, 'bass' 低音谱号
    // 音频加载状态
    audioLoading: true,
    // 音符显示方式：'noteName' 音名, 'solfa' 简谱
    noteDisplayType: 'noteName',
    // 音符答案选项（音名和简谱对照）
    noteAnswerOptions: [
      { note: 'C', solfa: 'Do' },
      { note: 'D', solfa: 'Re' },
      { note: 'E', solfa: 'Mi' },
      { note: 'F', solfa: 'Fa' },
      { note: 'G', solfa: 'Sol' },
      { note: 'A', solfa: 'La' },
      { note: 'B', solfa: 'Si' }
    ],
    // 简谱答案选项（带八度标记，根据当前音符动态生成）
    solfaAnswerOptions: [],
    // 统一难度系统：每个模式都有初级和高级
    difficulty: 'basic', // 'basic' 初级, 'advanced' 高级
    showDifficultyPopup: false,
    currentDifficultyInfo: {},
    currentNote: null,
    notePosition: 0, // 音符在谱表上的位置
    currentKeySignature: null, // 当前调号题目
    answered: false,
    isCorrect: false,
    correctAnswer: '',
    showAnswer: false, // 是否显示正确答案
    isPeeked: false,   // 是否是直接查看答案（区分答错和查看答案）
    stats: {
      total: 0,
      correct: 0
    },
    accuracy: 0,
    // 五线谱主线位置（position值：0=第一线, 2=第二线, 4=第三线, 6=第四线, 8=第五线）
    mainStaffLines: [0, 2, 4, 6, 8],
    // 当前需要显示的加线（音符模式）
    lowerLedgerLines: [], // 下加线
    upperLedgerLines: [], // 上加线
    // 调号模式的加线
    keysigLowerLedgerLines: [], // 调号下加线
    keysigUpperLedgerLines: [], // 调号上加线
    keySignatureOptions: [], // 调号答案选项
    // 调号识别相关
    currentScale: null, // 当前音阶
    scaleNotes: [], // 音阶音符（完整答案，用于验证）
    displayNotes: [], // 显示用的音符（隐藏空白位置）
    solfegeNumbers: SOLFEGE_NUMBERS, // 首调数字
    intervals: INTERVALS, // 音程
    scaleOptions: [], // 音阶选项
    showScaleAnswer: false, // 是否显示音阶答案
    majorScales: MAJOR_SCALES, // 所有大调音阶
    // 填空题相关
    fillBlanks: [], // 填空题的空白位置
    fillBlankMap: {}, // 空白位置映射，用于WXML判断
    fillAnswers: [], // 用户填的答案
    fillStatus: [], // 每个填空的状态：null/correct/wrong
    currentFillIndex: -1, // 当前选中的填空位置
    fillOptions: [], // 填空选项
    fillCorrectCount: 0, // 填对的数量
    fillValidationMsg: '', // 填空验证提示信息
    showReference: false, // 是否显示五线谱参考表
    showScaleReference: false, // 是否显示音阶参考表
    showKeysigReference: false, // 是否显示调号口诀参考表
    // 升降号音名提示
    showAccidentalTooltip: false,
    tooltipNoteName: '',
    tooltipBottom: 0,
    tooltipLeft: 0,
    // 收藏和历史记录
    favorites: [], // 收藏列表
    historyRecords: [], // 历史记录（自动保存）
    showFavoritePanel: false // 是否显示收藏面板
  },

  // 音频池（使用真实钢琴音）
  audioPool: {},
  audioIndex: {},
  loadedCount: 0,
  totalCount: 0,

  // 音名转MIDI
  noteNameToMidi(noteName, octave) {
    const noteIndex = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].indexOf(noteName)
    if (noteIndex === -1) return 60 // 默认C4
    return (octave + 1) * 12 + noteIndex
  },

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
    // 限制在有效范围内 (C3-B5)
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
    const stats = wx.getStorageSync('staffReadingStats') || { total: 0, correct: 0 }
    const mode = this.data.mode
    const favorites = wx.getStorageSync(`staffReadingFavorites_${mode}`) || []
    const historyRecords = wx.getStorageSync(`staffReadingHistory_${mode}`) || []

    this.setData({
      stats,
      favorites,
      historyRecords,
      accuracy: stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0
    })
    // 预加载钢琴音频
    this.preloadAudio()
    this.generateQuestion()
  },

  onUnload() {
    // 清理音频资源
    Object.values(this.audioPool).forEach(pool => {
      pool.forEach(audio => audio.destroy())
    })
    this.audioPool = {}
    this.audioIndex = {}
    // 保存统计数据
    const app = getApp()
    if (app && app.globalData) {
      app.globalData.staffReadingStats = this.data.stats
    }
  },

  onHide() {
    // 页面隐藏时不需要额外操作，题目已在生成时保存到历史记录
  },

  // 切换练习模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode

    // 加载该模式的收藏夹和历史记录
    const favorites = wx.getStorageSync(`staffReadingFavorites_${mode}`) || []
    const historyRecords = wx.getStorageSync(`staffReadingHistory_${mode}`) || []

    this.setData({
      mode,
      difficulty: 'basic',
      answered: false,
      currentNote: null,
      currentKeySignature: null,
      currentScale: null,
      showScaleAnswer: false,
      favorites,
      historyRecords,
      showFavoritePanel: false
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

  // 切换音符显示方式（音名/简谱）
  switchNoteDisplayType(e) {
    const noteDisplayType = e.currentTarget.dataset.type
    this.setData({ noteDisplayType })
  },

  // 统一的难度切换
  switchDifficulty(e) {
    const difficulty = e.currentTarget.dataset.difficulty
    this.setData({
      difficulty,
      answered: false,
      currentNote: null,
      currentKeySignature: null,
      currentScale: null,
      showScaleAnswer: false,
      fillBlanks: [],
      fillAnswers: [],
      fillStatus: [],
      currentFillIndex: -1,
      fillValidationMsg: ''
    })
    this.generateQuestion()
  },

  // 显示难度说明悬浮框
  showDifficultyInfo() {
    const titles = { note: '音符识别', keysig: '调号判断', scale: '调号识别' }
    const info = {
      note: {
        basicDesc: '练习五线谱内的音符（第一线E至第五线F），不含加线',
        advancedDesc: '练习含上下加线的音符，涵盖完整音域（下加三线至上加三线）'
      },
      keysig: {
        basicDesc: '练习1-2个升降号的调（G、D大调 / F、Bb大调）',
        advancedDesc: '练习全部调号（1-7个升降号，涵盖所有15个大调）'
      },
      scale: {
        basicDesc: '练习基本调（C、D、E、F、G、A、B大调），调名为基本音名',
        advancedDesc: '练习全部15个大调（含C#、Db、Eb、F#、Gb、Ab、Bb、Cb变化调）'
      }
    }
    this.setData({
      showDifficultyPopup: true,
      currentDifficultyInfo: {
        title: titles[this.data.mode],
        ...info[this.data.mode]
      }
    })
  },

  // 隐藏难度说明悬浮框
  hideDifficultyInfo() {
    this.setData({ showDifficultyPopup: false })
  },

  // 切换显示音阶参考表
  toggleScaleReference() {
    this.setData({
      showScaleReference: !this.data.showScaleReference
    })
  },

  toggleKeysigReference() {
    this.setData({
      showKeysigReference: !this.data.showKeysigReference
    })
  },

  // 点击升降号显示音名（只有关键升降号才显示）
  showAccidentalNote(e) {
    const index = e.currentTarget.dataset.index
    const isKey = e.currentTarget.dataset.isKey
    const keySig = this.data.currentKeySignature

    // 只有关键升降号才显示提示
    if (!isKey || !keySig || !keySig.accidentalNoteNames) return

    const noteInfo = keySig.accidentalNoteNames[index]
    const position = keySig.positions[index]

    // 计算提示气泡位置
    const tooltipBottom = 120 + position * 18 + 60 // 在升降号上方
    const tooltipLeft = index * 28 + 20 + 14 // 居中对齐

    // 如果已经显示，则隐藏
    if (this.data.showAccidentalTooltip) {
      this.setData({ showAccidentalTooltip: false })
      return
    }

    this.setData({
      showAccidentalTooltip: true,
      tooltipNoteName: noteInfo.name,
      tooltipSolfege: noteInfo.solfege,
      tooltipOctaveType: noteInfo.octaveType, // 'high', 'mid', 'low'
      tooltipBottom,
      tooltipLeft
    })

    // 2秒后自动隐藏
    setTimeout(() => {
      this.setData({ showAccidentalTooltip: false })
    }, 2000)
  },

  // 生成新题目
  generateQuestion() {
    if (this.data.mode === 'note') {
      this.generateNoteQuestion()
    } else if (this.data.mode === 'keysig') {
      this.generateKeySignatureQuestion()
    } else if (this.data.mode === 'scale') {
      this.generateScaleFillQuestion()
    }
    // 题目生成后立即保存到历史记录
    setTimeout(() => {
      this.saveToHistory()
    }, 100)
  },

  // 生成音符题目
  generateNoteQuestion() {
    let notes = this.data.clef === 'treble' ? TREBLE_NOTES : BASS_NOTES

    // 根据难度筛选音符
    if (this.data.difficulty === 'basic') {
      // 初级：仅五线谱范围内，不含加线（position 0~8）
      notes = notes.filter(n => n.position >= 0 && n.position <= 8)
    }

    const randomIndex = Math.floor(Math.random() * notes.length)
    const note = notes[randomIndex]

    // 计算需要显示的加线
    const lowerLedgerLines = []
    const upperLedgerLines = []

    // 下加线：position为-2,-4,-6时是线，-1,-3,-5是间
    // 间上的音也需要显示其上方的加线
    if (note.position < 0) {
      // 需要显示从-2开始到音符位置的所有加线（偶数position）
      for (let pos = -2; pos >= Math.min(note.position, -2); pos -= 2) {
        if (pos >= -6) {
          lowerLedgerLines.push(pos)
        }
      }
    }

    // 上加线：position为10,12,14时是线，9,11,13是间
    if (note.position > 8) {
      for (let pos = 10; pos <= Math.max(note.position, 10); pos += 2) {
        if (pos <= 14) {
          upperLedgerLines.push(pos)
        }
      }
    }

    // 生成简谱答案选项（带八度标记）
    const solfaAnswerOptions = this.generateSolfaOptions(note.octave)

    this.setData({
      currentNote: note,
      notePosition: note.position,
      lowerLedgerLines,
      upperLedgerLines,
      solfaAnswerOptions,
      answered: false,
      isCorrect: false
    })

    // 播放音符
    setTimeout(() => {
      this.playNoteSound(note.name, note.octave)
    }, 300)
  },

  // 生成简谱答案选项（带八度标记）
  generateSolfaOptions(currentOctave) {
    const solfaMap = {
      'C': { solfa: 'Do', num: '1' },
      'D': { solfa: 'Re', num: '2' },
      'E': { solfa: 'Mi', num: '3' },
      'F': { solfa: 'Fa', num: '4' },
      'G': { solfa: 'Sol', num: '5' },
      'A': { solfa: 'La', num: '6' },
      'B': { solfa: 'Si', num: '7' }
    }
    const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

    // 确定八度类型：
    // 中央C (C4) 是中音，C5及以上是高音，C3及以下是低音
    // 对于高音谱号：octave >= 5 是高音，octave = 4 是中音，octave <= 3 是低音
    // 对于低音谱号：octave >= 4 是高音，octave = 3 是中音，octave <= 2 是低音
    const getOctaveType = (octave) => {
      if (this.data.clef === 'treble') {
        if (octave >= 5) return 'high'
        if (octave === 4) return 'mid'
        return 'low'
      } else {
        // 低音谱号
        if (octave >= 4) return 'high'
        if (octave === 3) return 'mid'
        return 'low'
      }
    }

    const octaveType = getOctaveType(currentOctave)

    return notes.map(note => ({
      note,
      solfa: solfaMap[note].solfa,
      num: solfaMap[note].num,
      octaveType
    }))
  },

  // 生成调号判断题目
  generateKeySignatureQuestion() {
    // 根据谱号选择对应的调号数据
    let sharpKeys = this.data.clef === 'treble' ? SHARP_KEYS_TREBLE : SHARP_KEYS_BASS
    let flatKeys = this.data.clef === 'treble' ? FLAT_KEYS_TREBLE : FLAT_KEYS_BASS

    // 根据难度筛选调号
    if (this.data.difficulty === 'basic') {
      // 初级：1-2个升降号
      sharpKeys = sharpKeys.filter(k => k.sharps >= 1 && k.sharps <= 2)
      flatKeys = flatKeys.filter(k => k.flats >= 1 && k.flats <= 2)
    } else {
      // 高级：排除C大调（无升降号），使用全部
      sharpKeys = sharpKeys.filter(k => k.sharps >= 1)
    }

    // 随机选择升号或降号调
    const useSharp = Math.random() > 0.5
    const keys = useSharp ? sharpKeys : flatKeys
    const randomIndex = Math.floor(Math.random() * keys.length)
    const keySignature = keys[randomIndex]

    // 生成选项 - 根据难度范围生成
    let allKeys
    if (this.data.difficulty === 'basic') {
      // 初级选项只从1-2个升降号中选
      const basicSharp = (this.data.clef === 'treble' ? SHARP_KEYS_TREBLE : SHARP_KEYS_BASS).filter(k => k.sharps >= 1 && k.sharps <= 2)
      const basicFlat = (this.data.clef === 'treble' ? FLAT_KEYS_TREBLE : FLAT_KEYS_BASS).filter(k => k.flats >= 1 && k.flats <= 2)
      allKeys = [...basicSharp, ...basicFlat]
    } else {
      allKeys = [...(this.data.clef === 'treble' ? SHARP_KEYS_TREBLE : SHARP_KEYS_BASS).slice(1), ...(this.data.clef === 'treble' ? FLAT_KEYS_TREBLE : FLAT_KEYS_BASS)]
    }

    const options = [keySignature.name]
    while (options.length < Math.min(4, allKeys.length)) {
      const randomKey = allKeys[Math.floor(Math.random() * allKeys.length)]
      if (!options.includes(randomKey.name)) {
        options.push(randomKey.name)
      }
    }
    // 打乱选项顺序
    options.sort(() => Math.random() - 0.5)

    // 位置描述映射（扩展到上下加线区域）
    const positionDesc = {
      '-2': '下加一线', '-1': '下加一间',
      0: '第一线', 1: '第一间', 2: '第二线', 3: '第二间',
      4: '第三线', 5: '第三间', 6: '第四线', 7: '第四间',
      8: '第五线', 9: '上加一间', 10: '上加一线', 11: '上加二间'
    }

    let lastAccidentalPos = ''
    let secondLastAccidentalPos = ''

    if (useSharp || keySignature.sharps > 0) {
      // 升号调：最后一个升号位置
      const numSharps = keySignature.sharps || keySignature.positions.length
      if (numSharps > 0) {
        const lastPos = keySignature.positions[numSharps - 1]
        lastAccidentalPos = positionDesc[lastPos] || ''
      }
    } else {
      // 降号调：倒数第二个降号位置
      const numFlats = keySignature.flats || keySignature.positions.length
      if (numFlats >= 2) {
        const secondLastPos = keySignature.positions[numFlats - 2]
        secondLastAccidentalPos = positionDesc[secondLastPos] || ''
      }
    }

    // 计算需要显示的加线
    const keysigLowerLedgerLines = []
    const keysigUpperLedgerLines = []

    // 遍历所有升降号位置，找出需要的加线
    keySignature.positions.forEach(pos => {
      // 下加线区域：position < 0
      // position=-1是下加一间，需要显示下加一线(-2)作为参考
      // position=-2是下加一线，需要显示
      // position=-3是下加二间，需要显示下加一线(-2)和下加二线(-4)
      if (pos < 0) {
        // 计算需要显示哪些加线
        // 对于间位置(奇数)，需要显示其上方的线；对于线位置(偶数)，需要显示该线
        const targetLine = pos % 2 === 0 ? pos : pos - 1  // 间位置向下取到线位置
        for (let p = -2; p >= targetLine; p -= 2) {
          if (p >= -6 && !keysigLowerLedgerLines.includes(p)) {
            keysigLowerLedgerLines.push(p)
          }
        }
      }
      // 上加线区域：position > 8
      // position=9是上加一间，需要显示上加一线(10)作为参考
      // position=10是上加一线，需要显示
      // position=11是上加二间，需要显示上加一线(10)和上加二线(12)
      if (pos > 8) {
        // 对于间位置(奇数)，需要显示其下方的线；对于线位置(偶数)，需要显示该线
        const targetLine = pos % 2 === 0 ? pos : pos + 1  // 间位置向上取到线位置
        for (let p = 10; p <= targetLine; p += 2) {
          if (p <= 14 && !keysigUpperLedgerLines.includes(p)) {
            keysigUpperLedgerLines.push(p)
          }
        }
      }
    })

    // 获取该调的音阶音符
    const scaleName = keySignature.name
    const matchedScale = MAJOR_SCALES.find(s => s.name === scaleName)
    const scaleNotes = matchedScale ? matchedScale.notes : []

    // 固定唱名制：C=1, D=2, E=3, F=4, G=5, A=6, B=7
    // 升号顺序 F C G D A E B 对应简谱 4 1 5 2 6 3 7
    // 降号顺序 B E A D G C F 对应简谱 7 3 6 2 5 1 4
    const sharpNoteData = [
      { name: 'F', solfege: '4' },
      { name: 'C', solfege: '1' },
      { name: 'G', solfege: '5' },
      { name: 'D', solfege: '2' },
      { name: 'A', solfege: '6' },
      { name: 'E', solfege: '3' },
      { name: 'B', solfege: '7' }
    ]
    const flatNoteData = [
      { name: 'B', solfege: '7' },
      { name: 'E', solfege: '3' },
      { name: 'A', solfege: '6' },
      { name: 'D', solfege: '2' },
      { name: 'G', solfege: '5' },
      { name: 'C', solfege: '1' },
      { name: 'F', solfege: '4' }
    ]

    // 升号在各谱号的八度信息
    // 高音谱表：F#(pos8)=F5, C#(pos5)=C5, G#(pos9)=G5, D#(pos6)=D5, A#(pos3)=A4, E#(pos7)=E5, B#(pos4)=B4
    // 低音谱表：F#(pos6)=F3, C#(pos3)=C3, G#(pos7)=G3, D#(pos4)=D3, A#(pos1)=A2, E#(pos5)=E3, B#(pos2)=B2
    const sharpOctavesTreble = [5, 5, 5, 5, 4, 5, 4]
    const sharpOctavesBass = [3, 3, 3, 3, 2, 3, 2]

    // 降号在各谱号的八度信息
    // 高音谱表：Bb(pos4)=B4, Eb(pos7)=E5, Ab(pos3)=A4, Db(pos6)=D5, Gb(pos2)=G4, Cb(pos5)=C5, Fb(pos1)=F4
    // 低音谱表：Bb(pos2)=B2, Eb(pos5)=E3, Ab(pos1)=A2, Db(pos4)=D3, Gb(pos0)=G2, Cb(pos3)=C3, Fb(pos-1)=F2
    const flatOctavesTreble = [4, 5, 4, 5, 4, 5, 4]
    const flatOctavesBass = [2, 3, 2, 3, 2, 3, 2]

    // 根据八度确定音区类型
    const getOctaveType = (octave) => {
      if (octave >= 5) return 'high'   // 高音
      if (octave <= 3) return 'low'    // 低音
      return 'mid'                      // 中音
    }

    // 根据谱号和升降号类型生成音名对象列表
    const isSharpKey = useSharp || keySignature.sharps > 0
    const clef = this.data.clef
    const numAccidentals = keySignature.positions.length

    let accidentalNoteNames = []
    if (isSharpKey) {
      const octaves = clef === 'treble' ? sharpOctavesTreble : sharpOctavesBass
      for (let i = 0; i < numAccidentals; i++) {
        accidentalNoteNames.push({
          name: sharpNoteData[i].name,
          solfege: sharpNoteData[i].solfege,
          octaveType: getOctaveType(octaves[i])
        })
      }
    } else {
      const octaves = clef === 'treble' ? flatOctavesTreble : flatOctavesBass
      for (let i = 0; i < numAccidentals; i++) {
        accidentalNoteNames.push({
          name: flatNoteData[i].name,
          solfege: flatNoteData[i].solfege,
          octaveType: getOctaveType(octaves[i])
        })
      }
    }

    this.setData({
      currentKeySignature: {
        ...keySignature,
        isSharp: useSharp || keySignature.sharps > 0,
        lastAccidentalPos,
        secondLastAccidentalPos,
        scaleNotes,
        accidentalNoteNames
      },
      keySignatureOptions: options,
      keysigLowerLedgerLines,
      keysigUpperLedgerLines,
      answered: false,
      isCorrect: false,
      showAccidentalTooltip: false
    })
  },

  // 生成调号识别填空题
  generateScaleFillQuestion() {
    // 根据难度选择音阶范围
    let scalePool
    if (this.data.difficulty === 'basic') {
      // 初级：基本调
      scalePool = MAJOR_SCALES.filter(s => s.root.length === 1)
    } else {
      // 高级：全部
      scalePool = MAJOR_SCALES
    }

    // 随机选择一个大调音阶
    const randomIndex = Math.floor(Math.random() * scalePool.length)
    const scale = scalePool[randomIndex]

    // 随机选择3-5个位置作为填空（不包括第一个和最后一个）
    const blankCount = Math.floor(Math.random() * 3) + 3 // 3-5个空
    const availablePositions = [1, 2, 3, 4, 5, 6] // 位置1-6可以作为填空
    const blanks = []

    while (blanks.length < blankCount && availablePositions.length > 0) {
      const randIdx = Math.floor(Math.random() * availablePositions.length)
      blanks.push(availablePositions[randIdx])
      availablePositions.splice(randIdx, 1)
    }
    blanks.sort((a, b) => a - b)

    // 创建空白位置映射（用于WXML判断）
    const fillBlankMap = {}
    blanks.forEach(idx => {
      fillBlankMap[idx] = true
    })

    // 初始化用户答案数组和状态数组
    const fillAnswers = new Array(8).fill('')
    const fillStatus = new Array(8).fill('')
    // 创建显示用的音符数组（隐藏空白位置的答案）
    const displayNotes = new Array(8).fill('')
    // 非空白位置直接填入正确答案
    scale.notes.forEach((note, idx) => {
      if (!blanks.includes(idx)) {
        fillAnswers[idx] = note
        displayNotes[idx] = note
      }
    })

    // 生成填空选项（正确答案 + 一些干扰项）
    const correctAnswers = blanks.map(idx => scale.notes[idx])
    const allOptions = [...new Set(correctAnswers)] // 去重的正确答案

    // 添加干扰项
    const distractors = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C#', 'D#', 'F#', 'G#', 'Cb', 'Db', 'Eb', 'Gb', 'Ab', 'Bb']
    while (allOptions.length < 8) {
      const distractor = distractors[Math.floor(Math.random() * distractors.length)]
      if (!allOptions.includes(distractor)) {
        allOptions.push(distractor)
      }
    }
    allOptions.sort(() => Math.random() - 0.5)

    this.setData({
      currentScale: scale,
      scaleNotes: scale.notes,
      displayNotes: displayNotes,
      fillBlanks: blanks,
      fillBlankMap: fillBlankMap,
      fillAnswers: fillAnswers,
      fillStatus: fillStatus,
      fillOptions: allOptions,
      currentFillIndex: blanks[0], // 默认选中第一个空
      answered: false,
      isCorrect: false,
      showScaleAnswer: false,
      fillCorrectCount: 0,
      fillValidationMsg: ''
    })
  },

  // 选择填空位置
  selectFillBlank(e) {
    if (this.data.answered) return
    const index = e.currentTarget.dataset.index
    // 只允许选择尚未正确填入的空白位置
    if (this.data.fillBlankMap[index] && this.data.fillStatus[index] !== 'correct') {
      this.setData({ currentFillIndex: index, fillValidationMsg: '' })
    }
  },

  // 填入答案（实时校验）
  fillAnswer(e) {
    if (this.data.answered || this.data.currentFillIndex < 0) return

    const answer = e.currentTarget.dataset.note
    const currentIdx = this.data.currentFillIndex
    const correctNote = this.data.scaleNotes[currentIdx]

    // 复制数组并更新当前位置
    const fillAnswers = [...this.data.fillAnswers]
    const fillStatus = [...this.data.fillStatus]
    fillAnswers[currentIdx] = answer

    if (answer === correctNote) {
      // 回答正确
      fillStatus[currentIdx] = 'correct'
      const fillCorrectCount = this.data.fillCorrectCount + 1

      // 找下一个未完成的空白位置
      let nextIndex = -1
      for (const idx of this.data.fillBlanks) {
        if (idx > currentIdx && fillStatus[idx] !== 'correct') {
          nextIndex = idx
          break
        }
      }
      if (nextIndex < 0) {
        for (const idx of this.data.fillBlanks) {
          if (fillStatus[idx] !== 'correct') {
            nextIndex = idx
            break
          }
        }
      }

      // 检查是否全部完成
      const allCorrect = this.data.fillBlanks.every(idx => fillStatus[idx] === 'correct')

      if (allCorrect) {
        // 全部填对，自动提交
        const stats = { ...this.data.stats }
        stats.total++
        stats.correct++
        wx.vibrateShort({ type: 'light' })

        this.setData({
          fillAnswers,
          fillStatus,
          fillCorrectCount,
          currentFillIndex: -1,
          answered: true,
          isCorrect: true,
          correctAnswer: this.data.currentScale.name,
          showScaleAnswer: true,
          fillValidationMsg: '',
          stats,
          accuracy: Math.round(stats.correct / stats.total * 100)
        })
        wx.setStorageSync('staffReadingStats', stats)
        return
      }

      // 还有未完成的空，更新当前答案并移到下一个
      this.setData({
        fillAnswers,
        fillStatus,
        fillCorrectCount,
        currentFillIndex: nextIndex >= 0 ? nextIndex : -1,
        fillValidationMsg: ''
      })
      wx.vibrateShort({ type: 'light' })
    } else {
      // 回答错误，提示但不移动到下一个
      fillStatus[currentIdx] = 'wrong'
      this.setData({
        fillAnswers,
        fillStatus,
        fillValidationMsg: '回答错误，请重试'
      })
      wx.vibrateShort({ type: 'heavy' })

      // 短暂显示错误后清除，让用户重新填
      const self = this
      setTimeout(() => {
        if (self.data.fillStatus[currentIdx] === 'wrong') {
          const newFillAnswers = [...self.data.fillAnswers]
          const newFillStatus = [...self.data.fillStatus]
          newFillAnswers[currentIdx] = ''
          newFillStatus[currentIdx] = ''
          self.setData({
            fillAnswers: newFillAnswers,
            fillStatus: newFillStatus,
            fillValidationMsg: ''
          })
        }
      }, 800)
    }
  },

  // 提交填空答案（放弃按钮，直接查看答案）
  submitFillAnswer() {
    const { scaleNotes, fillBlanks, fillStatus } = this.data

    // 计算已正确的数量
    let correctCount = fillBlanks.filter(idx => fillStatus[idx] === 'correct').length

    const stats = { ...this.data.stats }
    stats.total++
    wx.vibrateShort({ type: 'heavy' })

    this.setData({
      answered: true,
      isCorrect: false,
      correctAnswer: this.data.currentScale.name,
      showScaleAnswer: true,
      fillCorrectCount: correctCount,
      fillValidationMsg: '',
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100)
    })

    wx.setStorageSync('staffReadingStats', stats)
  },

  // 切换显示音阶答案
  toggleScaleAnswer() {
    this.setData({
      showScaleAnswer: !this.data.showScaleAnswer
    })
  },

  // 播放音符声音 - 使用真实钢琴音
  playNoteSound(noteName, octave) {
    const midi = this.noteNameToMidi(noteName, octave)
    this.playRealPianoNote(midi)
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

    // 根据显示类型设置正确答案显示
    const correctOption = this.data.noteAnswerOptions.find(opt => opt.note === correct)
    const correctAnswer = this.data.noteDisplayType === 'solfa'
      ? (correctOption ? correctOption.solfa : correct)
      : correct

    this.setData({
      answered: true,
      isCorrect,
      correctAnswer,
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
    this.setData({
      fillBlanks: [],
      fillAnswers: [],
      fillStatus: [],
      currentFillIndex: -1,
      fillCorrectCount: 0,
      fillValidationMsg: '',
      showAnswer: false,
      isPeeked: false
    })
    this.generateQuestion()
  },

  // 重试本题（不生成新题，只清除答案状态）
  retryQuestion() {
    if (this.data.mode === 'scale') {
      // 填空题重试：清空用户填的答案
      const fillAnswers = new Array(8).fill('')
      const fillStatus = new Array(8).fill('')
      this.data.scaleNotes.forEach((note, idx) => {
        if (!this.data.fillBlankMap[idx]) {
          fillAnswers[idx] = note
        }
      })
      this.setData({
        answered: false,
        isCorrect: false,
        correctAnswer: '',
        showScaleAnswer: false,
        showAnswer: false,
        isPeeked: false,
        fillAnswers,
        fillStatus,
        currentFillIndex: this.data.fillBlanks[0],
        fillCorrectCount: 0,
        fillValidationMsg: ''
      })
    } else {
      this.setData({
        answered: false,
        isCorrect: false,
        correctAnswer: '',
        showScaleAnswer: false,
        showAnswer: false,
        isPeeked: false
      })
      // 重新播放音符帮助用户
      if (this.data.mode === 'note' && this.data.currentNote) {
        setTimeout(() => {
          this.playNoteSound(this.data.currentNote.name, this.data.currentNote.octave)
        }, 300)
      }
    }
  },

  // 查看正确答案
  showCorrectAnswer() {
    this.setData({ showAnswer: true })
  },

  // 直接查看答案（未答题时使用）
  peekAnswer() {
    let correctAnswer = ''
    if (this.data.mode === 'note') {
      const noteName = this.data.currentNote ? this.data.currentNote.name : ''
      if (this.data.noteDisplayType === 'solfa') {
        const correctOption = this.data.noteAnswerOptions.find(opt => opt.note === noteName)
        correctAnswer = correctOption ? correctOption.solfa : noteName
      } else {
        correctAnswer = noteName
      }
    } else if (this.data.mode === 'keysig') {
      correctAnswer = this.data.currentKeySignature ? this.data.currentKeySignature.name : ''
    } else if (this.data.mode === 'scale') {
      correctAnswer = this.data.currentScale ? this.data.currentScale.name : ''
    }

    this.setData({
      answered: true,
      isCorrect: false,
      isPeeked: true,
      showAnswer: true,
      correctAnswer
    })
  },

  // 重置统计
  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置识谱练习的统计数据吗?',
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
  },

  // 切换显示五线谱参考表
  toggleReference() {
    this.setData({
      showReference: !this.data.showReference
    })
  },

  // ===== 收藏功能 =====
  // 切换收藏面板显示
  toggleFavoritePanel() {
    this.setData({ showFavoritePanel: !this.data.showFavoritePanel })
  },

  // 保存当前题目到收藏
  saveToFavorite() {
    const { mode, difficulty, clef, noteDisplayType, currentNote, currentKeySignature, currentScale,
            fillBlanks, fillBlankMap, scaleNotes, displayNotes, fillOptions,
            lowerLedgerLines, upperLedgerLines, keysigLowerLedgerLines, keysigUpperLedgerLines,
            keySignatureOptions } = this.data
    const modeNames = { note: '辨识音符', keysig: '辨识调号', scale: '辨识调内音' }
    const diffNames = { basic: '初阶', advanced: '高阶' }
    const clefNames = { treble: '高音谱', bass: '低音谱' }
    const displayNames = { noteName: '音名', solfa: '简谱' }
    // 简谱映射
    const jianpuMap = { 'C': '1', 'D': '2', 'E': '3', 'F': '4', 'G': '5', 'A': '6', 'B': '7' }

    let summary = `${modeNames[mode]} · ${diffNames[difficulty]}`
    if (mode === 'note') {
      summary += ` · ${displayNames[noteDisplayType]} · ${clefNames[clef]}`
    } else if (mode === 'keysig') {
      summary += ` · ${clefNames[clef]}`
    }

    // 添加具体题目信息到摘要，根据 noteDisplayType 选择显示方式
    if (mode === 'note' && currentNote) {
      // 根据显示类型选择音名或简谱
      let noteDisplay
      if (noteDisplayType === 'solfa') {
        // 简谱模式：显示数字 + 八度标记
        const num = jianpuMap[currentNote.name] || currentNote.name
        // 确定八度类型
        let octaveMark = ''
        if (clef === 'treble') {
          if (currentNote.octave >= 5) octaveMark = '̇'  // 高音点
          else if (currentNote.octave <= 3) octaveMark = '̣'  // 低音点
        } else {
          if (currentNote.octave >= 4) octaveMark = '̇'
          else if (currentNote.octave <= 2) octaveMark = '̣'
        }
        noteDisplay = num + octaveMark
      } else {
        // 音名模式：显示音名 + 八度
        noteDisplay = `${currentNote.name}${currentNote.octave}`
      }
      summary += ` · ${noteDisplay}`
    } else if (mode === 'keysig' && currentKeySignature) {
      summary += ` · ${currentKeySignature.name}`
    } else if (mode === 'scale' && currentScale) {
      summary += ` · ${currentScale.name}`
    }

    const record = {
      id: Date.now(),
      mode,
      difficulty,
      clef,
      noteDisplayType,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      // 保存具体题目数据
      questionData: {
        currentNote,
        currentKeySignature,
        currentScale,
        fillBlanks,
        fillBlankMap,
        scaleNotes,
        displayNotes,
        fillOptions,
        lowerLedgerLines,
        upperLedgerLines,
        keysigLowerLedgerLines,
        keysigUpperLedgerLines,
        keySignatureOptions,
        noteDisplayType
      }
    }

    // 使用模式特定的存储键
    const storageKey = `staffReadingFavorites_${mode}`
    let favorites = wx.getStorageSync(storageKey) || []

    // 检查是否已存在相同的题目（去重）
    const existIndex = favorites.findIndex(f => f.summary === record.summary)
    if (existIndex >= 0) {
      wx.showToast({ title: '已在收藏中', icon: 'none' })
      return
    }

    // 添加到最前面（不限数目）
    favorites.unshift(record)

    wx.setStorageSync(storageKey, favorites)
    this.setData({ favorites })
    wx.showToast({ title: '已收藏', icon: 'success' })
  },

  // 加载收藏的具体题目
  loadFavorite(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.favorites.find(f => f.id === id)
    if (record) {
      const qd = record.questionData

      // 如果是旧格式的收藏（没有题目数据），则切换配置后生成新题
      if (!qd) {
        this.setData({
          mode: record.mode,
          difficulty: record.difficulty,
          clef: record.clef,
          noteDisplayType: record.noteDisplayType || 'noteName',
          showFavoritePanel: false,
          answered: false,
          currentNote: null,
          currentKeySignature: null,
          currentScale: null,
          showScaleAnswer: false
        })
        this.generateQuestion()
        wx.showToast({ title: '已加载配置', icon: 'success' })
        return
      }

      // 初始化填空题的答案数组
      let fillAnswers = new Array(8).fill('')
      let fillStatus = new Array(8).fill('')

      if (record.mode === 'scale' && qd.scaleNotes && qd.fillBlanks) {
        // 非空白位置填入正确答案
        qd.scaleNotes.forEach((note, idx) => {
          if (!qd.fillBlanks.includes(idx)) {
            fillAnswers[idx] = note
          }
        })
      }

      this.setData({
        mode: record.mode,
        difficulty: record.difficulty,
        clef: record.clef,
        noteDisplayType: qd.noteDisplayType || record.noteDisplayType || 'noteName',
        showFavoritePanel: false,
        answered: false,
        isCorrect: false,
        showScaleAnswer: false,
        showAnswer: false,
        isPeeked: false,
        // 恢复具体题目数据
        currentNote: qd.currentNote || null,
        currentKeySignature: qd.currentKeySignature || null,
        currentScale: qd.currentScale || null,
        notePosition: qd.currentNote ? qd.currentNote.position : 0,
        fillBlanks: qd.fillBlanks || [],
        fillBlankMap: qd.fillBlankMap || {},
        scaleNotes: qd.scaleNotes || [],
        displayNotes: qd.displayNotes || [],
        fillOptions: qd.fillOptions || [],
        fillAnswers: fillAnswers,
        fillStatus: fillStatus,
        currentFillIndex: qd.fillBlanks && qd.fillBlanks.length > 0 ? qd.fillBlanks[0] : -1,
        fillCorrectCount: 0,
        fillValidationMsg: '',
        lowerLedgerLines: qd.lowerLedgerLines || [],
        upperLedgerLines: qd.upperLedgerLines || [],
        keysigLowerLedgerLines: qd.keysigLowerLedgerLines || [],
        keysigUpperLedgerLines: qd.keysigUpperLedgerLines || [],
        keySignatureOptions: qd.keySignatureOptions || []
      })

      // 如果是音符模式，播放音符
      if (record.mode === 'note' && qd.currentNote) {
        setTimeout(() => {
          this.playNoteSound(qd.currentNote.name, qd.currentNote.octave)
        }, 300)
      }

      wx.showToast({ title: '已加载', icon: 'success' })
    }
  },

  // 删除收藏
  deleteFavorite(e) {
    const id = e.currentTarget.dataset.id
    const mode = this.data.mode
    let favorites = this.data.favorites.filter(f => f.id !== id)
    wx.setStorageSync(`staffReadingFavorites_${mode}`, favorites)
    this.setData({ favorites })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // ===== 历史记录功能（自动保存） =====
  // 保存到历史记录
  saveToHistory() {
    const { mode, difficulty, clef, noteDisplayType, currentNote, currentKeySignature, currentScale,
            fillBlanks, fillBlankMap, scaleNotes, displayNotes, fillOptions,
            lowerLedgerLines, upperLedgerLines, keysigLowerLedgerLines, keysigUpperLedgerLines,
            keySignatureOptions } = this.data

    // 没有题目时不保存
    if (!currentNote && !currentKeySignature && !currentScale) return

    const modeNames = { note: '辨识音符', keysig: '辨识调号', scale: '辨识调内音' }
    const diffNames = { basic: '初阶', advanced: '高阶' }
    const clefNames = { treble: '高音谱', bass: '低音谱' }
    const displayNames = { noteName: '音名', solfa: '简谱' }
    // 简谱映射
    const jianpuMap = { 'C': '1', 'D': '2', 'E': '3', 'F': '4', 'G': '5', 'A': '6', 'B': '7' }

    let summary = `${modeNames[mode]} · ${diffNames[difficulty]}`
    if (mode === 'note') {
      summary += ` · ${displayNames[noteDisplayType]} · ${clefNames[clef]}`
    } else if (mode === 'keysig') {
      summary += ` · ${clefNames[clef]}`
    }

    // 添加具体题目信息到摘要，根据 noteDisplayType 选择显示方式
    if (mode === 'note' && currentNote) {
      let noteDisplay
      if (noteDisplayType === 'solfa') {
        const num = jianpuMap[currentNote.name] || currentNote.name
        let octaveMark = ''
        if (clef === 'treble') {
          if (currentNote.octave >= 5) octaveMark = '̇'
          else if (currentNote.octave <= 3) octaveMark = '̣'
        } else {
          if (currentNote.octave >= 4) octaveMark = '̇'
          else if (currentNote.octave <= 2) octaveMark = '̣'
        }
        noteDisplay = num + octaveMark
      } else {
        noteDisplay = `${currentNote.name}${currentNote.octave}`
      }
      summary += ` · ${noteDisplay}`
    } else if (mode === 'keysig' && currentKeySignature) {
      summary += ` · ${currentKeySignature.name}`
    } else if (mode === 'scale' && currentScale) {
      summary += ` · ${currentScale.name}`
    }

    const record = {
      id: Date.now(),
      mode,
      difficulty,
      clef,
      noteDisplayType,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      // 保存具体题目数据，以便加载时恢复
      questionData: {
        currentNote,
        currentKeySignature,
        currentScale,
        fillBlanks,
        fillBlankMap,
        scaleNotes,
        displayNotes,
        fillOptions,
        lowerLedgerLines,
        upperLedgerLines,
        keysigLowerLedgerLines,
        keysigUpperLedgerLines,
        keySignatureOptions,
        noteDisplayType
      }
    }

    // 使用模式特定的存储键
    const storageKey = `staffReadingHistory_${mode}`
    let historyRecords = wx.getStorageSync(storageKey) || []

    // 检查第一条记录是否与当前题目相同，避免重复添加
    if (historyRecords.length > 0 && historyRecords[0].summary === summary) {
      // 已经保存过这道题目，不重复添加
      return
    }

    // 添加新记录，最多保留4条
    historyRecords.unshift(record)
    historyRecords = historyRecords.slice(0, 4)

    wx.setStorageSync(storageKey, historyRecords)
    this.setData({ historyRecords })
  },

  // 加载历史记录
  loadHistory(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.historyRecords.find(h => h.id === id)
    if (record) {
      const qd = record.questionData

      // 如果是旧格式的历史记录（没有题目数据），则切换配置后生成新题
      if (!qd || !qd.currentNote && !qd.currentKeySignature && !qd.currentScale) {
        this.setData({
          mode: record.mode,
          difficulty: record.difficulty,
          clef: record.clef,
          noteDisplayType: record.noteDisplayType || 'noteName',
          answered: false,
          currentNote: null,
          currentKeySignature: null,
          currentScale: null,
          showScaleAnswer: false
        })
        this.generateQuestion()
        wx.showToast({ title: '已加载配置，生成新题', icon: 'none', duration: 1500 })
        return
      }

      // 初始化填空题的答案数组
      let fillAnswers = new Array(8).fill('')
      let fillStatus = new Array(8).fill('')

      if (record.mode === 'scale' && qd.scaleNotes && qd.fillBlanks) {
        // 非空白位置填入正确答案
        qd.scaleNotes.forEach((note, idx) => {
          if (!qd.fillBlanks.includes(idx)) {
            fillAnswers[idx] = note
          }
        })
      }

      // 生成简谱答案选项
      let solfaAnswerOptions = []
      if (record.mode === 'note' && qd.currentNote) {
        solfaAnswerOptions = this.generateSolfaOptions(qd.currentNote.octave)
      }

      this.setData({
        mode: record.mode,
        difficulty: record.difficulty,
        clef: record.clef,
        noteDisplayType: qd.noteDisplayType || record.noteDisplayType || 'noteName',
        answered: false,
        isCorrect: false,
        showScaleAnswer: false,
        showAnswer: false,
        isPeeked: false,
        // 恢复具体题目数据
        currentNote: qd.currentNote || null,
        currentKeySignature: qd.currentKeySignature || null,
        currentScale: qd.currentScale || null,
        notePosition: qd.currentNote ? qd.currentNote.position : 0,
        solfaAnswerOptions,
        fillBlanks: qd.fillBlanks || [],
        fillBlankMap: qd.fillBlankMap || {},
        scaleNotes: qd.scaleNotes || [],
        displayNotes: qd.displayNotes || [],
        fillOptions: qd.fillOptions || [],
        fillAnswers: fillAnswers,
        fillStatus: fillStatus,
        currentFillIndex: qd.fillBlanks && qd.fillBlanks.length > 0 ? qd.fillBlanks[0] : -1,
        fillCorrectCount: 0,
        fillValidationMsg: '',
        lowerLedgerLines: qd.lowerLedgerLines || [],
        upperLedgerLines: qd.upperLedgerLines || [],
        keysigLowerLedgerLines: qd.keysigLowerLedgerLines || [],
        keysigUpperLedgerLines: qd.keysigUpperLedgerLines || [],
        keySignatureOptions: qd.keySignatureOptions || []
      })

      // 如果是音符模式，播放音符
      if (record.mode === 'note' && qd.currentNote) {
        setTimeout(() => {
          this.playNoteSound(qd.currentNote.name, qd.currentNote.octave)
        }, 300)
      }

      wx.showToast({ title: '已加载题目', icon: 'success' })
    }
  },

  // 删除历史记录
  deleteHistory(e) {
    const id = e.currentTarget.dataset.id
    const mode = this.data.mode
    let historyRecords = this.data.historyRecords.filter(h => h.id !== id)
    wx.setStorageSync(`staffReadingHistory_${mode}`, historyRecords)
    this.setData({ historyRecords })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // ===== 滑动切换模式 =====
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
      const modes = ['note', 'keysig', 'scale']
      const currentIndex = modes.indexOf(this.data.mode)

      let newIndex
      if (deltaX < 0) {
        // 向左滑动，切换到下一个模式
        newIndex = (currentIndex + 1) % modes.length
      } else {
        // 向右滑动，切换到上一个模式
        newIndex = (currentIndex - 1 + modes.length) % modes.length
      }

      const newMode = modes[newIndex]
      this.switchMode({ currentTarget: { dataset: { mode: newMode } } })
    }

    this.touchStartX = null
    this.touchStartY = null
  }
})
