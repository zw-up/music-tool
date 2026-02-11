// pages/fretboard/fretboard.js

// 标准吉他调弦 (6弦到1弦): E2, A2, D3, G3, B3, E4
const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']
const NOTE_NAMES_SIMPLE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// 简谱数字对照 (1=C)
const NOTE_TO_JIANPU = {
  'C': '1', 'C♯': '#1',
  'D': '2', 'D♯': '#2',
  'E': '3',
  'F': '4', 'F♯': '#4',
  'G': '5', 'G♯': '#5',
  'A': '6', 'A♯': '#6',
  'B': '7'
}

// 各弦空弦音的MIDI编号 (简谱标记音高)
// 1弦=高音mi(E5), 2弦=中音si(B4), 3弦=中音sol(G4), 4弦=中音re(D4), 5弦=低音la(A3), 6弦=低音mi(E3)
const OPEN_STRING_MIDI = [76, 71, 67, 62, 57, 52] // 1弦E5到6弦E3

// 音高频率计算
function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

// 根据弦和品位获取音符信息（参照guitar.jpg简谱指板图）
function getNoteInfo(stringNum, fret) {
  const midi = OPEN_STRING_MIDI[stringNum - 1] + fret
  const noteIndex = midi % 12
  const octave = Math.floor(midi / 12) - 1
  const noteName = NOTE_NAMES[noteIndex]
  const noteNameSimple = NOTE_NAMES_SIMPLE[noteIndex]
  const jianpuBase = NOTE_TO_JIANPU[noteName]
  const isSharp = jianpuBase.startsWith('#')
  const jianpuNum = isSharp ? jianpuBase.substring(1) : jianpuBase

  let octaveText = ''
  let jianpuDots = 0

  // 根据guitar.jpg图片的简谱标注规则：
  // - octave 2 (E2-B2): 倍低音，2个下点
  // - octave 3 (C3-B3): 低音，1个下点
  // - octave 4 (C4-B4): 中音，无点
  // - octave 5 (C5-B5): 高音，1个上点
  // - octave 6+: 倍高音，2个上点
  if (octave <= 2) {
    octaveText = '倍低音'
    jianpuDots = -2
  } else if (octave === 3) {
    octaveText = '低音'
    jianpuDots = -1
  } else if (octave === 4) {
    octaveText = '中音'
    jianpuDots = 0
  } else if (octave === 5) {
    octaveText = '高音'
    jianpuDots = 1
  } else {
    octaveText = '倍高音'
    jianpuDots = 2
  }

  // 生成点数组用于渲染
  const dotsCount = Math.abs(jianpuDots)
  const dotsArray = []
  for (let i = 0; i < dotsCount; i++) {
    dotsArray.push(i)
  }

  return {
    midi,
    noteName,
    noteNameSimple,
    baseNoteName: noteName.replace('♯', '').replace('#', ''), // 不含升降号的音名
    hasSharp: isSharp,  // 是否有升号
    jianpuNum,
    jianpuSharp: isSharp,
    jianpuDots,
    jianpuDotsArray: dotsArray,
    jianpuDisplay: jianpuNum,
    octave,
    octaveText,
    frequency: midiToFrequency(midi),
    stringNum,
    fret
  }
}

// 生成吉他指板数据
// 从1弦到6弦排列（1弦在顶部，6弦在底部）
function generateFretboard(fretCount = 13) {
  const strings = []
  for (let s = 1; s <= 6; s++) {
    const notes = []
    for (let f = 0; f <= fretCount; f++) {
      notes.push(getNoteInfo(s, f))
    }
    strings.push({ stringNum: s, notes })
  }
  return strings
}

// 生成答案选项
function generateOptions(correctNote, count = 6, noteMode = 'letter') {
  const options = [correctNote]
  const allNotes = noteMode === 'jianpu'
    ? ['1', '#1', '2', '#2', '3', '4', '#4', '5', '#5', '6', '#6', '7']
    : [...NOTE_NAMES]

  while (options.length < count) {
    const randomNote = allNotes[Math.floor(Math.random() * allNotes.length)]
    if (!options.includes(randomNote)) {
      options.push(randomNote)
    }
  }
  return options.sort(() => Math.random() - 0.5)
}

