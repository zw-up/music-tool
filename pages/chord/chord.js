// pages/chord/chord.js

// 根音列表
const ROOT_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// 调式列表
const KEY_LIST = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 调式和弦级数（大调自然音阶）
const SCALE_DEGREES = [
  { degree: 'I', type: '', typeName: '大三和弦', interval: 0 },
  { degree: 'ii', type: 'm', typeName: '小三和弦', interval: 2 },
  { degree: 'iii', type: 'm', typeName: '小三和弦', interval: 4 },
  { degree: 'IV', type: '', typeName: '大三和弦', interval: 5 },
  { degree: 'V', type: '', typeName: '大三和弦', interval: 7 },
  { degree: 'vi', type: 'm', typeName: '小三和弦', interval: 9 },
  { degree: 'vii°', type: 'dim', typeName: '减三和弦', interval: 11 }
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

// 常用吉他和弦指法数据
const GUITAR_CHORD_SHAPES = {
  'C': { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], barres: [] },
  'Cm': { frets: [-1, 3, 5, 5, 4, 3], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 3, from: 1, to: 5 }] },
  'Cdim': { frets: [-1, 3, 4, 2, 4, 2], fingers: [0, 2, 3, 1, 4, 1], barres: [] },
  'D': { frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], barres: [] },
  'Dm': { frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], barres: [] },
  'Ddim': { frets: [-1, -1, 0, 1, 3, 1], fingers: [0, 0, 0, 1, 3, 2], barres: [] },
  'E': { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], barres: [] },
  'Em': { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], barres: [] },
  'Edim': { frets: [0, 1, 2, 0, 2, 0], fingers: [0, 1, 2, 0, 3, 0], barres: [] },
  'F': { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barres: [{ fret: 1, from: 1, to: 6 }] },
  'Fm': { frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1], barres: [{ fret: 1, from: 1, to: 6 }] },
  'Fdim': { frets: [-1, -1, 3, 4, 3, 4], fingers: [0, 0, 1, 3, 2, 4], barres: [] },
  'G': { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], barres: [] },
  'Gm': { frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], barres: [{ fret: 3, from: 1, to: 6 }] },
  'Gdim': { frets: [3, 4, 5, 3, 5, 3], fingers: [1, 2, 3, 1, 4, 1], barres: [{ fret: 3, from: 1, to: 6 }] },
  'A': { frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], barres: [] },
  'Am': { frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], barres: [] },
  'Adim': { frets: [-1, 0, 1, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4], barres: [] },
  'B': { frets: [-1, 2, 4, 4, 4, 2], fingers: [0, 1, 2, 3, 4, 1], barres: [{ fret: 2, from: 1, to: 5 }] },
  'Bm': { frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 2, from: 1, to: 5 }] },
  'Bdim': { frets: [-1, 2, 3, 4, 3, -1], fingers: [0, 1, 2, 4, 3, 0], barres: [] },
  // 升号和弦
  'C#': { frets: [-1, 4, 6, 6, 6, 4], fingers: [0, 1, 3, 3, 3, 1], barres: [{ fret: 4, from: 1, to: 5 }] },
  'C#m': { frets: [-1, 4, 6, 6, 5, 4], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 4, from: 1, to: 5 }] },
  'C#dim': { frets: [-1, 4, 5, 3, 5, 3], fingers: [0, 2, 3, 1, 4, 1], barres: [] },
  'D#': { frets: [-1, 6, 8, 8, 8, 6], fingers: [0, 1, 3, 3, 3, 1], barres: [{ fret: 6, from: 1, to: 5 }] },
  'D#m': { frets: [-1, 6, 8, 8, 7, 6], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 6, from: 1, to: 5 }] },
  'D#dim': { frets: [-1, -1, 1, 2, 4, 2], fingers: [0, 0, 1, 2, 4, 3], barres: [] },
  'F#': { frets: [2, 4, 4, 3, 2, 2], fingers: [1, 3, 4, 2, 1, 1], barres: [{ fret: 2, from: 1, to: 6 }] },
  'F#m': { frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], barres: [{ fret: 2, from: 1, to: 6 }] },
  'F#dim': { frets: [-1, -1, 4, 5, 4, 5], fingers: [0, 0, 1, 3, 2, 4], barres: [] },
  'G#': { frets: [4, 6, 6, 5, 4, 4], fingers: [1, 3, 4, 2, 1, 1], barres: [{ fret: 4, from: 1, to: 6 }] },
  'G#m': { frets: [4, 6, 6, 4, 4, 4], fingers: [1, 3, 4, 1, 1, 1], barres: [{ fret: 4, from: 1, to: 6 }] },
  'G#dim': { frets: [-1, -1, 6, 7, 6, 7], fingers: [0, 0, 1, 3, 2, 4], barres: [] },
  'A#': { frets: [-1, 1, 3, 3, 3, 1], fingers: [0, 1, 3, 3, 3, 1], barres: [{ fret: 1, from: 1, to: 5 }] },
  'A#m': { frets: [-1, 1, 3, 3, 2, 1], fingers: [0, 1, 3, 4, 2, 1], barres: [{ fret: 1, from: 1, to: 5 }] },
  'A#dim': { frets: [-1, 1, 2, 3, 2, -1], fingers: [0, 1, 2, 4, 3, 0], barres: [] }
}

