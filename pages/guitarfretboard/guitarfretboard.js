// pages/guitarfretboard/guitarfretboard.js

// 各弦空弦音的MIDI编号 (1弦E5到6弦E3)
const OPEN_STRING_MIDI = [76, 71, 67, 62, 57, 52]

// 音高频率计算
function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

// 根据弦和品位获取频率
function getNoteFrequency(stringNum, fret) {
  const midi = OPEN_STRING_MIDI[stringNum - 1] + fret
  return midiToFrequency(midi)
}

// 生成吉他指板数据
function generateFretboard(fretCount = 13) {
  const strings = []
  for (let s = 1; s <= 6; s++) {
    const notes = []
    for (let f = 0; f <= fretCount; f++) {
      notes.push({ stringNum: s, fret: f })
    }
    strings.push({ stringNum: s, notes })
  }
  return strings
}

Page({
  data: {
    strings: [],
    fretNumbers: [],
    tappedPosition: { string: -1, fret: -1 }
  },

  audioContext: null,
  tapTimer: null,

  onLoad() {
    const strings = generateFretboard(13)
    const fretNumbers = []
    for (let i = 0; i <= 13; i++) {
      fretNumbers.push(i)
    }

    this.setData({ strings, fretNumbers })
    this.initAudio()
  },

  initAudio() {
    try {
      this.audioContext = wx.createWebAudioContext()
    } catch (e) {
      console.error('音频初始化失败', e)
    }
  },

  // 点击品位
  onFretTap(e) {
    const { string, fret } = e.currentTarget.dataset
    const stringNum = parseInt(string)
    const fretNum = parseInt(fret)

    // 显示红点
    this.setData({ tappedPosition: { string: stringNum, fret: fretNum } })

    // 清除之前的定时器
    if (this.tapTimer) {
      clearTimeout(this.tapTimer)
    }

    // 1秒后隐藏红点
    this.tapTimer = setTimeout(() => {
      this.setData({ tappedPosition: { string: -1, fret: -1 } })
    }, 1000)

    // 播放音符
    const frequency = getNoteFrequency(stringNum, fretNum)
    this.playGuitarNote(frequency)
  },

  // 播放吉他音符
  playGuitarNote(frequency) {
    if (!this.audioContext) {
      this.initAudio()
    }

    if (!this.audioContext) {
      wx.vibrateShort({ type: 'medium' })
      return
    }

    try {
      const ctx = this.audioContext
      const now = ctx.currentTime

      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.4, now)
      masterGain.connect(ctx.destination)

      const lowPass = ctx.createBiquadFilter()
      lowPass.type = 'lowpass'
      lowPass.frequency.setValueAtTime(4000, now)
      lowPass.frequency.exponentialRampToValueAtTime(1500, now + 0.8)
      lowPass.Q.setValueAtTime(1, now)
      lowPass.connect(masterGain)

      // 基频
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

      // 二次泛音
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

      // 三次泛音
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

      // 拨弦瞬态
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

    } catch (e) {
      console.error('播放失败:', e)
      wx.vibrateShort({ type: 'light' })
    }
  }
})
