// pages/spectrum/spectrum.js

Page({
  data: {
    activeKey: '',
    loading: true
  },

  audioPool: {},
  audioIndex: {},
  loadedCount: 0,
  totalCount: 0,

  onLoad() {
    this.preloadAudio()
  },

  midiToFileNumber(midi) {
    return midi - 20
  },

  preloadAudio() {
    const midiStart = 48
    const midiEnd = 83
    this.totalCount = (midiEnd - midiStart + 1) * 2

    for (let midi = midiStart; midi <= midiEnd; midi++) {
      const fileNum = this.midiToFileNumber(midi)
      const src = `/piano/${fileNum}.mp3`

      this.audioPool[midi] = []
      this.audioIndex[midi] = 0

      for (let i = 0; i < 2; i++) {
        // 尝试使用 WebAudio 实现以降低延迟
        const audio = wx.createInnerAudioContext({
          useWebAudioImplement: true
        })
        audio.src = src
        audio.volume = 1.0
        audio.obeyMuteSwitch = false

        audio.onCanplay(() => {
          this.loadedCount++
          if (this.loadedCount >= this.totalCount) {
            this.setData({ loading: false })
          }
        })

        audio.onError(() => {
          this.loadedCount++
        })

        this.audioPool[midi].push(audio)
      }
    }

    setTimeout(() => {
      if (this.data.loading) {
        this.setData({ loading: false })
      }
    }, 3000)
  },

  playNote(e) {
    if (this.data.loading) return

    const { note, midi } = e.currentTarget.dataset
    const midiNum = parseInt(midi)

    // 先播放音频，再更新UI，减少感知延迟
    this.playPianoSound(midiNum)

    this.setData({ activeKey: note })
    setTimeout(() => {
      this.setData({ activeKey: '' })
    }, 300)
  },

  playPianoSound(midi) {
    const pool = this.audioPool[midi]
    if (!pool || pool.length === 0) return

    const index = this.audioIndex[midi]
    const audio = pool[index]
    this.audioIndex[midi] = (index + 1) % pool.length

    // 直接播放，不调用stop
    audio.seek(0)
    audio.play()
  },

  onUnload() {
    Object.values(this.audioPool).forEach(pool => {
      pool.forEach(audio => audio.destroy())
    })
    this.audioPool = {}
    this.audioIndex = {}
  }
})
