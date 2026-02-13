// pages/chord/chord.js

// 根音列表
const ROOT_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const ROOT_NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

// 调式列表（只显示常用调）
const KEY_LIST = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 调式和弦级数（大调自然音阶）
// I-大, ii-小, iii-小, IV-大, V-大, vi-小, vii°-减
const SCALE_DEGREES = [
  { degree: 'I', type: '', typeName: '大三和弦', interval: 0 },
  { degree: 'ii', type: 'm', typeName: '小三和弦', interval: 2 },
  { degree: 'iii', type: 'm', typeName: '小三和弦', interval: 4 },
  { degree: 'IV', type: '', typeName: '大三和弦', interval: 5 },
  { degree: 'V', type: '', typeName: '大三和弦', interval: 7 },
  { degree: 'vi', type: 'm', typeName: '小三和弦', interval: 9 },
  { degree: 'vii°', type: 'dim', typeName: '减三和弦', interval: 11 }
]

// 根据调式生成7个基本和弦
function generateKeyChords(keyRoot) {
  const rootIndex = ROOT_NOTES.indexOf(keyRoot)
  if (rootIndex === -1) return []

  return SCALE_DEGREES.map(deg => {
    const noteIndex = (rootIndex + deg.interval) % 12
    const noteName = ROOT_NOTES[noteIndex]
    return {
      degree: deg.degree,
      chordName: noteName + deg.type,
      root: noteName,
      type: deg.type,
      typeName: deg.typeName
    }
  })
}

// 和弦类型定义
const CHORD_TYPES = [
  // 三和弦
  { name: '', fullName: '大三和弦', intervals: [0, 4, 7], category: 'triad' },
  { name: 'm', fullName: '小三和弦', intervals: [0, 3, 7], category: 'triad' },
  { name: 'dim', fullName: '减三和弦', intervals: [0, 3, 6], category: 'triad' },
  { name: 'aug', fullName: '增三和弦', intervals: [0, 4, 8], category: 'triad' },
  { name: 'sus2', fullName: '挂二和弦', intervals: [0, 2, 7], category: 'sus' },
  { name: 'sus4', fullName: '挂四和弦', intervals: [0, 5, 7], category: 'sus' },
  // 七和弦
  { name: '7', fullName: '属七和弦', intervals: [0, 4, 7, 10], category: 'seventh' },
  { name: 'maj7', fullName: '大七和弦', intervals: [0, 4, 7, 11], category: 'seventh' },
  { name: 'm7', fullName: '小七和弦', intervals: [0, 3, 7, 10], category: 'seventh' },
  { name: 'mMaj7', fullName: '小大七和弦', intervals: [0, 3, 7, 11], category: 'seventh' },
  { name: 'dim7', fullName: '减七和弦', intervals: [0, 3, 6, 9], category: 'seventh' },
  { name: 'm7b5', fullName: '半减七和弦', intervals: [0, 3, 6, 10], category: 'seventh' },
  { name: 'aug7', fullName: '增七和弦', intervals: [0, 4, 8, 10], category: 'seventh' },
  // 加音和弦
  { name: 'add9', fullName: '加九和弦', intervals: [0, 4, 7, 14], category: 'add' },
  { name: 'madd9', fullName: '小加九和弦', intervals: [0, 3, 7, 14], category: 'add' },
  { name: '6', fullName: '大六和弦', intervals: [0, 4, 7, 9], category: 'add' },
  { name: 'm6', fullName: '小六和弦', intervals: [0, 3, 7, 9], category: 'add' },
  // 九和弦
  { name: '9', fullName: '属九和弦', intervals: [0, 4, 7, 10, 14], category: 'extended' },
  { name: 'maj9', fullName: '大九和弦', intervals: [0, 4, 7, 11, 14], category: 'extended' },
  { name: 'm9', fullName: '小九和弦', intervals: [0, 3, 7, 10, 14], category: 'extended' },
  // 强力和弦
  { name: '5', fullName: '强力和弦', intervals: [0, 7], category: 'power' }
]

