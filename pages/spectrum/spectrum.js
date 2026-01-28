// pages/spectrum/spectrum.js

// 音符频率对照表 (A4 = 440Hz)
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// 计算音符的标准频率
function getNoteFrequency(noteName, octave) {
  const noteIndex = NOTE_NAMES.indexOf(noteName)
  if (noteIndex === -1) return 0

  // MIDI note number: C4 = 60, A4 = 69
  const midiNote = (octave + 1) * 12 + noteIndex
  // A4 (MIDI 69) = 440Hz
  return 440 * Math.pow(2, (midiNote - 69) / 12)
}

// 根据频率获取音符信息
function getNoteName(frequency) {
  if (frequency < 20 || frequency > 20000) return null

  // 计算相对于A4(440Hz)的半音数
  const semitones = 12 * Math.log2(frequency / 440)
  const noteNum = Math.round(semitones) + 69 // MIDI note number (A4 = 69)

  const noteName = NOTE_NAMES[noteNum % 12]
  const octave = Math.floor(noteNum / 12) - 1
  const cents = Math.round((semitones - Math.round(semitones)) * 100)

  let octaveText = ''
  if (octave <= 2) octaveText = '倍低音'
  else if (octave === 3) octaveText = '低音'
  else if (octave === 4) octaveText = '中音'
  else if (octave === 5) octaveText = '高音'
  else octaveText = '倍高音'

  return { noteName, octave, octaveText, cents }
}

// 计算两个频率之间的音分差
function getCentsDifference(actualFreq, targetFreq) {
  if (actualFreq <= 0 || targetFreq <= 0) return 0
  return Math.round(1200 * Math.log2(actualFreq / targetFreq))
}