Page({
  data: {
    mode: 'test',
    noteMode: 'letter',
    noteModes: [
      { value: 'letter', label: '音名' },
      { value: 'jianpu', label: '简谱' }
    ],
    strings: [],
    fretNumbers: [],
    selectedNote: null,
    testNote: null,
    answered: false,
    isCorrect: false,
    correctAnswer: '',
    showNotes: false,
    displayMode: 'none',      // 显示模式：'none' 隐藏, 'letter' 音名, 'jianpu' 简谱
    stats: { total: 0, correct: 0 },
    accuracy: 0,
    revealedNotes: [],
    showCorrectAnswer: false,
    // 多位置相关
    allCorrectPositions: [],  // 所有正确位置
    foundPositions: [],       // 已找到的位置
    totalPositions: 0,        // 总位置数
    wrongPosition: null,      // 错误点击的位置
    // 用于模板渲染的 map
    revealedMap: {},          // 显示音符的位置 map
    noteClassMap: {},         // CSS 类 map
    // 时间记录
    answerTime: 0,            // 本次答题用时（秒）
    // 面板折叠
    panelCollapsed: false,    // 左侧面板是否折叠
    showModePanel: true,      // 训练模式面板是否展开
    showStatsPanel: true,     // 数据统计面板是否展开
    // 收藏和历史记录
    favorites: [],            // 收藏列表
    historyRecords: [],       // 历史记录
    showFavoritePanel: false, // 是否显示收藏面板
    showHistoryPanel: false,  // 是否显示历史面板
    // 点击显示音符信息
    showNoteTooltip: false,   // 是否显示音符提示
    tappedNoteInfo: null,     // 点击的音符信息
    tooltipLeft: 50,          // 提示框水平位置
    tooltipTop: 50,           // 提示框垂直位置
    tappedDotLeft: 50,        // 点击红点水平位置
    tappedDotTop: 50,         // 点击红点垂直位置
    statsCollapsed: true      // 数据统计是否折叠，默认折叠
  },

  onLoad(options) {
    const strings = generateFretboard(13)
    const fretNumbers = []
    for (let i = 0; i <= 13; i++) {
      fretNumbers.push(i)
    }

    const stats = wx.getStorageSync('fretboardStats') || { total: 0, correct: 0 }
    const favorites = wx.getStorageSync('fretboardFavorites') || []
    const historyRecords = wx.getStorageSync('fretboardHistory') || []
    let showNotes = options.showNotes === 'true'

    this.setData({
      strings,
      fretNumbers,
      stats,
      favorites,
      historyRecords,
      showNotes,
      accuracy: stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0
    })

    // 初始化音频
    this.initAudio()
  },

  onUnload() {
    const app = getApp()
    if (app && app.globalData) {
      app.globalData.fretboardStats = this.data.stats
    }
  },

  // 初始化音频上下文
  initAudio() {
    try {
      if (!this.audioContext) {
        this.audioContext = wx.createWebAudioContext()
        console.log('音频上下文初始化成功')
      }
    } catch (e) {
      console.error('音频初始化失败', e)
      // 尝试备用方案
      try {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      } catch (e2) {
        console.error('备用音频初始化也失败', e2)
      }
    }
  },

  // 更新显示状态的 map（用于模板渲染）
  updateDisplayMaps() {
    const { foundPositions, wrongPosition, allCorrectPositions, showCorrectAnswer } = this.data
    const revealedMap = {}
    const noteClassMap = {}

    // 已找到的位置 - 显示音符，绿色样式
    foundPositions.forEach(p => {
      const key = `${p.stringNum}-${p.fret}`
      revealedMap[key] = true
      noteClassMap[key] = 'correct'
    })

    // 错误位置 - 红色样式
    if (wrongPosition) {
      const key = `${wrongPosition.stringNum}-${wrongPosition.fret}`
      noteClassMap[key] = 'wrong'
    }

    // 显示答案时 - 标记所有正确位置
    if (showCorrectAnswer) {
      allCorrectPositions.forEach(p => {
        const key = `${p.stringNum}-${p.fret}`
        revealedMap[key] = true
        // 未找到的用 target 样式（橙色闪烁）
        if (!noteClassMap[key]) {
          noteClassMap[key] = 'target'
        }
      })
    }

    this.setData({ revealedMap, noteClassMap })
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({
      mode,
      selectedNote: null,
      testNote: null,
      answered: false,
      revealedNotes: []
    })
  },

  // 切换音名模式
  switchNoteMode(e) {
    const noteMode = e.currentTarget.dataset.notemode
    const updates = { noteMode }

    // 如果当前正在显示音符，同步更新显示模式
    if (this.data.displayMode !== 'none') {
      updates.displayMode = noteMode
    }

    // 如果正在答题中，只切换显示模式，不重置题目
    if (this.data.testNote && !this.data.answered) {
      this.setData(updates)
    } else {
      this.setData({
        ...updates,
        selectedNote: null,
        testNote: null,
        answered: false,
        revealedNotes: [],
        answerOptions: [],
        allCorrectPositions: [],
        foundPositions: [],
        totalPositions: 0,
        wrongPosition: null,
        revealedMap: {},
        noteClassMap: {}
      })
    }
  },

  // 点击品位 - 发音并检查答案
  onFretTap(e) {
    // 如果有弹窗打开，先关闭弹窗
    if (this.data.showFavoritePanel || this.data.showHistoryPanel) {
      this.setData({
        showFavoritePanel: false,
        showHistoryPanel: false
      })
      return
    }

    console.log('品位点击事件触发', e.currentTarget.dataset)
    const { string, fret } = e.currentTarget.dataset
    const stringNum = parseInt(string)
    const fretNum = parseInt(fret)
    console.log('弦:', stringNum, '品:', fretNum)

    // 重新计算音符信息（确保数据准确）
    const noteInfo = getNoteInfo(stringNum, fretNum)
    console.log('音符信息:', noteInfo)

    // 播放声音
    this.playGuitarNote(noteInfo.frequency)

    // 如果没有开始训练，显示音符信息
    if (!this.data.testNote) {
      this.showTappedNoteInfo(noteInfo)
      return
    }

    // 检查答案（如果有测试题且未完成）
    if (this.data.testNote && !this.data.answered) {
      const { allCorrectPositions, foundPositions } = this.data

      // 检查是否已经找过这个位置
      const alreadyFound = foundPositions.some(p => p.stringNum === stringNum && p.fret === fretNum)
      if (alreadyFound) {
        wx.showToast({ title: '已找到此位置', icon: 'none', duration: 1000 })
        return
      }

      // 检查是否是正确位置之一
      const isCorrectPosition = allCorrectPositions.some(p => p.stringNum === stringNum && p.fret === fretNum)

      if (isCorrectPosition) {
        // 找到一个正确位置
        const newFoundPositions = [...foundPositions, { stringNum, fret: fretNum }]

        // 检查是否全部找到
        if (newFoundPositions.length === allCorrectPositions.length) {
          // 全部找到，完成！
          this.handleAllFound(newFoundPositions)
        } else {
          // 还有更多位置要找
          this.setData({
            foundPositions: newFoundPositions,
            wrongPosition: null
          }, () => {
            this.updateDisplayMaps()
          })
          wx.vibrateShort({ type: 'light' })
          const remaining = allCorrectPositions.length - newFoundPositions.length
          wx.showToast({ title: `还有${remaining}个位置`, icon: 'none', duration: 1000 })
        }
      } else {
        // 点错了
        this.handleWrongPosition(stringNum, fretNum)
      }
    }
  },

  // 播放吉他音符 - 模拟原声吉他音色
  // 使用正弦波泛音叠加，兼容微信小程序
  playGuitarNote(frequency) {
    console.log('开始播放音符，频率:', frequency)

    if (!this.audioContext) {
      this.initAudio()
    }

    if (!this.audioContext) {
      console.error('无法获取音频上下文')
      wx.vibrateShort({ type: 'medium' })
      return
    }

    try {
      const ctx = this.audioContext
      const now = ctx.currentTime

      // 主输出增益
      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.4, now)
      masterGain.connect(ctx.destination)

      // 低通滤波 - 模拟吉他温暖音色
      const lowPass = ctx.createBiquadFilter()
      lowPass.type = 'lowpass'
      lowPass.frequency.setValueAtTime(4000, now)
      lowPass.frequency.exponentialRampToValueAtTime(1500, now + 0.8)
      lowPass.Q.setValueAtTime(1, now)
      lowPass.connect(masterGain)

      // 基频振荡器 - 正弦波
      const osc1 = ctx.createOscillator()
      osc1.type = 'sine'
      osc1.frequency.setValueAtTime(frequency, now)
      const gain1 = ctx.createGain()
      gain1.gain.setValueAtTime(0, now)
      gain1.gain.linearRampToValueAtTime(0.5, now + 0.005)
      gain1.gain.exponentialRampToValueAtTime(0.3, now + 0.1)
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 1.8)
      osc1.connect(gain1)
      gain1.connect(lowPass)
      osc1.start(now)
      osc1.stop(now + 2)

      // 二次泛音 (八度)
      const osc2 = ctx.createOscillator()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(frequency * 2, now)
      const gain2 = ctx.createGain()
      gain2.gain.setValueAtTime(0, now)
      gain2.gain.linearRampToValueAtTime(0.25, now + 0.005)
      gain2.gain.exponentialRampToValueAtTime(0.12, now + 0.08)
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 1.2)
      osc2.connect(gain2)
      gain2.connect(lowPass)
      osc2.start(now)
      osc2.stop(now + 1.5)

      // 三次泛音 (五度+八度)
      const osc3 = ctx.createOscillator()
      osc3.type = 'sine'
      osc3.frequency.setValueAtTime(frequency * 3, now)
      const gain3 = ctx.createGain()
      gain3.gain.setValueAtTime(0, now)
      gain3.gain.linearRampToValueAtTime(0.15, now + 0.005)
      gain3.gain.exponentialRampToValueAtTime(0.06, now + 0.06)
      gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.8)
      osc3.connect(gain3)
      gain3.connect(lowPass)
      osc3.start(now)
      osc3.stop(now + 1)

      // 四次泛音 (两个八度)
      const osc4 = ctx.createOscillator()
      osc4.type = 'sine'
      osc4.frequency.setValueAtTime(frequency * 4, now)
      const gain4 = ctx.createGain()
      gain4.gain.setValueAtTime(0, now)
      gain4.gain.linearRampToValueAtTime(0.1, now + 0.003)
      gain4.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
      osc4.connect(gain4)
      gain4.connect(lowPass)
      osc4.start(now)
      osc4.stop(now + 0.6)

      // 五次泛音 - 增加明亮感
      const osc5 = ctx.createOscillator()
      osc5.type = 'sine'
      osc5.frequency.setValueAtTime(frequency * 5, now)
      const gain5 = ctx.createGain()
      gain5.gain.setValueAtTime(0, now)
      gain5.gain.linearRampToValueAtTime(0.06, now + 0.003)
      gain5.gain.exponentialRampToValueAtTime(0.01, now + 0.3)
      osc5.connect(gain5)
      gain5.connect(lowPass)
      osc5.start(now)
      osc5.stop(now + 0.4)

      // 拨弦瞬态 - 用高频三角波模拟
      const attack = ctx.createOscillator()
      attack.type = 'triangle'
      attack.frequency.setValueAtTime(frequency * 6, now)
      const attackGain = ctx.createGain()
      attackGain.gain.setValueAtTime(0.12, now)
      attackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02)
      attack.connect(attackGain)
      attackGain.connect(ctx.destination)
      attack.start(now)
      attack.stop(now + 0.025)

      console.log('音符播放成功')
    } catch (e) {
      console.error('播放失败:', e)
      wx.vibrateShort({ type: 'light' })
    }
  },

  // 检查答案
  checkAnswer(e) {
    const answer = e.currentTarget.dataset.answer
    const note = this.data.selectedNote
    if (!note) return

    const correct = this.data.noteMode === 'jianpu'
      ? (note.jianpuSharp ? '#' + note.jianpuNum : note.jianpuNum)
      : note.noteName
    const isCorrect = answer === correct

    if (isCorrect) {
      this.handleCorrect(note)
    } else {
      this.handleWrong(note, correct)
    }
  },

  // 正确答案处理
  handleCorrect(note) {
    const stats = { ...this.data.stats }
    stats.total++
    stats.correct++

    this.setData({
      answered: true,
      isCorrect: true,
      correctAnswer: this.data.noteMode === 'jianpu'
        ? (note.jianpuSharp ? '#' + note.jianpuNum : note.jianpuNum)
        : note.noteName,
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100),
      revealedNotes: [{ stringNum: note.stringNum, fret: note.fret }]
    })

    wx.setStorageSync('fretboardStats', stats)
    wx.vibrateShort({ type: 'light' })
  },

  // 错误答案处理
  handleWrong(note, correctAnswer) {
    const stats = { ...this.data.stats }
    stats.total++

    const revealedNotes = [{ stringNum: note.stringNum, fret: note.fret }]
    if (this.data.testNote) {
      revealedNotes.push({
        stringNum: this.data.testNote.stringNum,
        fret: this.data.testNote.fret
      })
    }

    const answer = correctAnswer || (this.data.noteMode === 'jianpu'
      ? (this.data.testNote.jianpuSharp ? '#' + this.data.testNote.jianpuNum : this.data.testNote.jianpuNum)
      : this.data.testNote.noteName)

    this.setData({
      answered: true,
      isCorrect: false,
      correctAnswer: answer,
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100),
      revealedNotes
    })

    wx.setStorageSync('fretboardStats', stats)
    wx.vibrateShort({ type: 'heavy' })
  },

  // 下一题
  nextQuestion() {
    // 如果这道题答错了，在点击下一题时记录用时
    if (this.questionStartTime && this.data.answered && !this.data.isCorrect) {
      const answerTimeMs = Date.now() - this.questionStartTime
      const answerTime = (answerTimeMs / 1000).toFixed(1)
      this.setData({ answerTime })
    }

    this.setData({
      selectedNote: null,
      testNote: null,
      answered: false,
      revealedNotes: [],
      showCorrectAnswer: false,
      allCorrectPositions: [],
      foundPositions: [],
      totalPositions: 0,
      wrongPosition: null,
      revealedMap: {},
      noteClassMap: {}
    })
    this.generateTestNote()
  },

  // 退出训练模式
  exitTraining() {
    this.setData({
      selectedNote: null,
      testNote: null,
      answered: false,
      isCorrect: false,
      revealedNotes: [],
      showCorrectAnswer: false,
      allCorrectPositions: [],
      foundPositions: [],
      totalPositions: 0,
      wrongPosition: null,
      revealedMap: {},
      noteClassMap: {},
      answerTime: 0
    })
    wx.showToast({ title: '已退出训练', icon: 'none', duration: 1000 })
  },

  // 重试当前题目
  retryQuestion() {
    // 保留已找到的位置，清除错误状态
    this.setData({
      answered: false,
      isCorrect: false,
      wrongPosition: null,
      showCorrectAnswer: false
    }, () => {
      this.updateDisplayMaps()
    })
    // 重新播放音符
    if (this.data.testNote) {
      setTimeout(() => {
        this.playGuitarNote(this.data.testNote.frequency)
      }, 300)
    }
  },

  // 显示正确答案 - 显示所有正确位置
  revealAnswer() {
    const { allCorrectPositions } = this.data
    if (allCorrectPositions.length > 0) {
      this.setData({
        showCorrectAnswer: true
      }, () => {
        this.updateDisplayMaps()
      })
    }
  },

  // 自由模式：重试
  retryFreeMode() {
    const note = this.data.selectedNote
    this.setData({
      answered: false,
      revealedNotes: [],
      showCorrectAnswer: false
    })
    // 重新播放音符并重新生成选项
    if (note) {
      const correctAnswer = this.data.noteMode === 'jianpu'
        ? (note.jianpuSharp ? '#' + note.jianpuNum : note.jianpuNum)
        : note.noteName
      const answerOptions = generateOptions(correctAnswer, 6, this.data.noteMode)
      this.setData({ answerOptions })
      setTimeout(() => {
        this.playGuitarNote(note.frequency)
      }, 300)
    }
  },

  // 自由模式：显示正确答案
  revealFreeAnswer() {
    const note = this.data.selectedNote
    if (note) {
      const correctAnswer = this.data.noteMode === 'jianpu'
        ? (note.jianpuSharp ? '#' + note.jianpuNum : note.jianpuNum)
        : note.noteName
      this.setData({
        showCorrectAnswer: true,
        correctAnswer,
        revealedNotes: [{ stringNum: note.stringNum, fret: note.fret }]
      })
    }
  },

  // 自由模式：清除/下一题
  clearFreeMode() {
    this.setData({
      selectedNote: null,
      answered: false,
      revealedNotes: [],
      showCorrectAnswer: false,
      answerOptions: []
    })
  },

  // 生成测试题
  generateTestNote() {
    const stringNum = Math.floor(Math.random() * 6) + 1
    const fret = Math.floor(Math.random() * 14)
    const note = getNoteInfo(stringNum, fret)

    // 找出指板上所有相同音符的位置（相同音名和八度）
    const allCorrectPositions = []
    for (let s = 1; s <= 6; s++) {
      for (let f = 0; f <= 13; f++) {
        const checkNote = getNoteInfo(s, f)
        // 匹配相同的MIDI音高（即相同的音名和八度）
        if (checkNote.midi === note.midi) {
          allCorrectPositions.push({ stringNum: s, fret: f })
        }
      }
    }

    console.log('目标音符:', note.noteName, note.octaveText, '位置数:', allCorrectPositions.length)
    console.log('所有位置:', allCorrectPositions)

    // 记录答题开始时间
    this.questionStartTime = Date.now()

    this.setData({
      testNote: note,
      answered: false,
      selectedNote: null,
      revealedNotes: [],
      showCorrectAnswer: false,
      allCorrectPositions,
      foundPositions: [],
      totalPositions: allCorrectPositions.length,
      wrongPosition: null,
      revealedMap: {},
      noteClassMap: {}
    })

    // 保存到历史记录
    this.saveToHistory(note)

    setTimeout(() => {
      this.playGuitarNote(note.frequency)
    }, 300)
  },

  // 全部找到
  handleAllFound(foundPositions) {
    // 计算答题用时
    const answerTimeMs = Date.now() - this.questionStartTime
    const answerTime = (answerTimeMs / 1000).toFixed(1)

    const stats = { ...this.data.stats }
    stats.total++
    stats.correct++

    this.setData({
      answered: true,
      isCorrect: true,
      foundPositions,
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100),
      wrongPosition: null,
      answerTime
    }, () => {
      this.updateDisplayMaps()
    })

    wx.setStorageSync('fretboardStats', stats)
    wx.vibrateShort({ type: 'light' })
  },

  // 点错位置
  handleWrongPosition(stringNum, fret) {
    const stats = { ...this.data.stats }
    stats.total++

    this.setData({
      answered: true,
      isCorrect: false,
      wrongPosition: { stringNum, fret },
      stats,
      accuracy: Math.round(stats.correct / stats.total * 100)
    }, () => {
      this.updateDisplayMaps()
    })

    wx.setStorageSync('fretboardStats', stats)
    wx.vibrateShort({ type: 'heavy' })
  },

  // 播放测试音
  playTestNoteSound() {
    if (this.data.testNote) {
      this.playGuitarNote(this.data.testNote.frequency)
    }
  },

  // 切换显示
  toggleShowNotes() {
    this.setData({ showNotes: !this.data.showNotes })
  },

  // 切换左侧面板折叠状态
  togglePanelCollapse() {
    this.setData({ panelCollapsed: !this.data.panelCollapsed })
  },

  // 切换训练模式面板
  toggleModePanel() {
    this.setData({ showModePanel: !this.data.showModePanel })
  },

  // 切换数据统计面板
  toggleStatsPanel() {
    this.setData({ showStatsPanel: !this.data.showStatsPanel })
  },

  // 切换数据统计折叠状态
  toggleStatsCollapse() {
    this.setData({ statsCollapsed: !this.data.statsCollapsed })
  },

  // 设置显示模式
  setDisplayMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({ displayMode: mode })
  },

  // 切换显示/隐藏
  toggleDisplay() {
    if (this.data.displayMode === 'none') {
      // 从隐藏切换到显示，使用当前noteMode
      this.setData({ displayMode: this.data.noteMode })
    } else {
      // 从显示切换到隐藏
      this.setData({ displayMode: 'none' })
    }
  },

  // 重置统计
  resetStats() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置统计数据吗?',
      success: (res) => {
        if (res.confirm) {
          const stats = { total: 0, correct: 0 }
          this.setData({ stats, accuracy: 0, answerTime: 0 })
          wx.setStorageSync('fretboardStats', stats)
        }
      }
    })
  },

  // 获取音符点样式
  getNoteClass(stringNum, fret) {
    const classes = []
    const { foundPositions, wrongPosition, allCorrectPositions, showCorrectAnswer, answered } = this.data

    // 已找到的正确位置 - 绿色
    const isFound = foundPositions.some(p => p.stringNum === stringNum && p.fret === fret)
    if (isFound) {
      classes.push('correct')
    }

    // 错误点击的位置 - 红色
    if (wrongPosition && wrongPosition.stringNum === stringNum && wrongPosition.fret === fret) {
      classes.push('wrong')
    }

    // 显示答案时，标记所有正确位置（未找到的）
    if (showCorrectAnswer) {
      const isCorrectPosition = allCorrectPositions.some(p => p.stringNum === stringNum && p.fret === fret)
      if (isCorrectPosition && !isFound) {
        classes.push('target')
      }
    }

    return classes.join(' ')
  },

  // 是否显示音符
  isRevealed(stringNum, fret) {
    return this.data.revealedNotes.some(n => n.stringNum === stringNum && n.fret === fret)
  },

  // 返回首页
  goBack() {
    wx.reLaunch({ url: '/pages/index/index' })
  },

  // 显示点击的音符信息
  showTappedNoteInfo(noteInfo) {
    // 如果已经显示，且是同一个音，则隐藏
    if (this.data.showNoteTooltip && this.data.tappedNoteInfo &&
        this.data.tappedNoteInfo.midi === noteInfo.midi &&
        this.data.tappedNoteInfo.stringNum === noteInfo.stringNum) {
      this.setData({ showNoteTooltip: false, tappedNoteInfo: null })
      return
    }

    // 计算位置（相对于指板）
    // 水平位置：弦号区域约占5%，剩余95%是品位区域
    const fretAreaStart = 5 // 弦号标签占的百分比
    const fretPercent = fretAreaStart + (noteInfo.fret + 0.5) / 14 * (100 - fretAreaStart)

    // 垂直位置：品位标记约占10%，弦区域约占80%，底部标记约占10%
    const stringsAreaStart = 12 // 顶部品位标记占的百分比
    const stringsAreaHeight = 78 // 弦区域占的百分比
    const stringPercent = stringsAreaStart + (noteInfo.stringNum - 0.5) / 6 * stringsAreaHeight

    // 红点位置
    const tappedDotLeft = fretPercent
    const tappedDotTop = stringPercent

    // 提示框位置（在红点上方，稍微偏移）
    let tooltipLeft = fretPercent
    let tooltipTop = stringPercent - 10

    // 边界处理
    if (tooltipLeft < 8) tooltipLeft = 8
    if (tooltipLeft > 92) tooltipLeft = 92
    if (tooltipTop < stringsAreaStart) tooltipTop = stringPercent + 10
    if (tooltipTop > 90) tooltipTop = 85

    this.setData({
      showNoteTooltip: true,
      tappedNoteInfo: noteInfo,
      tooltipLeft,
      tooltipTop,
      tappedDotLeft,
      tappedDotTop
    })

    // 3秒后自动隐藏
    if (this.tooltipTimer) {
      clearTimeout(this.tooltipTimer)
    }
    this.tooltipTimer = setTimeout(() => {
      this.setData({ showNoteTooltip: false, tappedNoteInfo: null })
    }, 3000)
  },

  // 隐藏音符提示
  hideNoteTooltip() {
    if (this.tooltipTimer) {
      clearTimeout(this.tooltipTimer)
    }
    this.setData({ showNoteTooltip: false, tappedNoteInfo: null })
  },

  // ===== 收藏功能 =====
  // 切换收藏面板显示
  toggleFavoritePanel() {
    this.setData({
      showFavoritePanel: !this.data.showFavoritePanel,
      showHistoryPanel: false
    })
  },

  // 切换历史面板显示
  toggleHistoryPanel() {
    this.setData({
      showHistoryPanel: !this.data.showHistoryPanel,
      showFavoritePanel: false
    })
  },

  // 关闭所有面板
  closeAllPanels() {
    this.setData({
      showFavoritePanel: false,
      showHistoryPanel: false
    })
  },

  // 保存当前题目到收藏
  saveToFavorite() {
    const { noteMode, testNote } = this.data
    if (!testNote) {
      wx.showToast({ title: '请先开始练习', icon: 'none' })
      return
    }

    const modeNames = { letter: '音名', jianpu: '简谱' }
    const summary = modeNames[noteMode]

    const record = {
      id: Date.now(),
      noteMode,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      questionData: {
        testNote,
        noteMode
      }
    }

    let favorites = wx.getStorageSync('fretboardFavorites') || []

    // 检查是否已存在相同的题目（相同midi和模式）
    const existIndex = favorites.findIndex(f =>
      f.questionData &&
      f.questionData.testNote &&
      f.questionData.testNote.midi === testNote.midi &&
      f.noteMode === noteMode
    )
    if (existIndex >= 0) {
      wx.showToast({ title: '已在收藏中', icon: 'none' })
      return
    }

    favorites.unshift(record)
    wx.setStorageSync('fretboardFavorites', favorites)
    this.setData({ favorites })
    wx.showToast({ title: '已收藏', icon: 'success' })
  },

  // 加载收藏的题目
  loadFavorite(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.favorites.find(f => f.id === id)
    if (record && record.questionData) {
      const qd = record.questionData

      // 找出指板上所有相同音符的位置
      const allCorrectPositions = []
      for (let s = 1; s <= 6; s++) {
        for (let f = 0; f <= 13; f++) {
          const checkNote = getNoteInfo(s, f)
          if (checkNote.midi === qd.testNote.midi) {
            allCorrectPositions.push({ stringNum: s, fret: f })
          }
        }
      }

      this.questionStartTime = Date.now()

      this.setData({
        noteMode: qd.noteMode,
        testNote: qd.testNote,
        answered: false,
        selectedNote: null,
        revealedNotes: [],
        showCorrectAnswer: false,
        allCorrectPositions,
        foundPositions: [],
        totalPositions: allCorrectPositions.length,
        wrongPosition: null,
        revealedMap: {},
        noteClassMap: {},
        showFavoritePanel: false
      })

      setTimeout(() => {
        this.playGuitarNote(qd.testNote.frequency)
      }, 300)

      wx.showToast({ title: '已加载', icon: 'success' })
    }
  },

  // 删除收藏
  deleteFavorite(e) {
    const id = e.currentTarget.dataset.id
    let favorites = this.data.favorites.filter(f => f.id !== id)
    wx.setStorageSync('fretboardFavorites', favorites)
    this.setData({ favorites })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // ===== 历史记录功能 =====
  // 保存到历史记录（生成题目时调用）
  saveToHistory(note) {
    if (!note) return

    const { noteMode } = this.data
    const modeNames = { letter: '音名', jianpu: '简谱' }
    const summary = modeNames[noteMode]

    const record = {
      id: Date.now(),
      noteMode,
      summary,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      questionData: {
        testNote: note,
        noteMode
      }
    }

    let historyRecords = wx.getStorageSync('fretboardHistory') || []
    historyRecords.unshift(record)
    historyRecords = historyRecords.slice(0, 10) // 保留10条

    wx.setStorageSync('fretboardHistory', historyRecords)
    this.setData({ historyRecords })
  },

  // 加载历史记录
  loadHistory(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.historyRecords.find(h => h.id === id)
    if (record && record.questionData) {
      const qd = record.questionData

      // 找出指板上所有相同音符的位置
      const allCorrectPositions = []
      for (let s = 1; s <= 6; s++) {
        for (let f = 0; f <= 13; f++) {
          const checkNote = getNoteInfo(s, f)
          if (checkNote.midi === qd.testNote.midi) {
            allCorrectPositions.push({ stringNum: s, fret: f })
          }
        }
      }

      this.questionStartTime = Date.now()

      this.setData({
        noteMode: qd.noteMode,
        testNote: qd.testNote,
        answered: false,
        selectedNote: null,
        revealedNotes: [],
        showCorrectAnswer: false,
        allCorrectPositions,
        foundPositions: [],
        totalPositions: allCorrectPositions.length,
        wrongPosition: null,
        revealedMap: {},
        noteClassMap: {},
        showHistoryPanel: false
      })

      setTimeout(() => {
        this.playGuitarNote(qd.testNote.frequency)
      }, 300)

      wx.showToast({ title: '已加载', icon: 'success' })
    }
  },

  // 删除历史记录
  deleteHistory(e) {
    const id = e.currentTarget.dataset.id
    let historyRecords = this.data.historyRecords.filter(h => h.id !== id)
    wx.setStorageSync('fretboardHistory', historyRecords)
    this.setData({ historyRecords })
    wx.showToast({ title: '已删除', icon: 'success' })
  }
})