// 和弦分类
const CHORD_CATEGORIES = [
  { key: 'all', name: '全部' },
  { key: 'triad', name: '三和弦' },
  { key: 'seventh', name: '七和弦' },
  { key: 'sus', name: '挂留和弦' },
  { key: 'add', name: '加音/六和弦' },
  { key: 'extended', name: '九和弦' },
  { key: 'power', name: '强力和弦' }
]

// 吉他标准调弦 (从6弦到1弦)
const GUITAR_TUNING = [
  { string: 6, note: 'E', midi: 40 },
  { string: 5, note: 'A', midi: 45 },
  { string: 4, note: 'D', midi: 50 },
  { string: 3, note: 'G', midi: 55 },
  { string: 2, note: 'B', midi: 59 },
  { string: 1, note: 'E', midi: 64 }
]

// 常用吉他和弦指法数据 (frets: [6弦, 5弦, 4弦, 3弦, 2弦, 1弦], -1表示不弹, 0表示空弦)
const GUITAR_CHORD_SHAPES = {
  // C 和弦组
  'C': { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], barres: [] },
  'Cm': { frets: [-1, 3, 5, 5, 4, 3], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 3, from: 1, to: 5 }] },
  'C7': { frets: [-1, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0], barres: [] },
  'Cmaj7': { frets: [-1, 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0], barres: [] },
  'Cm7': { frets: [-1, 3, 5, 3, 4, 3], fingers: [0, 1, 3, 1, 2, 1], barres: [{ fret: 3, from: 1, to: 5 }] },
  'Cadd9': { frets: [-1, 3, 2, 0, 3, 0], fingers: [0, 2, 1, 0, 3, 0], barres: [] },
  'Csus4': { frets: [-1, 3, 3, 0, 1, 1], fingers: [0, 3, 4, 0, 1, 1], barres: [] },
  'Cdim': { frets: [-1, 3, 4, 2, 4, 2], fingers: [0, 2, 3, 1, 4, 1], barres: [] },

  // D 和弦组
  'D': { frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], barres: [] },
  'Dm': { frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], barres: [] },
  'D7': { frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3], barres: [] },
  'Dmaj7': { frets: [-1, -1, 0, 2, 2, 2], fingers: [0, 0, 0, 1, 1, 1], barres: [{ fret: 2, from: 1, to: 3 }] },
  'Dm7': { frets: [-1, -1, 0, 2, 1, 1], fingers: [0, 0, 0, 2, 1, 1], barres: [{ fret: 1, from: 1, to: 2 }] },
  'Dadd9': { frets: [-1, -1, 0, 2, 3, 0], fingers: [0, 0, 0, 1, 2, 0], barres: [] },
  'Dsus4': { frets: [-1, -1, 0, 2, 3, 3], fingers: [0, 0, 0, 1, 2, 3], barres: [] },
  'Dsus2': { frets: [-1, -1, 0, 2, 3, 0], fingers: [0, 0, 0, 1, 2, 0], barres: [] },

  // E 和弦组
  'E': { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], barres: [] },
  'Em': { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], barres: [] },
  'E7': { frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], barres: [] },
  'Emaj7': { frets: [0, 2, 1, 1, 0, 0], fingers: [0, 3, 1, 2, 0, 0], barres: [] },
  'Em7': { frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0], barres: [] },
  'Eadd9': { frets: [0, 2, 2, 1, 0, 2], fingers: [0, 2, 3, 1, 0, 4], barres: [] },
  'Esus4': { frets: [0, 2, 2, 2, 0, 0], fingers: [0, 1, 2, 3, 0, 0], barres: [] },

  // F 和弦组
  'F': { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barres: [{ fret: 1, from: 1, to: 6 }] },
  'Fm': { frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1], barres: [{ fret: 1, from: 1, to: 6 }] },
  'F7': { frets: [1, 3, 1, 2, 1, 1], fingers: [1, 3, 1, 2, 1, 1], barres: [{ fret: 1, from: 1, to: 6 }] },
  'Fmaj7': { frets: [-1, -1, 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0], barres: [] },
  'Fm7': { frets: [1, 3, 1, 1, 1, 1], fingers: [1, 3, 1, 1, 1, 1], barres: [{ fret: 1, from: 1, to: 6 }] },
  'Fadd9': { frets: [-1, -1, 3, 2, 1, 3], fingers: [0, 0, 3, 2, 1, 4], barres: [] },

  // G 和弦组
  'G': { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], barres: [] },
  'Gm': { frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], barres: [{ fret: 3, from: 1, to: 6 }] },
  'G7': { frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1], barres: [] },
  'Gmaj7': { frets: [3, 2, 0, 0, 0, 2], fingers: [3, 1, 0, 0, 0, 2], barres: [] },
  'Gm7': { frets: [3, 5, 3, 3, 3, 3], fingers: [1, 3, 1, 1, 1, 1], barres: [{ fret: 3, from: 1, to: 6 }] },
  'Gadd9': { frets: [3, 2, 0, 2, 0, 3], fingers: [2, 1, 0, 3, 0, 4], barres: [] },
  'Gsus4': { frets: [3, 3, 0, 0, 1, 3], fingers: [2, 3, 0, 0, 1, 4], barres: [] },

  // A 和弦组
  'A': { frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], barres: [] },
  'Am': { frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], barres: [] },
  'A7': { frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 1, 0, 2, 0], barres: [] },
  'Amaj7': { frets: [-1, 0, 2, 1, 2, 0], fingers: [0, 0, 2, 1, 3, 0], barres: [] },
  'Am7': { frets: [-1, 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0], barres: [] },
  'Aadd9': { frets: [-1, 0, 2, 2, 2, 2], fingers: [0, 0, 1, 1, 1, 1], barres: [{ fret: 2, from: 1, to: 4 }] },
  'Asus4': { frets: [-1, 0, 2, 2, 3, 0], fingers: [0, 0, 1, 2, 3, 0], barres: [] },
  'Asus2': { frets: [-1, 0, 2, 2, 0, 0], fingers: [0, 0, 1, 2, 0, 0], barres: [] },
  'Adim': { frets: [-1, 0, 1, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4], barres: [] },

  // B 和弦组
  'B': { frets: [-1, 2, 4, 4, 4, 2], fingers: [0, 1, 2, 3, 4, 1], barres: [{ fret: 2, from: 1, to: 5 }] },
  'Bm': { frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 2, from: 1, to: 5 }] },
  'B7': { frets: [-1, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4], barres: [] },
  'Bmaj7': { frets: [-1, 2, 4, 3, 4, 2], fingers: [0, 1, 3, 2, 4, 1], barres: [{ fret: 2, from: 1, to: 5 }] },
  'Bm7': { frets: [-1, 2, 4, 2, 3, 2], fingers: [0, 1, 3, 1, 2, 1], barres: [{ fret: 2, from: 1, to: 5 }] },

  // 强力和弦
  'C5': { frets: [-1, 3, 5, 5, -1, -1], fingers: [0, 1, 3, 4, 0, 0], barres: [] },
  'D5': { frets: [-1, -1, 0, 2, 3, -1], fingers: [0, 0, 0, 1, 2, 0], barres: [] },
  'E5': { frets: [0, 2, 2, -1, -1, -1], fingers: [0, 1, 2, 0, 0, 0], barres: [] },
  'F5': { frets: [1, 3, 3, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0], barres: [] },
  'G5': { frets: [3, 5, 5, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0], barres: [] },
  'A5': { frets: [-1, 0, 2, 2, -1, -1], fingers: [0, 0, 1, 2, 0, 0], barres: [] },
  'B5': { frets: [-1, 2, 4, 4, -1, -1], fingers: [0, 1, 3, 4, 0, 0], barres: [] }
}

