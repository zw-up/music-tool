// pages/spectrum/spectrum.js

// 音符频率对照表 (A4 = 440Hz)
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// 音域配置
const VOICE_RANGES = {
  // 低音域 C3-B3
  low: {
    name: '低音域',
    desc: 'C3-B3',
    subDesc: '男低音/男中音',
    minFreq: 130.81,  // C3
    maxFreq: 246.94,  // B3
    notes: [
      { name: 'C3', freq: 130.81, freqLabel: '131Hz' },
      { name: 'C#3', freq: 138.59, freqLabel: '139Hz' },
      { name: 'D3', freq: 146.83, freqLabel: '147Hz' },
      { name: 'D#3', freq: 155.56, freqLabel: '156Hz' },
      { name: 'E3', freq: 164.81, freqLabel: '165Hz' },
      { name: 'F3', freq: 174.61, freqLabel: '175Hz' },
      { name: 'F#3', freq: 185.00, freqLabel: '185Hz' },
      { name: 'G3', freq: 196.00, freqLabel: '196Hz' },
      { name: 'G#3', freq: 207.65, freqLabel: '208Hz' },
      { name: 'A3', freq: 220.00, freqLabel: '220Hz' },
      { name: 'A#3', freq: 233.08, freqLabel: '233Hz' },
      { name: 'B3', freq: 246.94, freqLabel: '247Hz' }
    ]
  },
  // 中音域 C4-B4
  mid: {
    name: '中音域',
    desc: 'C4-B4',
    subDesc: '男高音/女中音',
    minFreq: 261.63,  // C4
    maxFreq: 493.88,  // B4
    notes: [
      { name: 'C4', freq: 261.63, freqLabel: '262Hz' },
      { name: 'C#4', freq: 277.18, freqLabel: '277Hz' },
      { name: 'D4', freq: 293.66, freqLabel: '294Hz' },
      { name: 'D#4', freq: 311.13, freqLabel: '311Hz' },
      { name: 'E4', freq: 329.63, freqLabel: '330Hz' },
      { name: 'F4', freq: 349.23, freqLabel: '349Hz' },
      { name: 'F#4', freq: 369.99, freqLabel: '370Hz' },
      { name: 'G4', freq: 392.00, freqLabel: '392Hz' },
      { name: 'G#4', freq: 415.30, freqLabel: '415Hz' },
      { name: 'A4', freq: 440.00, freqLabel: '440Hz' },
      { name: 'A#4', freq: 466.16, freqLabel: '466Hz' },
      { name: 'B4', freq: 493.88, freqLabel: '494Hz' }
    ]
  },
  // 高音域 C5-B5
  high: {
    name: '高音域',
    desc: 'C5-B5',
    subDesc: '女高音',
    minFreq: 523.25,  // C5
    maxFreq: 987.77,  // B5
    notes: [
      { name: 'C5', freq: 523.25, freqLabel: '523Hz' },
      { name: 'C#5', freq: 554.37, freqLabel: '554Hz' },
      { name: 'D5', freq: 587.33, freqLabel: '587Hz' },
      { name: 'D#5', freq: 622.25, freqLabel: '622Hz' },
      { name: 'E5', freq: 659.26, freqLabel: '659Hz' },
      { name: 'F5', freq: 698.46, freqLabel: '698Hz' },
      { name: 'F#5', freq: 739.99, freqLabel: '740Hz' },
      { name: 'G5', freq: 783.99, freqLabel: '784Hz' },
      { name: 'G#5', freq: 830.61, freqLabel: '831Hz' },
      { name: 'A5', freq: 880.00, freqLabel: '880Hz' },
      { name: 'A#5', freq: 932.33, freqLabel: '932Hz' },
      { name: 'B5', freq: 987.77, freqLabel: '988Hz' }
    ]
  },
  // 一般人声音域 G3-D5
  normal: {
    name: '人声音域',
    desc: 'G3-D5',
    subDesc: '一般范围',
    minFreq: 196.00,  // G3
    maxFreq: 587.33,  // D5
    notes: [
      { name: 'G3', freq: 196.00, freqLabel: '196Hz' },
      { name: 'A3', freq: 220.00, freqLabel: '220Hz' },
      { name: 'B3', freq: 246.94, freqLabel: '247Hz' },
      { name: 'C4', freq: 261.63, freqLabel: '262Hz' },
      { name: 'D4', freq: 293.66, freqLabel: '294Hz' },
      { name: 'E4', freq: 329.63, freqLabel: '330Hz' },
      { name: 'F4', freq: 349.23, freqLabel: '349Hz' },
      { name: 'G4', freq: 392.00, freqLabel: '392Hz' },
      { name: 'A4', freq: 440.00, freqLabel: '440Hz' },
      { name: 'B4', freq: 493.88, freqLabel: '494Hz' },
      { name: 'C5', freq: 523.25, freqLabel: '523Hz' },
      { name: 'D5', freq: 587.33, freqLabel: '587Hz' }
    ]
  }
}

