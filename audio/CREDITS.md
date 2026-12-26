# 环境音录音出处与许可

这里的环境音全部是**真实录音**（不是浏览器噪声合成），原始素材均采用
[CC0 1.0 公有领域贡献](https://creativecommons.org/publicdomain/zero/1.0/)，可用于个人或商业项目、可以剪辑和再分发。CC0 不要求署名，这里仍把录音者列出来。

| 选项 | 文件 | 原始录音 | 录音者 | 来源与许可 |
| --- | --- | --- | --- | --- |
| 雨夜 | `rain.ogg` / `rain.m4a` | Rain Slowly Passing TREATED LOOP_Edgewater_06192020 | speakwithanimals | [Freesound #525046](https://freesound.org/people/speakwithanimals/sounds/525046/)，CC0 |
| 炉火 | `fire.ogg` / `fire.m4a` | fireplace | martats | [Freesound #138018](https://freesound.org/people/martats/sounds/138018/)，CC0 |
| 海浪 | `waves.ogg` / `waves.m4a` | Waves at Baltic Sea shore | pulswelle | [Freesound #339517](https://freesound.org/people/pulswelle/sounds/339517/)，CC0 |
| 林间 | `forest.ogg` / `forest.m4a` | sfx_amb_forest_spring_afternoon-01 | bajko | [Freesound #385280](https://freesound.org/people/bajko/sounds/385280/)，CC0 |
| 咖啡馆 | `cafe.ogg` / `cafe.m4a` | People talking at cafe ambience | priesjensen | [Freesound #482990](https://freesound.org/people/priesjensen/sounds/482990/)，CC0 |
| 柔白 | `white.ogg` / `white.flac` | White Noise Fan | jaxonet | [Freesound #838459](https://freesound.org/people/jaxonet/sounds/838459/)，CC0 |

## 我们做了什么处理

- 前五段录音先取用了开源项目 LightRead 公开的 CC0 环境音素材与素材清单：
  [manifest.json](https://lightread-assets.jiangshu.ai/ambient/v1/manifest.json)、
  [ambient-sources.md](https://github.com/yzfly/LightRead/blob/3e279acbe5c01faa000fcacf215062b13a4e1fe2/docs/ambient-sources.md)。
  清单里每段都约 60 秒、约 -27 LUFS，并已核对 Freesound 原页的 CC0 许可。这里只用它们的 CC0 音频，没有使用其程序代码。
- `rain.ogg`、`fire.ogg`、`waves.ogg`、`forest.ogg`、`cafe.ogg`：把对应录音解码后取 54 秒，将尾部 6 秒与开头 6 秒做**等功率交叉淡化**，再从纯音频 PCM 重新编码为 Ogg Opus 96 kbps，得到更干净的 54 秒循环，响度约 -27 LUFS。`*.m4a` 是同一录音的原始 60 秒 AAC 回退文件，给不支持 Ogg Opus 的浏览器用。
- `white.ogg` / `white.flac`：取自 Freesound 的 CC0 录音《White Noise Fan》高质量转码预览，选取中间稳定的 29 秒，把尾部 2.8 秒与开头做等功率交叉淡化，响度校到约 -27 LUFS；主播放文件是 Ogg Opus 80 kbps 单声道，回退文件是无损 FLAC。它听起来是柔和的风扇 / 空气流动底噪，不是尖锐的白噪声发生器。
- 应用内由 `SOUND_MASTER_TRIM = 0.78` 再统一压低约 2 dB，默认音量为 45%，因此首次打开时很轻；想听清楚一点可以在设置里调高，或直接用设备音量。

## 文件格式

主文件是 Ogg Opus；Chrome、Edge、Firefox 及支持 Opus 的移动浏览器会优先播放它。其余浏览器回退到 AAC（`.m4a`）或 FLAC（仅柔白）。没有服务器端处理，也不会联网下载或上传任何音频。
