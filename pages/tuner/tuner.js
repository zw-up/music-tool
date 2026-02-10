// pages/tuner/tuner.js

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// 调弦模式配置
const TUNING_CONFIGS = {
  standard: {
    label: '标准',
    strings: [
      { string: '1弦', note: 'E4', freq: 329.63 },
      { string: '2弦', note: 'B3', freq: 246.94 },
      { string: '3弦', note: 'G3', freq: 196.00 },
      { string: '4弦', note: 'D3', freq: 146.83 },
      { string: '5弦', note: 'A2', freq: 110.00 },
      { string: '6弦', note: 'E2', freq: 82.41 }
    ]
  },
  dropD: {
    label: 'Drop D',
    strings: [
      { string: '1弦', note: 'E4', freq: 329.63 },
      { string: '2弦', note: 'B3', freq: 246.94 },
      { string: '3弦', note: 'G3', freq: 196.00 },
      { string: '4弦', note: 'D3', freq: 146.83 },
      { string: '5弦', note: 'A2', freq: 110.00 },
      { string: '6弦', note: 'D2', freq: 73.42 }
    ]
  },
  halfStepDown: {
    label: '降半音',
    strings: [
      { string: '1弦', note: 'D#4', freq: 311.13 },
      { string: '2弦', note: 'A#3', freq: 233.08 },
      { string: '3弦', note: 'F#3', freq: 185.00 },
      { string: '4弦', note: 'C#3', freq: 138.59 },
      { string: '5弦', note: 'G#2', freq: 103.83 },
      { string: '6弦', note: 'D#2', freq: 77.78 }
    ]
  },
  openG: {
    label: 'Open G',
    strings: [
      { string: '1弦', note: 'D4', freq: 293.66 },
      { string: '2弦', note: 'B3', freq: 246.94 },
      { string: '3弦', note: 'G3', freq: 196.00 },
      { string: '4弦', note: 'D3', freq: 146.83 },
      { string: '5弦', note: 'G2', freq: 98.00 },
      { string: '6弦', note: 'D2', freq: 73.42 }
    ]
  },
  ukulele: {
    label: '尤克里里',
    strings: [
      { string: '1弦', note: 'A4', freq: 440.00 },
      { string: '2弦', note: 'E4', freq: 329.63 },
      { string: '3弦', note: 'C4', freq: 261.63 },
      { string: '4弦', note: 'G4', freq: 392.00 }
    ]
  },
  bass: {
    label: '贝斯',
    strings: [
      { string: '1弦', note: 'G2', freq: 98.00 },
      { string: '2弦', note: 'D2', freq: 73.42 },
      { string: '3弦', note: 'A1', freq: 55.00 },
      { string: '4弦', note: 'E1', freq: 41.20 }
    ]
  }
}

// 根据A4频率重新计算所有弦的频率
function recalculateTuning(tuning, a4Freq) {
  const ratio = a4Freq / 440
  return {
    ...tuning,
    strings: tuning.strings.map(s => ({
      ...s,
      freq: Math.round(s.freq * ratio * 100) / 100
    }))
  }
}

// 自相关音高检测算法 (比FFT更适合乐器调音)
function autoCorrelate(buffer, sampleRate) {
  const SIZE = buffer.length
  let rms = 0

  // 计算RMS
  for (let i = 0; i < SIZE; i++) {
    rms += buffer[i] * buffer[i]
  }
  rms = Math.sqrt(rms / SIZE)

  // 音量太小则返回
  if (rms < 0.01) return { frequency: -1, volume: rms }

  // 自相关
  let r1 = 0, r2 = SIZE - 1
  const threshold = 0.2

  // 找到第一个过零点
  for (let i = 0; i < SIZE / 2; i++) {
    if (Math.abs(buffer[i]) < threshold) {
      r1 = i
      break
    }
  }

  // 找到最后一个过零点
  for (let i = 1; i < SIZE / 2; i++) {
    if (Math.abs(buffer[SIZE - i]) < threshold) {
      r2 = SIZE - i
      break
    }
  }

  const buf2 = buffer.slice(r1, r2)
  const c = new Float32Array(buf2.length)

  // 计算自相关
  for (let i = 0; i < buf2.length; i++) {
    let sum = 0
    for (let j = 0; j < buf2.length - i; j++) {
      sum += buf2[j] * buf2[j + i]
    }
    c[i] = sum
  }

  // 找到第一个峰值
  let d = 0
  while (c[d] > c[d + 1] && d < c.length - 1) d++

  let maxVal = -1
  let maxPos = -1
  for (let i = d; i < c.length; i++) {
    if (c[i] > maxVal) {
      maxVal = c[i]
      maxPos = i
    }
  }

  // 抛物线插值提高精度
  let T0 = maxPos
  if (maxPos > 0 && maxPos < c.length - 1) {
    const x1 = c[maxPos - 1]
    const x2 = c[maxPos]
    const x3 = c[maxPos + 1]
    const a = (x1 + x3 - 2 * x2) / 2
    const b = (x3 - x1) / 2
    if (a) T0 = maxPos - b / (2 * a)
  }

  const frequency = sampleRate / T0
  return { frequency, volume: rms }
}