// 计算和弦组成音
function getChordNotes(rootNote, chordType) {
  const rootIndex = ROOT_NOTES.indexOf(rootNote)
  if (rootIndex === -1) return []

  const notes = chordType.intervals.map(interval => {
    const noteIndex = (rootIndex + interval) % 12
    return ROOT_NOTES[noteIndex]
  })
  return notes
}

// 获取和弦名称
function getChordName(rootNote, chordType) {
  return rootNote + chordType.name
}

// MIDI音符转频率
function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

Page({
  data: {
    // 模式切换
    mode: 'search', // 'search' 查询模式, 'key' 调式模式
    // 根音选择
    rootNotes: ROOT_NOTES,
    selectedRoot: 'C',
    // 和弦类型
    chordTypes: CHORD_TYPES,
    chordCategories: CHORD_CATEGORIES,
    selectedCategory: 'all',
    filteredChordTypes: CHORD_TYPES,
    selectedChordType: CHORD_TYPES[0],
    // 当前和弦
    currentChord: null,
    chordNotes: [],
    // 吉他指法
    guitarShape: null,
    guitarTuning: GUITAR_TUNING,
    // 播放状态
    isPlaying: false,
    // 显示设置
    showFlats: false,
    // 调式和弦
    keyList: KEY_LIST,
    selectedKey: 'C',
    keyChords: []
  },

  audioContext: null,

  onLoad() {
    this.audioContext = wx.createWebAudioContext()
    this.updateCurrentChord()
    this.updateKeyChords()
  },

  onUnload() {
    // 清理音频
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({ mode })
  },

  // 选择调式
  selectKey(e) {
    const key = e.currentTarget.dataset.key
    this.setData({ selectedKey: key })
    this.updateKeyChords()
  },

  // 更新调式和弦
  updateKeyChords() {
    const keyChords = generateKeyChords(this.data.selectedKey)
    // 为每个和弦获取吉他指法
    const chordsWithShape = keyChords.map(chord => {
      const shape = GUITAR_CHORD_SHAPES[chord.chordName] || null
      return { ...chord, guitarShape: shape }
    })
    this.setData({ keyChords: chordsWithShape })
  },

  // 从调式和弦中选择一个来显示详情
  selectKeyChord(e) {
    const { root, type } = e.currentTarget.dataset
    const chordType = CHORD_TYPES.find(t => t.name === type) || CHORD_TYPES[0]
    this.setData({
      selectedRoot: root,
      selectedChordType: chordType,
      mode: 'search'
    })
    this.updateCurrentChord()
  },

  // 选择根音
  selectRoot(e) {
    const root = e.currentTarget.dataset.root
    this.setData({ selectedRoot: root })
    this.updateCurrentChord()
  },

  // 选择和弦类型分类
  selectCategory(e) {
    const category = e.currentTarget.dataset.category
    let filteredChordTypes = CHORD_TYPES
    if (category !== 'all') {
      filteredChordTypes = CHORD_TYPES.filter(t => t.category === category)
    }
    this.setData({
      selectedCategory: category,
      filteredChordTypes,
      selectedChordType: filteredChordTypes[0]
    })
    this.updateCurrentChord()
  },

  // 选择和弦类型
  selectChordType(e) {
    const typeName = e.currentTarget.dataset.type
    const chordType = CHORD_TYPES.find(t => t.name === typeName)
    if (chordType) {
      this.setData({ selectedChordType: chordType })
      this.updateCurrentChord()
    }
  },

  // 更新当前和弦信息
  updateCurrentChord() {
    const { selectedRoot, selectedChordType } = this.data
    const chordName = getChordName(selectedRoot, selectedChordType)
    const chordNotes = getChordNotes(selectedRoot, selectedChordType)

    // 获取吉他指法
    let guitarShape = GUITAR_CHORD_SHAPES[chordName] || null

    // 如果没有直接匹配的指法，尝试推算
    if (!guitarShape) {
      guitarShape = this.calculateGuitarShape(selectedRoot, selectedChordType)
    }

    this.setData({
      currentChord: {
        name: chordName,
        fullName: selectedChordType.fullName,
        root: selectedRoot,
        type: selectedChordType
      },
      chordNotes,
      guitarShape
    })
  },

  // 推算吉他指法（基于移调）
  calculateGuitarShape(root, chordType) {
    // 基于基本和弦形状移调
    const baseShapes = {
      '': { base: 'E', shape: GUITAR_CHORD_SHAPES['E'], startFret: 0 },
      'm': { base: 'Em', shape: GUITAR_CHORD_SHAPES['Em'], startFret: 0 },
      '7': { base: 'E7', shape: GUITAR_CHORD_SHAPES['E7'], startFret: 0 },
      'maj7': { base: 'Emaj7', shape: GUITAR_CHORD_SHAPES['Emaj7'], startFret: 0 },
      'm7': { base: 'Em7', shape: GUITAR_CHORD_SHAPES['Em7'], startFret: 0 }
    }

    const baseInfo = baseShapes[chordType.name]
    if (!baseInfo || !baseInfo.shape) return null

    // 计算移调距离
    const rootIndex = ROOT_NOTES.indexOf(root)
    const baseRootIndex = ROOT_NOTES.indexOf('E')
    let transpose = rootIndex - baseRootIndex
    if (transpose < 0) transpose += 12

    if (transpose === 0) {
      return baseInfo.shape
    }

    // 移调和弦
    const newFrets = baseInfo.shape.frets.map(f => {
      if (f === -1) return -1
      return f + transpose
    })

    return {
      frets: newFrets,
      fingers: baseInfo.shape.fingers,
      barres: transpose > 0 ? [{ fret: transpose, from: 1, to: 6 }] : []
    }
  },

  // 播放和弦
  playChord() {
    if (this.data.isPlaying) return

    const { guitarShape, chordNotes } = this.data
    if (!guitarShape) {
      // 如果没有指法，直接播放和弦音
      this.playChordNotes(chordNotes)
      return
    }

    this.setData({ isPlaying: true })

    // 根据吉他指法播放
    const notes = []
    guitarShape.frets.forEach((fret, stringIndex) => {
      if (fret >= 0) {
        const openMidi = GUITAR_TUNING[stringIndex].midi
        const midi = openMidi + fret
        notes.push({ midi, delay: stringIndex * 50 })
      }
    })

    // 播放琶音效果
    notes.forEach(({ midi, delay }) => {
      setTimeout(() => {
        this.playGuitarNote(midi)
      }, delay)
    })

    setTimeout(() => {
      this.setData({ isPlaying: false })
    }, 1500)
  },

  // 播放和弦音（非吉他）
  playChordNotes(notes) {
    this.setData({ isPlaying: true })

    notes.forEach((note, index) => {
      const noteIndex = ROOT_NOTES.indexOf(note)
      const midi = 60 + noteIndex // C4开始
      setTimeout(() => {
        this.playGuitarNote(midi)
      }, index * 100)
    })

    setTimeout(() => {
      this.setData({ isPlaying: false })
    }, 1500)
  },

  // 播放吉他音符
  playGuitarNote(midi, duration = 2) {
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    const now = ctx.currentTime
    const frequency = midiToFrequency(midi)

    // 吉他音色模拟（多谐波）
    const harmonics = [1, 2, 3, 4, 5, 6]
    const harmonicGains = [1, 0.5, 0.33, 0.25, 0.2, 0.16]

    harmonics.forEach((h, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(frequency * h, now)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.15 * harmonicGains[i], now + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.08 * harmonicGains[i], now + 0.1)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + duration)
    })
  },

  // 切换升降号显示
  toggleFlats() {
    this.setData({
      showFlats: !this.data.showFlats,
      rootNotes: this.data.showFlats ? ROOT_NOTES : ROOT_NOTES_FLAT
    })
  }
})
