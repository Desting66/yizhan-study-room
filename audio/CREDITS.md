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

## 最新音频版本与处理

当前 `audio/` 里的成品全部由用户转交的 **`修音12.26.zip`** 重新制作。该包内每个选项都有两种文件：PCM 16-bit / 48 kHz 的 WAV，以及解码后 PCM 与 WAV **逐字节一致**的 ALAC `.m4a`。网站使用 WAV 作为编码源。前五段的原始录音与 CC0 来源仍是上表列出的 Freesound 录音（制作过程中参考过 LightRead 的 [CC0 环境音素材清单](https://lightread-assets.jiangshu.ai/ambient/v1/manifest.json)）；柔白的原始录音是 jaxonet 的《White Noise Fan》。

- `rain.ogg`、`fire.ogg`、`waves.ogg`、`forest.ogg`、`cafe.ogg`：由修音版 WAV 取 54 秒；把第 54–59.8 秒的尾部与最前面 5.8 秒做**等功率交叉淡化**，再从 float PCM 编码成 Ogg Opus VBR 约 128 kbps 立体声，响度约 -27 LUFS（雨夜约 -26.3）。`*.m4a` 现在也是从新 WAV 的同一条交叉淡化循环重新编码的 AAC 约 160 kbps 回退，不再是更早的 60 秒旧版。
- `white.ogg` / `white.flac`：由修音版单声道 WAV 选取 1.0–32.8 秒，把尾部 2.8 秒与开头做等功率交叉淡化，并整体提升 16.9 dB 到约 -27 LUFS；主播放文件为 Ogg Opus VBR 约 96 kbps 单声道，回退为 16-bit 无损 FLAC。它应该像柔和的风扇 / 空气流动底噪。
- 应用内仍由 `SOUND_MASTER_TRIM = 0.78` 再统一压低约 2 dB，默认音量为 45%，因此首次打开时很轻；想听清楚一点可以在设置里调高，或直接用设备音量。
- 音频 URL 带 `?v=1226-repaired`，避免浏览器继续播放缓存里的上一版。

## 文件格式

主文件是 Ogg Opus；Chrome、Edge、Firefox 及支持 Opus 的移动浏览器会优先播放它。其余浏览器回退到 AAC（`.m4a`）或 FLAC（仅柔白）。没有服务器端处理，也不会联网下载或上传任何音频。更早的原始压缩素材来源与处理历史仍可在本仓库提交记录中查看。