// 根据频率获取最近的音符
function getNearestNote(frequency, a4Freq) {
  if (frequency < 20 || frequency > 5000) return null

  const semitones = 12 * Math.log2(frequency / a4Freq)
  const noteNum = Math.round(semitones) + 69
  const cents = Math.round((semitones - Math.round(semitones)) * 100)

  const noteName = NOTE_NAMES[((noteNum % 12) + 12) % 12]
  const octave = Math.floor(noteNum / 12) - 1

  // 计算该音符的标准频率
  const standardFreq = a4Freq * Math.pow(2, (noteNum - 69) / 12)

  return {
    note: noteName,
    octave,
    cents,
    standardFreq
  }
}

Page({
  data: {
    isListening: false,
    showSettings: false,
    a4Frequency: 440,
    tuningMode: 'standard',
    tuningModes: [
      { value: 'standard', label: '标准' },
      { value: 'dropD', label: 'Drop D' },
      { value: 'halfStepDown', label: '降半音' },
      { value: 'ukulele', label: '尤克里里' },
      { value: 'bass', label: '贝斯' }
    ],
    currentTuning: TUNING_CONFIGS.standard,
    currentString: -1,
    stringStatus: {},

    // 检测结果
    detectedNote: '',
    detectedOctave: '',
    frequency: '---',
    centsDisplay: '0',
    needleAngle: 0,
    tuneStatus: '',
    volumeLevel: 0,

    // 刻度配置
    scaleMarks: [
      { position: 0, label: '-50' },
      { position: 25, label: '-25' },
      { position: 50, label: '0', isCenter: true },
      { position: 75, label: '+25' },
      { position: 100, label: '+50' }
    ]
  },

  recorderManager: null,
  _recorderInitialized: false,

  onLoad() {
    this.updateTuningConfig()
    this._initRecorder()
  },

  onUnload() {
    this.stopListening()
    this.recorderManager = null
    this._recorderInitialized = false
  },

  // 初始化录音管理器（只执行一次）
  _initRecorder() {
    if (this._recorderInitialized) return

    this.recorderManager = wx.getRecorderManager()

    this.recorderManager.onFrameRecorded((res) => {
      if (this.data.isListening && res.frameBuffer) {
        this.processAudioFrame(res.frameBuffer)
      }
    })

    this.recorderManager.onError((err) => {
      console.error('录音错误:', err)
      // 只有在正在录音时才显示错误
      if (this.data.isListening) {
        this.setData({ isListening: false })
        wx.showToast({ title: '录音出错', icon: 'none' })
      }
    })

    this.recorderManager.onStop(() => {
      // 录音正常停止，不做额外处理
    })

    this._recorderInitialized = true
  },

  // 返回
  goBack() {
    wx.navigateBack()
  },

  // 切换设置面板
  toggleSettings() {
    this.setData({ showSettings: !this.data.showSettings })
  },

  // 调整A4频率
  decreaseA4() {
    const newFreq = Math.max(430, this.data.a4Frequency - 1)
    this.setData({ a4Frequency: newFreq }, () => {
      this.updateTuningConfig()
    })
  },

  increaseA4() {
    const newFreq = Math.min(450, this.data.a4Frequency + 1)
    this.setData({ a4Frequency: newFreq }, () => {
      this.updateTuningConfig()
    })
  },

  // 选择调弦模式
  selectTuningMode(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({ tuningMode: mode }, () => {
      this.updateTuningConfig()
    })
  },

  // 更新调弦配置
  updateTuningConfig() {
    const { tuningMode, a4Frequency } = this.data
    const baseTuning = TUNING_CONFIGS[tuningMode]
    const currentTuning = recalculateTuning(baseTuning, a4Frequency)
    this.setData({ currentTuning, stringStatus: {} })
  },

  // 选择目标弦
  selectString(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ currentString: index })
  },

  // 切换监听状态
  toggleListening() {
    if (this.data.isListening) {
      this.stopListening()
    } else {
      this.startListening()
    }
  },

  // 开始监听
  async startListening() {
    try {
      await wx.authorize({ scope: 'scope.record' })

      // 确保录音管理器已初始化
      if (!this._recorderInitialized) {
        this._initRecorder()
      }

      // 如果之前的录音还在，先停止
      if (this.recorderManager) {
        try {
          this.recorderManager.stop()
        } catch (e) {
          // 忽略停止时的错误（可能本来就没在录音）
        }
      }

      // 延迟一下再启动，确保上一次录音已完全停止
      setTimeout(() => {
        if (!this.data.isListening) return // 用户可能已取消

        this.recorderManager.start({
          duration: 600000,
          sampleRate: 44100,
          numberOfChannels: 1,
          encodeBitRate: 128000,
          format: 'pcm',
          frameSize: 1
        })
      }, 200)

      this.setData({ isListening: true })

    } catch (e) {
      console.error('启动监听失败:', e)
      this.setData({ isListening: false })
      wx.showToast({ title: '请授权麦克风权限', icon: 'none' })
    }
  },

  // 停止监听
  stopListening() {
    // 先设置状态，防止 onError 回调再显示错误
    this.setData({
      isListening: false,
      detectedNote: '',
      detectedOctave: '',
      frequency: '---',
      centsDisplay: '0',
      needleAngle: 0,
      tuneStatus: '',
      volumeLevel: 0
    })

    if (this.recorderManager) {
      try {
        this.recorderManager.stop()
      } catch (e) {
        // 忽略停止时的错误
      }
    }
  },

  // 处理音频帧
  processAudioFrame(frameBuffer) {
    if (!this.data.isListening) return

    const int16Array = new Int16Array(frameBuffer)
    const samples = new Float32Array(int16Array.length)

    for (let i = 0; i < int16Array.length; i++) {
      samples[i] = int16Array[i] / 32768
    }

    // 使用自相关算法检测音高
    const result = autoCorrelate(samples, 44100)

    // 更新音量指示
    const volumeLevel = Math.min(100, result.volume * 500)
    this.setData({ volumeLevel })

    if (result.frequency > 20 && result.frequency < 2000) {
      const noteInfo = getNearestNote(result.frequency, this.data.a4Frequency)

      if (noteInfo) {
        const cents = noteInfo.cents

        // 计算指针角度 (±50 cents 映射到 ±45度)
        const needleAngle = Math.max(-45, Math.min(45, cents * 0.9))

        // 判断调音状态
        let tuneStatus = ''
        if (Math.abs(cents) <= 5) {
          tuneStatus = 'in-tune'
        } else if (cents < 0) {
          tuneStatus = 'flat'
        } else {
          tuneStatus = 'sharp'
        }

        // 更新显示
        this.setData({
          detectedNote: noteInfo.note,
          detectedOctave: noteInfo.octave,
          frequency: Math.round(result.frequency),
          centsDisplay: (cents >= 0 ? '+' : '') + cents,
          needleAngle,
          tuneStatus
        })

        // 检查是否匹配当前选中的弦
        this.checkStringMatch(noteInfo, result.frequency)
      }
    }
  },

  // 检查是否匹配目标弦
  checkStringMatch(noteInfo, detectedFreq) {
    const { currentTuning, currentString, stringStatus } = this.data

    // 找到最接近的弦
    let closestString = -1
    let closestDiff = Infinity

    currentTuning.strings.forEach((s, index) => {
      const diff = Math.abs(detectedFreq - s.freq)
      // 在目标频率的10%范围内才算匹配
      if (diff < s.freq * 0.1 && diff < closestDiff) {
        closestDiff = diff
        closestString = index
      }
    })

    if (closestString >= 0) {
      // 计算音分差
      const targetFreq = currentTuning.strings[closestString].freq
      const cents = Math.round(1200 * Math.log2(detectedFreq / targetFreq))

      // 如果在±5音分内，标记为已调准
      if (Math.abs(cents) <= 5) {
        const newStatus = { ...stringStatus }
        newStatus[closestString] = 'in-tune'
        this.setData({
          stringStatus: newStatus,
          currentString: closestString
        })
      } else {
        this.setData({ currentString: closestString })
      }
    }
  }
})
