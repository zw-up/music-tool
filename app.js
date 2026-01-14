// app.js
App({
  onLaunch() {
    // 初始化音频上下文
    this.globalData.audioContext = wx.createWebAudioContext()
  },
  globalData: {
    audioContext: null,
    // 统计数据
    stats: {
      total: 0,
      correct: 0
    }
  }
})