// 人声频率范围（Hz）
const VOICE_MIN_FREQ = 80   // 男低音下限
const VOICE_MAX_FREQ = 1100  // 女高音上限

// 计算音符的标准频率
function getNoteFrequency(noteName, octave) {
  const noteIndex = NOTE_NAMES.indexOf(noteName)
  if (noteIndex === -1) return 0
  const midiNote = (octave + 1) * 12 + noteIndex
  return 440 * Math.pow(2, (midiNote - 69) / 12)
}

// 根据频率获取音符信息
function getNoteName(frequency) {
  if (frequency < 20 || frequency > 20000) return null
  const semitones = 12 * Math.log2(frequency / 440)
  const noteNum = Math.round(semitones) + 69
  const noteName = NOTE_NAMES[noteNum % 12]
  const octave = Math.floor(noteNum / 12) - 1
  const cents = Math.round((semitones - Math.round(semitones)) * 100)
  return { noteName, octave, cents }
}

// 简单的FFT实现
function fft(real, imag) {
  const n = real.length
  if (n <= 1) return

  let j = 0
  for (let i = 0; i < n - 1; i++) {
    if (i < j) {
      [real[i], real[j]] = [real[j], real[i]];
      [imag[i], imag[j]] = [imag[j], imag[i]]
    }
    let k = n >> 1
    while (k <= j) {
      j -= k
      k >>= 1
    }
    j += k
  }

  for (let len = 2; len <= n; len <<= 1) {
    const halfLen = len >> 1
    const angle = -2 * Math.PI / len
    for (let i = 0; i < n; i += len) {
      for (let k = 0; k < halfLen; k++) {
        const theta = angle * k
        const cos = Math.cos(theta)
        const sin = Math.sin(theta)
        const tpre = real[i + k + halfLen] * cos - imag[i + k + halfLen] * sin
        const tpim = real[i + k + halfLen] * sin + imag[i + k + halfLen] * cos
        real[i + k + halfLen] = real[i + k] - tpre
        imag[i + k + halfLen] = imag[i + k] - tpim
        real[i + k] += tpre
        imag[i + k] += tpim
      }
    }
  }
}

// 计算RMS音量
function calcRMS(samples) {
  let sum = 0
  for (let i = 0; i < samples.length; i++) {
    sum += samples[i] * samples[i]
  }
  return Math.sqrt(sum / samples.length)
}

// 计算谱平坦度（区分人声和噪音）
// 人声有明显的谐波结构，谱平坦度低；噪音谱平坦度高
function calcSpectralFlatness(spectrum, minBin, maxBin) {
  let logSum = 0
  let linearSum = 0
  let count = 0
  for (let i = minBin; i < maxBin; i++) {
    const val = Math.max(spectrum[i], 1e-10)
    logSum += Math.log(val)
    linearSum += val
    count++
  }
  if (count === 0 || linearSum === 0) return 1
  const geometricMean = Math.exp(logSum / count)
  const arithmeticMean = linearSum / count
  return geometricMean / arithmeticMean
}

