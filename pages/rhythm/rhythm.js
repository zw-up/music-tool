// pages/rhythm/rhythm.js

// 基础节奏型 - 与节拍器保持一致
const RHYTHM_PATTERNS = [
  {
    id: 'quarter',
    name: '四分音符',
    symbol: '♩',
    description: 'ta',
    beats: 1,
    subdivision: [
      { duration: 1, accent: 'strong' }
    ]
  },
  {
    id: 'eighth',
    name: '二八',
    symbol: '♫',
    description: 'ti-ti',
    beats: 1,
    subdivision: [
      { duration: 0.5, accent: 'strong' },
      { duration: 0.5, accent: 'weak' }
    ]
  },
  {
    id: 'sixteenth',
    name: '四十六',
    symbol: '♬♬',
    description: 'tika-tika',
    beats: 1,
    subdivision: [
      { duration: 0.25, accent: 'strong' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    id: 'eighth-sixteenth',
    name: '前八后十六',
    symbol: '♪♬',
    description: 'ti-tika',
    beats: 1,
    subdivision: [
      { duration: 0.5, accent: 'strong' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    id: 'sixteenth-eighth',
    name: '前十六后八',
    symbol: '♬♪',
    description: 'tika-ti',
    beats: 1,
    subdivision: [
      { duration: 0.25, accent: 'weak' },
      { duration: 0.25, accent: 'weak' },
      { duration: 0.5, accent: 'strong' }
    ]
  },
  {
    id: 'dotted-quarter',
    name: '大附点',
    symbol: '♩.♪',
    description: 'tam-ti',
    beats: 2,
    subdivision: [
      { duration: 1.5, accent: 'strong' },
      { duration: 0.5, accent: 'weak' }
    ]
  },
  {
    id: 'dotted-eighth',
    name: '小附点',
    symbol: '♪.♬',
    description: 'tim-ka',
    beats: 1,
    subdivision: [
      { duration: 0.75, accent: 'strong' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    id: 'syncopation-large',
    name: '大切分',
    symbol: '♪♩♪',
    description: 'ti-tam-ti',
    beats: 2,
    subdivision: [
      { duration: 0.5, accent: 'weak' },
      { duration: 1, accent: 'strong' },
      { duration: 0.5, accent: 'weak' }
    ]
  },
  {
    id: 'syncopation-small',
    name: '小切分',
    symbol: '♬♪♬',
    description: 'tika-ti-tika',
    beats: 1,
    subdivision: [
      { duration: 0.25, accent: 'weak' },
      { duration: 0.5, accent: 'strong' },
      { duration: 0.25, accent: 'weak' }
    ]
  },
  {
    id: 'triplet',
    name: '三连音',
    symbol: '③',
    description: 'tri-o-la',
    beats: 1,
    subdivision: [
      { duration: 0.333, accent: 'strong' },
      { duration: 0.333, accent: 'strong' },
      { duration: 0.334, accent: 'strong' }
    ]
  }
]

// 节拍强度配置
const BEAT_TYPES = {
  strong: { freq: 1800, volume: 1.0, duration: 0.15 },
  medium: { freq: 1200, volume: 0.7, duration: 0.12 },
  weak: { freq: 700, volume: 0.45, duration: 0.08 }
}

Page({
  data: {
    patterns: RHYTHM_PATTERNS,
    // 用户组合的节奏序列（每个元素是一个节奏型的id）
    rhythmSequence: [],
    totalBeats: 0,  // 总拍数
    isPlaying: false,
    bpm: 60,
    currentBeatIndex: -1,   // 当前播放到第几拍
    currentSubIndex: -1,    // 当前拍内的细分位置
    volume: 0.8,
    // 小节设置
    beatsPerMeasure: 4,     // 每小节拍数
    // 循环播放
    loopEnabled: true,
    showRhythmHelp: false,
    sequenceExpanded: false,
    // 收藏记录（不限数目）
    favoriteRecords: [],
    showFavoritePanel: false,
    // 最近练习记录（最近4条，自动保存）
    recentRecords: [],
    // 预览弹框
    showPreviewModal: false,
    previewRecord: null,
    previewPatterns: [],  // 预览的节奏型详情列表
    previewSource: ''     // 来源：'recent' 或 'favorite'
  },

  onLoad() {
    this.audioContext = wx.createWebAudioContext()
    this.loadFavorites()
    this.loadRecentRecords()
  },

  onUnload() {
    // 离开页面时保存当前配置到最近练习
    this.autoSaveToRecent()
    this.stopRhythm()
  },

  onHide() {
    // 页面隐藏时保存当前配置到最近练习
    this.autoSaveToRecent()
    this.stopRhythm()
  },

  // 计算总拍数
  _calcTotalBeats(rhythmSequence) {
    let total = 0
    rhythmSequence.forEach(patternId => {
      const pattern = this.data.patterns.find(p => p.id === patternId)
      if (pattern) {
        total += pattern.beats || 1
      }
    })
    return total
  },

  // 添加节奏型到序列
  addPattern(e) {
    const index = e.currentTarget.dataset.index
    const pattern = this.data.patterns[index]
    const rhythmSequence = [...this.data.rhythmSequence, pattern.id]
    const totalBeats = this._calcTotalBeats(rhythmSequence)
    this.setData({ rhythmSequence, totalBeats })
  },

  // 移除序列中的某个节奏型
  removePattern(e) {
    const index = e.currentTarget.dataset.index
    const rhythmSequence = [...this.data.rhythmSequence]
    rhythmSequence.splice(index, 1)
    const totalBeats = this._calcTotalBeats(rhythmSequence)
    this.setData({ rhythmSequence, totalBeats })
  },

  // 清空序列
  clearSequence() {
    // 清空前先保存到最近练习
    this.autoSaveToRecent()
    this.stopRhythm()
    this.setData({ rhythmSequence: [], totalBeats: 0, sequenceExpanded: false })
  },

  // 播放/停止
  togglePlay() {
    if (this.data.isPlaying) {
      this.stopRhythm()
    } else {
      this.startRhythm()
    }
  },

  // 开始播放
  startRhythm() {
    if (this.data.rhythmSequence.length === 0) {
      wx.showToast({ title: '请先添加节奏型', icon: 'none' })
      return
    }

    // 开始播放时自动保存到最近练习
    this.autoSaveToRecent()

    // 确保音频上下文已激活
    if (!this.audioContext) {
      this.audioContext = wx.createWebAudioContext()
    }

    const ctx = this.audioContext
    try {
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        ctx.resume()
      }
    } catch (e) {
      console.error('音频上下文激活失败', e)
    }

    this._currentBeatIndex = 0
    this._currentSubIndex = 0
    this.setData({
      isPlaying: true,
      currentBeatIndex: 0,
      currentSubIndex: 0
    })

    this.playNextNote()
  },

  // 停止播放
  stopRhythm() {
    this.setData({
      isPlaying: false,
      currentBeatIndex: -1,
      currentSubIndex: -1
    })
    if (this.beatTimer) {
      clearTimeout(this.beatTimer)
      this.beatTimer = null
    }
  },

  // 播放下一个音符
  playNextNote() {
    if (!this.data.isPlaying) return

    const { rhythmSequence, patterns, bpm, loopEnabled } = this.data

    // 获取当前节奏型
    const currentPatternId = rhythmSequence[this._currentBeatIndex]
    const currentPattern = patterns.find(p => p.id === currentPatternId)

    if (!currentPattern) {
      this.stopRhythm()
      return
    }

    const subdivision = currentPattern.subdivision
    const subNote = subdivision[this._currentSubIndex]

    // 更新UI
    this.setData({
      currentBeatIndex: this._currentBeatIndex,
      currentSubIndex: this._currentSubIndex
    })

    // 播放声音
    this.playClick(subNote.accent)

    // 计算下一个音符
    this._currentSubIndex++
    if (this._currentSubIndex >= subdivision.length) {
      this._currentSubIndex = 0
      this._currentBeatIndex++

      if (this._currentBeatIndex >= rhythmSequence.length) {
        if (loopEnabled) {
          this._currentBeatIndex = 0
        } else {
          this.stopRhythm()
          return
        }
      }
    }

    // 计算时间间隔
    const beatDuration = 60000 / bpm
    const interval = beatDuration * subNote.duration

    this.beatTimer = setTimeout(() => this.playNextNote(), interval)
  },

  // 播放点击声
  playClick(beatType = 'weak') {
    try {
      if (!this.audioContext) {
        this.audioContext = wx.createWebAudioContext()
      }

      const ctx = this.audioContext
      if (ctx.resume) {
        ctx.resume()
      }

      const now = ctx.currentTime
      const masterVolume = this.data.volume
      const typeConfig = BEAT_TYPES[beatType]
      const duration = typeConfig.duration || 0.1

      // 主振荡器
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(typeConfig.freq, now)

      const volume = typeConfig.volume * masterVolume * 10
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(volume, now + 0.003)
      gain.gain.setValueAtTime(volume, now + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      // 添加高频泛音
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(typeConfig.freq * 2, now)
      gain2.gain.setValueAtTime(0, now)
      gain2.gain.linearRampToValueAtTime(volume * 0.5, now + 0.003)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.6)

      // 连接并播放
      osc.connect(gain)
      osc2.connect(gain2)
      gain.connect(ctx.destination)
      gain2.connect(ctx.destination)

      osc.start(now)
      osc2.start(now)
      osc.stop(now + duration + 0.01)
      osc2.stop(now + duration + 0.01)
    } catch (e) {
      console.error('playClick 错误:', e)
    }
  },

  // 调整BPM
  adjustBpm(e) {
    const action = e.currentTarget.dataset.action
    let bpm = this.data.bpm
    if (action === 'increase') {
      bpm = Math.min(240, bpm + 5)
    } else {
      bpm = Math.max(30, bpm - 5)
    }
    this.setData({ bpm })
  },

  // 微调BPM
  fineTuneBpm(e) {
    const action = e.currentTarget.dataset.action
    let bpm = this.data.bpm
    if (action === 'increase') {
      bpm = Math.min(240, bpm + 1)
    } else {
      bpm = Math.max(30, bpm - 1)
    }
    this.setData({ bpm })
  },

  // 切换循环
  toggleLoop() {
    this.setData({ loopEnabled: !this.data.loopEnabled })
  },

  // 切换序列展开/收起
  toggleSequenceExpand() {
    this.setData({ sequenceExpanded: !this.data.sequenceExpanded })
  },

  // 音量调整
  onVolumeChange(e) {
    this.setData({ volume: e.detail.value / 100 })
  },

  // 显示节奏型帮助
  showRhythmHelpModal() {
    this.setData({ showRhythmHelp: true })
  },

  // 关闭节奏型帮助
  closeRhythmHelp() {
    this.setData({ showRhythmHelp: false })
  },

  // 返回首页
  goBack() {
    this.stopRhythm()
    wx.navigateBack()
  },

  // 加载收藏记录
  loadFavorites() {
    const favoriteRecords = wx.getStorageSync('rhythmFavorites') || []
    this.setData({ favoriteRecords })
  },

  // 加载最近练习记录
  loadRecentRecords() {
    const recentRecords = wx.getStorageSync('rhythmRecent') || []
    this.setData({ recentRecords })
  },

  // 自动保存到最近练习（切换模式时调用）
  autoSaveToRecent() {
    if (this.data.rhythmSequence.length === 0) return

    const { rhythmSequence, bpm, patterns } = this.data

    // 生成记录摘要
    const symbols = rhythmSequence.slice(0, 4).map(id => {
      const p = patterns.find(pat => pat.id === id)
      return p ? p.symbol : ''
    }).join(' ')
    const summary = rhythmSequence.length > 4 ? symbols + '...' : symbols

    const record = {
      id: Date.now(),
      sequence: [...rhythmSequence],
      bpm: bpm,
      summary: summary,
      totalBeats: this.data.totalBeats,
      count: rhythmSequence.length
    }

    let recentRecords = wx.getStorageSync('rhythmRecent') || []

    // 检查是否已存在相同的序列
    const existIndex = recentRecords.findIndex(r =>
      JSON.stringify(r.sequence) === JSON.stringify(rhythmSequence)
    )

    if (existIndex >= 0) {
      // 已存在，移到最前面
      recentRecords.splice(existIndex, 1)
    }

    // 添加到最前面
    recentRecords.unshift(record)

    // 只保留最近4条
    recentRecords = recentRecords.slice(0, 4)

    wx.setStorageSync('rhythmRecent', recentRecords)
    this.setData({ recentRecords })
  },

  // 保存当前序列到收藏（不限数目）
  saveToFavorites() {
    if (this.data.rhythmSequence.length === 0) {
      wx.showToast({ title: '请先添加节奏型', icon: 'none' })
      return
    }

    const { rhythmSequence, bpm, patterns } = this.data

    // 生成记录摘要
    const symbols = rhythmSequence.slice(0, 4).map(id => {
      const p = patterns.find(pat => pat.id === id)
      return p ? p.symbol : ''
    }).join(' ')
    const summary = rhythmSequence.length > 4 ? symbols + '...' : symbols

    const record = {
      id: Date.now(),
      sequence: [...rhythmSequence],
      bpm: bpm,
      summary: summary,
      totalBeats: this.data.totalBeats,
      count: rhythmSequence.length,
      createTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    }

    let favoriteRecords = wx.getStorageSync('rhythmFavorites') || []

    // 检查是否已存在相同的序列
    const existIndex = favoriteRecords.findIndex(r =>
      JSON.stringify(r.sequence) === JSON.stringify(rhythmSequence)
    )

    if (existIndex >= 0) {
      wx.showToast({ title: '已在收藏中', icon: 'none' })
      return
    }

    // 添加到最前面（不限数目）
    favoriteRecords.unshift(record)

    wx.setStorageSync('rhythmFavorites', favoriteRecords)
    this.setData({ favoriteRecords })
    wx.showToast({ title: '已收藏', icon: 'success' })
  },

  // 切换收藏面板显示
  toggleFavoritePanel() {
    this.setData({ showFavoritePanel: !this.data.showFavoritePanel })
  },

  // 加载收藏记录 - 显示预览弹框
  loadFavoriteRecord(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.favoriteRecords.find(r => r.id === id)
    if (record) {
      this.showPreview(record, 'favorite')
    }
  },

  // 删除收藏记录
  deleteFavoriteRecord(e) {
    const id = e.currentTarget.dataset.id
    let favoriteRecords = this.data.favoriteRecords.filter(r => r.id !== id)
    wx.setStorageSync('rhythmFavorites', favoriteRecords)
    // 如果收藏夹已空，自动关闭面板
    const showFavoritePanel = favoriteRecords.length > 0 ? this.data.showFavoritePanel : false
    this.setData({ favoriteRecords, showFavoritePanel })
    wx.showToast({ title: '已删除', icon: 'success' })
  },

  // 从最近练习加载 - 显示预览弹框
  loadRecentRecord(e) {
    const id = e.currentTarget.dataset.id
    const record = this.data.recentRecords.find(r => r.id === id)
    if (record) {
      this.showPreview(record, 'recent')
    }
  },

  // 显示预览弹框
  showPreview(record, source) {
    // 获取节奏型详情列表
    const previewPatterns = record.sequence.map(patternId => {
      return this.data.patterns.find(p => p.id === patternId)
    }).filter(p => p)

    this.setData({
      showPreviewModal: true,
      previewRecord: record,
      previewPatterns: previewPatterns,
      previewSource: source
    })
  },

  // 关闭预览弹框
  closePreviewModal() {
    this.setData({
      showPreviewModal: false,
      previewRecord: null,
      previewPatterns: [],
      previewSource: ''
    })
  },

  // 确认加载预览的节奏序列
  confirmLoadPreview() {
    const record = this.data.previewRecord
    if (record) {
      // 先保存当前配置到最近练习
      if (this.data.previewSource === 'favorite') {
        this.autoSaveToRecent()
      }

      this.stopRhythm()
      const totalBeats = this._calcTotalBeats(record.sequence)
      this.setData({
        rhythmSequence: [...record.sequence],
        bpm: record.bpm,
        totalBeats,
        showPreviewModal: false,
        showFavoritePanel: false,
        previewRecord: null,
        previewPatterns: [],
        previewSource: ''
      })
      wx.showToast({ title: '已加载', icon: 'success' })
    }
  },

  // 删除最近练习记录
  deleteRecentRecord(e) {
    const id = e.currentTarget.dataset.id
    let recentRecords = this.data.recentRecords.filter(r => r.id !== id)
    wx.setStorageSync('rhythmRecent', recentRecords)
    this.setData({ recentRecords })
    wx.showToast({ title: '已删除', icon: 'success' })
  }
})