// 简单的FFT实现
function fft(real, imag) {
  const n = real.length
  if (n <= 1) return

  // Bit reversal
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

  // FFT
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

// 计算频谱幅度
function getSpectrum(samples, sampleRate) {
  // 确保是2的幂
  let fftSize = 1
  while (fftSize < samples.length) fftSize <<= 1
  if (fftSize > samples.length) fftSize >>= 1
  fftSize = Math.min(fftSize, 2048)

  const real = new Float32Array(fftSize)
  const imag = new Float32Array(fftSize)

  // 应用汉宁窗
  for (let i = 0; i < fftSize; i++) {
    const window = 0.5 * (1 - Math.cos(2 * Math.PI * i / (fftSize - 1)))
    real[i] = (samples[i] || 0) * window
    imag[i] = 0
  }

  fft(real, imag)

  // 计算幅度谱 (只取前半部分)
  const spectrum = new Float32Array(fftSize / 2)
  for (let i = 0; i < fftSize / 2; i++) {
    const magnitude = Math.sqrt(real[i] * real[i] + imag[i] * imag[i])
    // 转换为dB
    spectrum[i] = 20 * Math.log10(magnitude / fftSize + 1e-10)
  }

  // 找到主频率
  let maxMag = -Infinity
  let maxIndex = 0
  // 只在人耳可听范围内搜索 (约20Hz - 4000Hz对应的bin)
  const minBin = Math.floor(20 * fftSize / sampleRate)
  const maxBin = Math.min(Math.floor(4000 * fftSize / sampleRate), fftSize / 2)

  for (let i = minBin; i < maxBin; i++) {
    if (spectrum[i] > maxMag) {
      maxMag = spectrum[i]
      maxIndex = i
    }
  }

  const dominantFrequency = maxIndex * sampleRate / fftSize

  return {
    spectrum,
    dominantFrequency,
    fftSize,
    sampleRate
  }
}

Page({
  data: {
    mode: 'free', // 'free' 或 'test'
    isRecording: false,
    frequency: '---',
    noteName: '',
    octaveText: '',
    cents: 0,
    statusText: '点击下方按钮开始分析',

    // 音高测试模式
    noteList: ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'],
    octaveList: [3, 4, 5],
    targetNote: 'A',
    targetOctave: 4,
    targetFrequency: 440,
    diffCents: 0,
    meterPosition: 50,
    targetLinePosition: 0,
    absDiffCents: 0
  },

  spectrumCanvas: null,
  spectrumCtx: null,
  waveformCanvas: null,
  waveformCtx: null,
  audioContext: null,
  analyser: null,
  sourceNode: null,
  animationId: null,

  onLoad() {
    this.initCanvas()
    this.updateTargetFrequency()
  },

  onUnload() {
    this.stopRecording()
  },

  // 切换模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({ mode })
  },

  // 选择目标音名
  selectNote(e) {
    const targetNote = e.currentTarget.dataset.note
    this.setData({ targetNote }, () => {
      this.updateTargetFrequency()
    })
  },

  // 选择目标八度
  selectOctave(e) {
    const targetOctave = parseInt(e.currentTarget.dataset.octave)
    this.setData({ targetOctave }, () => {
      this.updateTargetFrequency()
    })
  },

  // 更新目标频率
  updateTargetFrequency() {
    const { targetNote, targetOctave } = this.data
    const targetFrequency = getNoteFrequency(targetNote, targetOctave)

    // 计算目标频率在频谱图上的位置 (0-8000Hz映射到0-100%)
    const targetLinePosition = Math.min(100, (targetFrequency / 8000) * 100)

    this.setData({
      targetFrequency: Math.round(targetFrequency * 100) / 100,
      targetLinePosition
    })
  },

  // 初始化Canvas
  async initCanvas() {
    const query = wx.createSelectorQuery()

    // 获取频谱Canvas
    query.select('#spectrumCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0]) {
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          const dpr = wx.getSystemInfoSync().pixelRatio
          canvas.width = res[0].width * dpr
          canvas.height = res[0].height * dpr
          ctx.scale(dpr, dpr)
          this.spectrumCanvas = canvas
          this.spectrumCtx = ctx
          this.canvasWidth = res[0].width
          this.canvasHeight = res[0].height
          this.drawEmptySpectrum()
        }
      })

    // 获取波形Canvas
    const query2 = wx.createSelectorQuery()
    query2.select('#waveformCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0]) {
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          const dpr = wx.getSystemInfoSync().pixelRatio
          canvas.width = res[0].width * dpr
          canvas.height = res[0].height * dpr
          ctx.scale(dpr, dpr)
          this.waveformCanvas = canvas
          this.waveformCtx = ctx
          this.waveformWidth = res[0].width
          this.waveformHeight = res[0].height
          this.drawEmptyWaveform()
        }
      })
  },

  // 绘制空频谱图
  drawEmptySpectrum() {
    const ctx = this.spectrumCtx
    if (!ctx) return

    const width = this.canvasWidth
    const height = this.canvasHeight

    // 背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
    ctx.fillRect(0, 0, width, height)

    // 网格线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.lineWidth = 1

    // 水平线 (响度刻度)
    for (let i = 0; i <= 4; i++) {
      const y = (height / 4) * i
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // 垂直线 (频率刻度)
    for (let i = 0; i <= 5; i++) {
      const x = (width / 5) * i
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
  },

  // 绘制空波形图
  drawEmptyWaveform() {
    const ctx = this.waveformCtx
    if (!ctx) return

    const width = this.waveformWidth
    const height = this.waveformHeight

    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
    ctx.fillRect(0, 0, width, height)

    // 中线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
    ctx.beginPath()
    ctx.moveTo(0, height / 2)
    ctx.lineTo(width, height / 2)
    ctx.stroke()
  },

  // 切换录音状态
  toggleRecording() {
    if (this.data.isRecording) {
      this.stopRecording()
    } else {
      this.startRecording()
    }
  },

  // 开始录音和分析
  async startRecording() {
    try {
      // 请求麦克风权限
      await wx.authorize({ scope: 'scope.record' })
      this.useRecorderManager()
    } catch (e) {
      console.error('启动录音失败:', e)
      wx.showToast({ title: '请授权麦克风权限', icon: 'none' })
    }
  },

  // 使用小程序录音管理器
  useRecorderManager() {
    this.recorderManager = wx.getRecorderManager()

    this.recorderManager.onStart(() => {
      console.log('录音开始')
      this.setData({ statusText: '正在采集音频...' })
    })

    this.recorderManager.onFrameRecorded((res) => {
      if (res.frameBuffer) {
        this.processAudioFrame(res.frameBuffer)
      }
    })

    this.recorderManager.onError((err) => {
      console.error('录音错误:', err)
      this.setData({
        statusText: '录音出错: ' + err.errMsg,
        isRecording: false
      })
    })

    // 开始录音
    this.recorderManager.start({
      duration: 600000, // 10分钟
      sampleRate: 44100,
      numberOfChannels: 1,
      encodeBitRate: 128000,
      format: 'pcm',
      frameSize: 1 // 每1KB触发一次onFrameRecorded
    })

    this.setData({
      isRecording: true,
      statusText: '正在分析...'
    })
  },

  // 处理音频帧
  processAudioFrame(frameBuffer) {
    if (!this.data.isRecording) return

    // 将ArrayBuffer转换为Int16Array
    const int16Array = new Int16Array(frameBuffer)

    // 转换为浮点数 (-1 到 1)
    const samples = new Float32Array(int16Array.length)
    for (let i = 0; i < int16Array.length; i++) {
      samples[i] = int16Array[i] / 32768
    }

    // 计算频谱
    const result = getSpectrum(samples, 44100)

    // 更新显示
    if (result.dominantFrequency > 20 && result.dominantFrequency < 20000) {
      const noteInfo = getNoteName(result.dominantFrequency)
      const actualFreq = Math.round(result.dominantFrequency)

      if (this.data.mode === 'test') {
        // 音高测试模式 - 计算与目标的偏差
        const diffCents = getCentsDifference(result.dominantFrequency, this.data.targetFrequency)
        const absDiffCents = Math.abs(diffCents)

        // 计算仪表位置 (±50 cents 映射到 0-100%)
        const meterPosition = Math.max(0, Math.min(100, 50 + diffCents))

        this.setData({
          frequency: actualFreq,
          diffCents,
          absDiffCents,
          meterPosition,
          statusText: '正在分析...'
        })
      } else {
        // 自由分析模式
        this.setData({
          frequency: actualFreq,
          noteName: noteInfo ? noteInfo.noteName : '',
          octaveText: noteInfo ? noteInfo.octaveText : '',
          cents: noteInfo ? noteInfo.cents : 0,
          statusText: '正在分析...'
        })
      }
    }

    // 绘制频谱图
    this.drawSpectrum(result.spectrum, result.sampleRate, result.fftSize)

    // 绘制波形图
    this.drawWaveform(samples)
  },

  // 绘制频谱图
  drawSpectrum(spectrum, sampleRate, fftSize) {
    const ctx = this.spectrumCtx
    if (!ctx) return

    const width = this.canvasWidth
    const height = this.canvasHeight

    // 清除背景
    ctx.fillStyle = 'rgba(26, 26, 46, 0.3)'
    ctx.fillRect(0, 0, width, height)

    // 绘制网格
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.lineWidth = 0.5

    for (let i = 0; i <= 4; i++) {
      const y = (height / 4) * i
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    for (let i = 0; i <= 5; i++) {
      const x = (width / 5) * i
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }

    // 绘制频谱条
    const barCount = Math.min(spectrum.length, 256)
    const barWidth = width / barCount

    // 创建渐变
    const gradient = ctx.createLinearGradient(0, height, 0, 0)
    gradient.addColorStop(0, '#43e97b')
    gradient.addColorStop(0.5, '#ffd93d')
    gradient.addColorStop(1, '#ff6b6b')

    ctx.fillStyle = gradient

    for (let i = 0; i < barCount; i++) {
      // 使用对数刻度映射频率
      const freqRatio = i / barCount
      const spectrumIndex = Math.floor(freqRatio * spectrum.length)

      // 归一化到0-1范围 (假设范围是-100dB到0dB)
      const normalizedValue = Math.max(0, (spectrum[spectrumIndex] + 100) / 100)
      const barHeight = normalizedValue * height

      ctx.fillRect(
        i * barWidth,
        height - barHeight,
        barWidth - 1,
        barHeight
      )
    }

    // 绘制峰值线
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1
    ctx.beginPath()

    for (let i = 0; i < barCount; i++) {
      const freqRatio = i / barCount
      const spectrumIndex = Math.floor(freqRatio * spectrum.length)
      const normalizedValue = Math.max(0, (spectrum[spectrumIndex] + 100) / 100)
      const y = height - normalizedValue * height

      if (i === 0) {
        ctx.moveTo(i * barWidth + barWidth / 2, y)
      } else {
        ctx.lineTo(i * barWidth + barWidth / 2, y)
      }
    }
    ctx.stroke()

    // 在测试模式下绘制目标频率线
    if (this.data.mode === 'test') {
      const targetFreq = this.data.targetFrequency
      const targetX = (targetFreq / 8000) * width

      ctx.strokeStyle = '#ffd93d'
      ctx.lineWidth = 2
      ctx.setLineDash([5, 3])
      ctx.beginPath()
      ctx.moveTo(targetX, 0)
      ctx.lineTo(targetX, height)
      ctx.stroke()
      ctx.setLineDash([])
    }
  },

  // 绘制波形图
  drawWaveform(samples) {
    const ctx = this.waveformCtx
    if (!ctx) return

    const width = this.waveformWidth
    const height = this.waveformHeight

    // 清除
    ctx.fillStyle = 'rgba(26, 26, 46, 0.5)'
    ctx.fillRect(0, 0, width, height)

    // 中线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
    ctx.beginPath()
    ctx.moveTo(0, height / 2)
    ctx.lineTo(width, height / 2)
    ctx.stroke()

    // 绘制波形
    ctx.strokeStyle = '#43e97b'
    ctx.lineWidth = 1
    ctx.beginPath()

    const step = Math.max(1, Math.floor(samples.length / width))

    for (let i = 0; i < width; i++) {
      const sampleIndex = i * step
      const sample = samples[sampleIndex] || 0
      const y = (1 - sample) * height / 2

      if (i === 0) {
        ctx.moveTo(i, y)
      } else {
        ctx.lineTo(i, y)
      }
    }

    ctx.stroke()
  },

  // 停止录音
  stopRecording() {
    if (this.recorderManager) {
      this.recorderManager.stop()
    }

    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }

    if (this.audioContext) {
      this.audioContext.close()
      this.audioContext = null
    }

    this.setData({
      isRecording: false,
      statusText: '分析已停止',
      frequency: '---',
      noteName: '',
      octaveText: '',
      cents: 0,
      diffCents: 0,
      meterPosition: 50
    })

    // 重置画布
    this.drawEmptySpectrum()
    this.drawEmptyWaveform()
  },

  // 返回
  goBack() {
    wx.navigateBack()
  }
})