// 获取人声主频率（过滤噪音）
function getVoiceFrequency(samples, sampleRate) {
  // 1. RMS音量门限 - 过滤安静环境噪音（进一步降低门限提高灵敏度）
  const rms = calcRMS(samples)
  if (rms < 0.005) {
    return null // 信号太弱，认为是环境噪音
  }

  let fftSize = 1
  while (fftSize < samples.length) fftSize <<= 1
  if (fftSize > samples.length) fftSize >>= 1
  fftSize = Math.min(fftSize, 4096)

  // 如果采样数据太少，使用较小的FFT
  if (fftSize < 512) {
    fftSize = 512
  }

  const real = new Float32Array(fftSize)
  const imag = new Float32Array(fftSize)

  for (let i = 0; i < fftSize; i++) {
    const window = 0.5 * (1 - Math.cos(2 * Math.PI * i / (fftSize - 1)))
    real[i] = (samples[i] || 0) * window
    imag[i] = 0
  }

  fft(real, imag)

  // 计算幅度谱
  const spectrum = new Float32Array(fftSize / 2)
  for (let i = 0; i < fftSize / 2; i++) {
    spectrum[i] = Math.sqrt(real[i] * real[i] + imag[i] * imag[i])
  }

  // 2. 只在人声范围内搜索 (80Hz - 1100Hz)
  const minBin = Math.floor(VOICE_MIN_FREQ * fftSize / sampleRate)
  const maxBin = Math.min(Math.floor(VOICE_MAX_FREQ * fftSize / sampleRate), fftSize / 2)

  // 3. 谱平坦度检查 - 进一步放宽阈值以接受更多人声
  const flatness = calcSpectralFlatness(spectrum, minBin, maxBin)
  if (flatness > 0.65) {
    return null // 频谱太平坦，是噪音而非人声
  }

  // 4. 找主峰
  let maxMag = -Infinity
  let maxIndex = 0
  for (let i = minBin; i < maxBin; i++) {
    if (spectrum[i] > maxMag) {
      maxMag = spectrum[i]
      maxIndex = i
    }
  }

  // 5. 峰值显著性检查 - 进一步降低要求以识别更多人声
  const avgMag = spectrum.reduce((a, b) => a + b, 0) / spectrum.length
  if (maxMag < avgMag * 2.0) {
    return null // 峰值不够突出，可能是噪音
  }

  const fundamentalFreq = maxIndex * sampleRate / fftSize

  // 6. 谐波验证 - 改为可选（如果信号强度足够，可以跳过谐波验证）
  if (rms > 0.03) {
    // 信号强度足够，直接返回
    return fundamentalFreq
  }

  // 信号较弱时进行谐波验证
  let harmonicScore = 0
  for (let h = 2; h <= 4; h++) {
    const harmonicBin = Math.round(maxIndex * h)
    if (harmonicBin < fftSize / 2) {
      // 在谐波位置附近±3bin搜索（扩大搜索范围）
      let harmonicMax = 0
      for (let offset = -3; offset <= 3; offset++) {
        const idx = harmonicBin + offset
        if (idx >= 0 && idx < fftSize / 2) {
          harmonicMax = Math.max(harmonicMax, spectrum[idx])
        }
      }
      if (harmonicMax > avgMag * 1.2) {
        harmonicScore++
      }
    }
  }

  // 放宽谐波要求：有任何谐波迹象即可，或者主峰足够强
  if (harmonicScore < 1 && maxMag < avgMag * 3) {
    return null
  }

  return fundamentalFreq
}

// 生成当前八度的音符预设
function generatePresetNotes(octave) {
  return NOTE_NAMES.map(name => {
    const freq = getNoteFrequency(name, octave)
    return {
      name: `${name}${octave}`,
      freq: Math.round(freq)
    }
  })
}

