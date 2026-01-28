// pages/index/index.js

Page({
  data: {
    totalPractice: 0,
    overallAccuracy: 0,
    practiceMinutes: 0
  },

  onLoad() {
    this.loadStats()
  },

  onShow() {
    // 每次显示页面时刷新统计数据
    this.loadStats()
  },

  // 加载所有统计数据
  loadStats() {
    // 指板练习统计
    const fretboardStats = wx.getStorageSync('fretboardStats') || { total: 0, correct: 0 }
    // 节奏练习统计
    const rhythmStats = wx.getStorageSync('rhythmStats') || { total: 0, correct: 0 }
    // 五线谱练习统计
    const staffReadingStats = wx.getStorageSync('staffReadingStats') || { total: 0, correct: 0 }
    // 听音练习统计
    const earTrainingStats = wx.getStorageSync('earTrainingStats') || { total: 0, correct: 0 }
    // 节拍器练习时间
    const metronomePracticeTime = wx.getStorageSync('metronomePracticeTime') || 0

    // 计算总练习次数
    const totalPractice = fretboardStats.total + rhythmStats.total + staffReadingStats.total + earTrainingStats.total

    // 计算综合正确率
    const totalCorrect = fretboardStats.correct + rhythmStats.correct + staffReadingStats.correct + earTrainingStats.correct
    const overallAccuracy = totalPractice > 0 ? Math.round(totalCorrect / totalPractice * 100) : 0

    this.setData({
      totalPractice,
      overallAccuracy,
      practiceMinutes: metronomePracticeTime
    })
  },

  // 跳转到指板练习
  goToFretboard(e) {
    const mode = e.currentTarget.dataset.mode
    const showNotes = e.currentTarget.dataset.show
    let url = '/pages/fretboard/fretboard'
    if (mode === 'test') {
      url += '?mode=test'
    } else if (showNotes) {
      url += '?showNotes=true'
    }
    wx.navigateTo({ url })
  },

  // 跳转到节奏练习
  goToRhythm() {
    wx.navigateTo({ url: '/pages/rhythm/rhythm' })
  },

  // 跳转到节拍器
  goToMetronome() {
    wx.navigateTo({ url: '/pages/metronome/metronome' })
  },

  // 跳转到五线谱识谱
  goToStaffReading() {
    wx.navigateTo({ url: '/pages/staffreading/staffreading' })
  },

  // 跳转到钢琴听音
  goToEarTraining() {
    wx.navigateTo({ url: '/pages/eartraining/eartraining' })
  },

  // 跳转到频率分析
  goToSpectrum() {
    wx.navigateTo({ url: '/pages/spectrum/spectrum' })
  },

  // 跳转到调音器
  goToTuner() {
    wx.navigateTo({ url: '/pages/tuner/tuner' })
  },

  // 跳转到和弦查询 (敬请期待)
  goToChord() {
    wx.showToast({
      title: '敬请期待',
      icon: 'none'
    })
  },

  // 跳转到音程练习 (敬请期待)
  goToInterval() {
    wx.showToast({
      title: '敬请期待',
      icon: 'none'
    })
  }
})