// 根据调式生成7个基本和弦
function generateKeyChords(keyRoot) {
  const rootIndex = ROOT_NOTES.indexOf(keyRoot)
  if (rootIndex === -1) return []

  return SCALE_DEGREES.map(deg => {
    const noteIndex = (rootIndex + deg.interval) % 12
    const noteName = ROOT_NOTES[noteIndex]
    const chordName = noteName + deg.type
    const shape = GUITAR_CHORD_SHAPES[chordName] || null

    return {
      degree: deg.degree,
      chordName: chordName,
      root: noteName,
      type: deg.type,
      typeName: deg.typeName,
      guitarShape: shape
    }
  })
}

// MIDI音符转频率
function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

Page({
  data: {
    keyList: KEY_LIST,
    selectedKey: 'C',
    keyChords: [],
    guitarTuning: GUITAR_TUNING,
    selectedChordIndex: -1,
    isPlaying: false
  },

  audioContext: null,

  onLoad() {
    this.audioContext = wx.createWebAudioContext()
    this.updateKeyChords()
  },

  // 选择调式
  selectKey(e) {
    const key = e.currentTarget.dataset.key
    this.setData({
      selectedKey: key,
      selectedChordIndex: -1
    })
    this.updateKeyChords()
  },

  // 更新调式和弦
  updateKeyChords() {
    const keyChords = generateKeyChords(this.data.selectedKey)
    this.setData({ keyChords })
  },

  // 展开/收起和弦
  toggleChord(e) {
    const index = e.currentTarget.dataset.index
    const newIndex = this.data.selectedChordIndex === index ? -1 : index
    this.setData({ selectedChordIndex: newIndex })
  },

  // 播放和弦
  playChord(e) {
    if (this.data.isPlaying) return

    const index = e.currentTarget.dataset.index
    const chord = this.data.keyChords[index]
    if (!chord || !chord.guitarShape) return

    this.setData({ isPlaying: true })

    const notes = []
    chord.guitarShape.frets.forEach((fret, stringIndex) => {
      if (fret >= 0) {
        const openMidi = GUITAR_TUNING[stringIndex].midi
        const midi = openMidi + fret
        notes.push({ midi, delay: stringIndex * 60 })
      }
    })

    notes.forEach(({ midi, delay }) => {
      setTimeout(() => {
        this.playGuitarNote(midi)
      }, delay)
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

    const harmonics = [1, 2, 3, 4, 5]
    const harmonicGains = [1, 0.5, 0.33, 0.25, 0.2]

    harmonics.forEach((h, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(frequency * h, now)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.12 * harmonicGains[i], now + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.06 * harmonicGains[i], now + 0.1)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + duration)
    })
  },

  // ===== 滑动切换调式 =====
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
      const keys = this.data.keyList
      const currentIndex = keys.indexOf(this.data.selectedKey)

      let newIndex
      if (deltaX < 0) {
        // 向左滑动，切换到下一个调式
        newIndex = (currentIndex + 1) % keys.length
      } else {
        // 向右滑动，切换到上一个调式
        newIndex = (currentIndex - 1 + keys.length) % keys.length
      }

      const newKey = keys[newIndex]
      this.setData({
        selectedKey: newKey,
        selectedChordIndex: -1
      })
      this.updateKeyChords()
    }

    this.touchStartX = null
    this.touchStartY = null
  }
})