Page({
  data: {
    // 通用
    mode: 'analyzer', // 'analyzer' 或 'freqtest'

    // 练声模式
    isRecording: false,
    statusText: '选择音域后点击开始练声',
    currentTime: '00:00.00',
    totalTime: '00:00.00',
    frequency: '---',
    noteName: '--',
    volumeLevel: 0, // 音量等级 0-100

    // 音域选择
    voiceRange: 'normal', // 当前选择的音域
    voiceRangeList: [
      { key: 'low', name: '低音域', desc: 'C3-B3', subDesc: '男低音/男中音', icon: '🎵' },
      { key: 'mid', name: '中音域', desc: 'C4-B4', subDesc: '男高音/女中音', icon: '🎶' },
      { key: 'high', name: '高音域', desc: 'C5-B5', subDesc: '女高音', icon: '🎤' },
      { key: 'normal', name: '人声音域', desc: 'G3-D5', subDesc: '一般范围', icon: '👤' }
    ],
    displayNotes: VOICE_RANGES['normal'].notes.slice().reverse(),
    currentRangeInfo: VOICE_RANGES['normal'],
    // 灵敏度设置
    sensitivity: 'normal', // 'normal' 或 'high'

    // 频率测试模式
    testFrequency: 440,
    testNoteName: 'A4',
    testSelectedNote: 'A4',
    testOctave: 4,
    octaveList: [2, 3, 4, 5, 6],
    presetNotes: generatePresetNotes(4),
    isPlaying: false,
    waveType: 'sine',
    volume: 50,
    freqRange: 'mid',
    freqMin: 200,
    freqMax: 2000
  },

  // 当前音域的频率范围
  minFreq: VOICE_RANGES['normal'].minFreq,
  maxFreq: VOICE_RANGES['normal'].maxFreq,

  pitchCanvas: null,
  pitchCtx: null,
  canvasWidth: 0,
  canvasHeight: 0,

  // 波形Canvas
  waveCanvas: null,
  waveCtx: null,
  waveWidth: 0,
  waveHeight: 0,
  waveAnimFrame: null,

  // 音高历史记录
  pitchHistory: [],
  maxHistoryLength: 300,
  recordStartTime: 0,
  lastValidFreq: null, // 上一次有效频率（用于平滑过渡）

  // 时间轴设置
  timeWindowSeconds: 5,

  // 频率测试
  audioContext: null,
  oscillator: null,
  gainNode: null,

  onLoad() {
    this.audioContext = getApp().globalData.audioContext
    this.initCanvas()
  },

  onUnload() {
    this.stopRecording()
    this.stopFrequency()
    if (this.waveAnimFrame) {
      cancelAnimationFrame(this.waveAnimFrame)
    }
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    if (mode === this.data.mode) return

    if (this.data.isRecording) {
      this.stopRecording()
    }
    if (this.data.isPlaying) {
      this.stopFrequency()
    }
    if (this.waveAnimFrame) {
      cancelAnimationFrame(this.waveAnimFrame)
      this.waveAnimFrame = null
    }

    this.setData({ mode })

    if (mode === 'analyzer') {
      setTimeout(() => {
        this.initCanvas()
      }, 100)
    } else if (mode === 'freqtest') {
      setTimeout(() => {
        this.initWaveCanvas()
      }, 100)
    }
  },

  // ===== 练声模式 =====

  // 切换音域
  switchVoiceRange(e) {
    const range = e.currentTarget.dataset.range
    if (range === this.data.voiceRange) return

    const rangeConfig = VOICE_RANGES[range]
    this.minFreq = rangeConfig.minFreq
    this.maxFreq = rangeConfig.maxFreq

    this.setData({
      voiceRange: range,
      displayNotes: rangeConfig.notes.slice().reverse(),
      currentRangeInfo: rangeConfig,
      statusText: `已选择${rangeConfig.name}，点击开始练声`
    })

    // 重绘画布
    this.pitchHistory = []
    this.drawPitchGraph()
  },

  // 切换灵敏度
  toggleSensitivity() {
    const newSensitivity = this.data.sensitivity === 'normal' ? 'high' : 'normal'
    this.setData({
      sensitivity: newSensitivity,
      statusText: `灵敏度已切换为${newSensitivity === 'high' ? '高' : '标准'}`
    })
  },

  // 简化的频率检测（高灵敏度模式）
  getSimpleFrequency(samples, sampleRate, rms) {
    // 极低的音量门限以提高灵敏度
    if (rms < 0.002) {
      return null
    }

    let fftSize = 1
    while (fftSize < samples.length) fftSize <<= 1
    if (fftSize > samples.length) fftSize >>= 1
    fftSize = Math.min(fftSize, 4096)
    if (fftSize < 256) fftSize = 256

    const real = new Float32Array(fftSize)
    const imag = new Float32Array(fftSize)

    for (let i = 0; i < fftSize; i++) {
      const window = 0.5 * (1 - Math.cos(2 * Math.PI * i / (fftSize - 1)))
      real[i] = (samples[i] || 0) * window
      imag[i] = 0
    }

    fft(real, imag)

    // 计算幅度谱
    const spectrum = new Float32Array(fftSize / 2)
    for (let i = 0; i < fftSize / 2; i++) {
      spectrum[i] = Math.sqrt(real[i] * real[i] + imag[i] * imag[i])
    }

    // 在人声范围内搜索
    const minBin = Math.floor(VOICE_MIN_FREQ * fftSize / sampleRate)
    const maxBin = Math.min(Math.floor(VOICE_MAX_FREQ * fftSize / sampleRate), fftSize / 2)

    // 简单找最大峰值
    let maxMag = -Infinity
    let maxIndex = 0
    for (let i = minBin; i < maxBin; i++) {
      if (spectrum[i] > maxMag) {
        maxMag = spectrum[i]
        maxIndex = i
      }
    }

    // 只需要峰值比平均值稍高即可
    const avgMag = spectrum.reduce((a, b) => a + b, 0) / spectrum.length
    if (maxMag < avgMag * 1.3) {
      return null
    }

    return maxIndex * sampleRate / fftSize
  },

  // 初始化Canvas
  async initCanvas() {
    const query = wx.createSelectorQuery()
    query.select('#pitchCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0]) {
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          const dpr = wx.getSystemInfoSync().pixelRatio
          canvas.width = res[0].width * dpr
          canvas.height = res[0].height * dpr
          ctx.scale(dpr, dpr)
          this.pitchCanvas = canvas
          this.pitchCtx = ctx
          this.canvasWidth = res[0].width
          this.canvasHeight = res[0].height
          this.drawPitchGraph()
        }
      })
  },

  freqToY(freq) {
    if (freq < this.minFreq || freq > this.maxFreq) return null
    const logMin = Math.log2(this.minFreq)
    const logMax = Math.log2(this.maxFreq)
    const logFreq = Math.log2(freq)
    const ratio = (logFreq - logMin) / (logMax - logMin)
    return this.canvasHeight * (1 - ratio)
  },

  drawPitchGraph() {
    const ctx = this.pitchCtx
    if (!ctx) return

    const width = this.canvasWidth
    const height = this.canvasHeight

    ctx.fillStyle = '#0a0f0f'
    ctx.fillRect(0, 0, width, height)

    ctx.strokeStyle = 'rgba(0, 255, 180, 0.15)'
    ctx.lineWidth = 0.5

    // 使用当前音域的音符列表绘制网格线
    const currentNotes = VOICE_RANGES[this.data.voiceRange].notes
    currentNotes.forEach(note => {
      const y = this.freqToY(note.freq)
      if (y !== null) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
    })

    const timeGridCount = this.timeWindowSeconds
    for (let i = 0; i <= timeGridCount; i++) {
      const x = (width / timeGridCount) * i
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }

    // 绘制音高轨迹
    if (this.pitchHistory.length > 1) {
      ctx.strokeStyle = '#00ffb4'
      ctx.lineWidth = 2.5
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      let isDrawing = false
      ctx.beginPath()

      for (let i = 0; i < this.pitchHistory.length; i++) {
        const point = this.pitchHistory[i]
        const x = (point.time / this.timeWindowSeconds) * width
        const y = this.freqToY(point.freq)

        if (y !== null && point.freq !== null) {
          if (!isDrawing) {
            ctx.moveTo(x, y)
            isDrawing = true
          } else {
            ctx.lineTo(x, y)
          }
        } else {
          if (isDrawing) {
            ctx.stroke()
            ctx.beginPath()
            isDrawing = false
          }
        }
      }

      if (isDrawing) {
        ctx.stroke()
      }
    }

    // 当前位置线
    if (this.data.isRecording && this.pitchHistory.length > 0) {
      const lastPoint = this.pitchHistory[this.pitchHistory.length - 1]
      const currentX = (lastPoint.time / this.timeWindowSeconds) * width

      ctx.strokeStyle = '#ff9500'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(currentX, 0)
      ctx.lineTo(currentX, height)
      ctx.stroke()

      ctx.fillStyle = '#ff9500'
      ctx.beginPath()
      ctx.arc(currentX, 0, 6, 0, Math.PI * 2)
      ctx.fill()
    }
  },

  toggleRecording() {
    if (this.data.isRecording) {
      this.stopRecording()
    } else {
      this.startRecording()
    }
  },

  async startRecording() {
    try {
      await wx.authorize({ scope: 'scope.record' })
      this.useRecorderManager()
    } catch (e) {
      console.error('启动录音失败:', e)
      wx.showToast({ title: '请授权麦克风权限', icon: 'none' })
    }
  },

  useRecorderManager() {
    this.pitchHistory = []
    this.recordStartTime = Date.now()
    this.lastValidFreq = null

    this.recorderManager = wx.getRecorderManager()

    this.recorderManager.onStart(() => {
      console.log('录音开始')
      this.setData({ statusText: '正在听声...' })
    })

    this.recorderManager.onFrameRecorded((res) => {
      if (res.frameBuffer) {
        this.processAudioFrame(res.frameBuffer)
      }
    })

    this.recorderManager.onError((err) => {
      console.error('录音错误:', err)
      this.setData({
        statusText: '录音出错',
        isRecording: false
      })
    })

    this.recorderManager.start({
      duration: 600000,
      sampleRate: 44100,
      numberOfChannels: 1,
      encodeBitRate: 192000,
      format: 'pcm',
      frameSize: 2  // 增加帧大小以获取更多采样数据
    })

    this.setData({
      isRecording: true,
      statusText: '正在听声...'
    })
  },

  processAudioFrame(frameBuffer) {
    if (!this.data.isRecording) return

    const int16Array = new Int16Array(frameBuffer)
    const samples = new Float32Array(int16Array.length)
    for (let i = 0; i < int16Array.length; i++) {
      samples[i] = int16Array[i] / 32768
    }

    // 计算音量用于界面显示
    const rms = calcRMS(samples)
    const volumeLevel = Math.min(100, Math.round(rms * 500))

    // 根据灵敏度选择检测方法
    let freq
    if (this.data.sensitivity === 'high') {
      // 高灵敏度：使用简化检测，更容易识别
      freq = this.getSimpleFrequency(samples, 44100, rms)
    } else {
      // 标准灵敏度：使用完整的人声检测
      freq = getVoiceFrequency(samples, 44100)
    }

    // 频率平滑：如果新频率跳变太大，忽略（人声不会突然跳几个八度）
    let smoothedFreq = freq
    if (freq && this.lastValidFreq) {
      const ratio = freq / this.lastValidFreq
      if (ratio > 3 || ratio < 0.33) {
        smoothedFreq = null // 跳变过大，忽略
      }
    }
    if (smoothedFreq) {
      this.lastValidFreq = smoothedFreq
    }

    const elapsed = (Date.now() - this.recordStartTime) / 1000
    const timeInWindow = elapsed % this.timeWindowSeconds

    if (this.pitchHistory.length > 0) {
      const lastTime = this.pitchHistory[this.pitchHistory.length - 1].time
      if (timeInWindow < lastTime - 0.5) {
        this.pitchHistory = []
      }
    }

    this.pitchHistory.push({
      time: timeInWindow,
      freq: smoothedFreq
    })

    if (this.pitchHistory.length > this.maxHistoryLength) {
      this.pitchHistory.shift()
    }

    const currentTime = this.formatTime(elapsed)
    const totalTime = this.formatTime(elapsed)

    if (smoothedFreq && smoothedFreq >= this.minFreq && smoothedFreq <= this.maxFreq) {
      const noteInfo = getNoteName(smoothedFreq)
      this.setData({
        frequency: Math.round(smoothedFreq),
        noteName: noteInfo ? `${noteInfo.noteName}${noteInfo.octave}` : '--',
        currentTime,
        totalTime,
        volumeLevel,
        statusText: '检测到人声 ✓'
      })
    } else {
      // 更详细的状态提示
      let status = '等待人声输入...'
      if (rms > 0.005) {
        if (smoothedFreq) {
          status = `频率 ${Math.round(smoothedFreq)}Hz 超出当前音域`
        } else {
          status = '检测中...请稳定发声'
        }
      } else if (rms > 0.002) {
        status = '声音较弱，请靠近麦克风'
      }

      this.setData({
        frequency: smoothedFreq ? Math.round(smoothedFreq) : '---',
        noteName: '--',
        currentTime,
        totalTime,
        volumeLevel,
        statusText: status
      })
    }

    this.drawPitchGraph()
  },

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 100)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`
  },

  stopRecording() {
    if (this.recorderManager) {
      this.recorderManager.stop()
    }

    this.setData({
      isRecording: false,
      statusText: '已停止',
      volumeLevel: 0
    })
  },

  // ===== 频率测试模式 =====

  // 初始化波形Canvas
  initWaveCanvas() {
    const query = wx.createSelectorQuery()
    query.select('#waveCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0]) {
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          const dpr = wx.getSystemInfoSync().pixelRatio
          canvas.width = res[0].width * dpr
          canvas.height = res[0].height * dpr
          ctx.scale(dpr, dpr)
          this.waveCanvas = canvas
          this.waveCtx = ctx
          this.waveWidth = res[0].width
          this.waveHeight = res[0].height
          this.drawWaveform(0)
        }
      })
  },

  // 绘制波形图
  drawWaveform(phase) {
    const ctx = this.waveCtx
    if (!ctx) return

    const width = this.waveWidth
    const height = this.waveHeight
    const midY = height / 2
    const amplitude = height * 0.38

    // 背景
    ctx.fillStyle = '#111'
    ctx.fillRect(0, 0, width, height)

    // 中线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.lineWidth = 1
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(0, midY)
    ctx.lineTo(width, midY)
    ctx.stroke()
    ctx.setLineDash([])

    // 波形
    const waveType = this.data.waveType
    const freq = this.data.testFrequency
    // 显示的周期数：低频少周期，高频多周期
    const cycles = Math.max(2, Math.min(8, Math.round(freq / 100)))

    ctx.strokeStyle = '#00ff00'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()

    for (let px = 0; px < width; px++) {
      const t = (px / width) * cycles * 2 * Math.PI + phase
      let y = 0

      switch (waveType) {
        case 'sine':
          y = Math.sin(t)
          break
        case 'square':
          y = Math.sin(t) >= 0 ? 1 : -1
          break
        case 'triangle':
          y = (2 / Math.PI) * Math.asin(Math.sin(t))
          break
        case 'sawtooth':
          const p = ((t / (2 * Math.PI)) % 1 + 1) % 1
          y = 2 * p - 1
          break
      }

      const screenY = midY - y * amplitude

      if (px === 0) {
        ctx.moveTo(px, screenY)
      } else {
        ctx.lineTo(px, screenY)
      }
    }

    ctx.stroke()

    // 频率标注
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
    ctx.font = '11px Courier New'
    ctx.textAlign = 'right'
    ctx.fillText(`${freq}Hz ${waveType}`, width - 8, height - 8)
  },

  // 波形动画
  startWaveAnimation() {
    let phase = 0
    const animate = () => {
      if (!this.data.isPlaying) return
      // 相位速度与频率成正比
      phase += this.data.testFrequency * 0.0003
      this.drawWaveform(phase)
      this.waveAnimFrame = this.waveCanvas.requestAnimationFrame(animate)
    }
    animate()
  },

  stopWaveAnimation() {
    if (this.waveAnimFrame) {
      if (this.waveCanvas) {
        this.waveCanvas.cancelAnimationFrame(this.waveAnimFrame)
      }
      this.waveAnimFrame = null
    }
    // 静态绘制
    this.drawWaveform(0)
  },

  switchFreqRange(e) {
    const range = e.currentTarget.dataset.range
    let freqMin, freqMax, testFrequency

    switch (range) {
      case 'low':
        freqMin = 20; freqMax = 200; testFrequency = 100; break
      case 'mid':
        freqMin = 200; freqMax = 2000; testFrequency = 440; break
      case 'high':
        freqMin = 2000; freqMax = 20000; testFrequency = 5000; break
      case 'full':
        freqMin = 20; freqMax = 20000; testFrequency = 440; break
    }

    const noteInfo = getNoteName(testFrequency)
    const testNoteName = noteInfo ? `${noteInfo.noteName}${noteInfo.octave}` : ''

    this.setData({
      freqRange: range,
      freqMin, freqMax,
      testFrequency,
      testNoteName,
      testSelectedNote: ''
    })

    if (this.data.isPlaying && this.oscillator) {
      this.oscillator.frequency.value = testFrequency
    }
    this.drawWaveform(0)
  },

  onFreqSliderChange(e) {
    const freq = e.detail.value
    const noteInfo = getNoteName(freq)
    const testNoteName = noteInfo ? `${noteInfo.noteName}${noteInfo.octave}` : ''

    this.setData({ testFrequency: freq, testNoteName, testSelectedNote: '' })

    if (this.data.isPlaying && this.oscillator) {
      this.oscillator.frequency.value = freq
    }
    if (!this.data.isPlaying) {
      this.drawWaveform(0)
    }
  },

  onFreqSliderChanging(e) {
    const freq = e.detail.value
    const noteInfo = getNoteName(freq)
    const testNoteName = noteInfo ? `${noteInfo.noteName}${noteInfo.octave}` : ''

    this.setData({ testFrequency: freq, testNoteName, testSelectedNote: '' })

    if (this.data.isPlaying && this.oscillator) {
      this.oscillator.frequency.value = freq
    }
  },

  selectOctave(e) {
    const octave = e.currentTarget.dataset.octave
    const presetNotes = generatePresetNotes(octave)
    this.setData({ testOctave: octave, presetNotes, testSelectedNote: '' })
  },

  selectPresetNote(e) {
    const note = e.currentTarget.dataset.note
    const freq = e.currentTarget.dataset.freq

    this.setData({ testFrequency: freq, testNoteName: note, testSelectedNote: note })

    if (this.data.isPlaying && this.oscillator) {
      this.oscillator.frequency.value = freq
    }
    if (!this.data.isPlaying) {
      this.drawWaveform(0)
    }
  },

  selectWave(e) {
    const wave = e.currentTarget.dataset.wave
    this.setData({ waveType: wave })

    if (this.data.isPlaying && this.oscillator) {
      this.oscillator.type = wave
    }
    if (!this.data.isPlaying) {
      this.drawWaveform(0)
    }
  },

  onVolumeChange(e) {
    const volume = e.detail.value
    this.setData({ volume })

    if (this.data.isPlaying && this.gainNode) {
      this.gainNode.gain.value = volume / 100 * 0.5
    }
  },

  togglePlay() {
    if (this.data.isPlaying) {
      this.stopFrequency()
    } else {
      this.playFrequency()
    }
  },

  playFrequency() {
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext

    this.oscillator = ctx.createOscillator()
    this.oscillator.type = this.data.waveType
    this.oscillator.frequency.value = this.data.testFrequency

    this.gainNode = ctx.createGain()
    this.gainNode.gain.value = this.data.volume / 100 * 0.5

    this.oscillator.connect(this.gainNode)
    this.gainNode.connect(ctx.destination)
    this.oscillator.start()

    this.setData({ isPlaying: true })
    this.startWaveAnimation()
  },

  stopFrequency() {
    if (this.oscillator) {
      try {
        this.oscillator.stop()
        this.oscillator.disconnect()
      } catch (e) {}
      this.oscillator = null
    }

    if (this.gainNode) {
      try {
        this.gainNode.disconnect()
      } catch (e) {}
      this.gainNode = null
    }

    this.setData({ isPlaying: false })
    this.stopWaveAnimation()
  }
})
