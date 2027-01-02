# Changelog

All notable user-visible changes to Clipey are documented here.

## 1.17.1 (2027-01-02)

Clipey 1.17.1 only corrects what was wrong in 1.17.0.

### Fixed

- **Auto Clip and captions:** Correcting the spelling of a word keeps the cuts Auto Clip found, during the search and after it. Only a part where the timing of the speech changed is offered for a new search. Undo brings back the word and the cuts together.
- **Auto Clip and captions:** When your AI provider stops answering, Auto Clip stops asking sooner, so fewer requests are spent.
- **Auto Clip and captions:** Cuts with the same score are spread over the recording instead of gathering in one part of it.
- **Auto Clip and captions:** Translated captions read as one speech: a sentence that is split between two lines is translated as one sentence.
- **Auto Clip and captions:** When the AI model of your own computer is off or fails, Clipey says so, instead of telling you to check the connection.
- **Editor:** Play, Pause and a jump made while a video is still loading are no longer lost, and the picture no longer starts ahead of the sound.
- **Editor:** The counter graphic writes numbers in the language that is on the screen. Before, with no language chosen, it could write 12,500 in a Portuguese app.
- **Editor:** Clipey no longer stops responding while a network drive that holds a video is away, also when an export fails because of it.
- **Editor:** A look made only of a colour table no longer erases the colour you had set on the clip.
- **Editor:** Asking for a file twice in a row opens one file window instead of two.
- **Editor:** When a link cannot be imported because the project was not created, Clipey says so instead of doing nothing.
- **Editor:** A 4K video that ends with a thin blinking cursor is no longer reported as frozen at the end.
- **Editor:** Removing a media no longer leaves the preview empty while another video is there, and when nothing is left the button goes back to Play.
- **Account and AI presenter:** When the AI presenter is not available, Clipey says so before it sends your photo and your voice.
- **Account and AI presenter:** With a coupon, the price of the next charge is no longer shown as the price of every month.
- **Account and AI presenter:** Leaving Clipey on all devices while signed out now asks you to sign in first.
- **Account and AI presenter:** An extra account that you have just paid for is not offered for sale again while the payment is being confirmed.
- **Account and AI presenter:** When Clipey cannot write in its folder, scheduling or cancelling a post says so right away, instead of waiting 20 seconds.
- **Account and AI presenter:** The window of your social accounts is readable when it is narrow, also in the rows that ask you to reconnect.
- **Account and AI presenter:** Leaving one Facebook Page no longer cancels the posts scheduled for the other Pages when they were connected with another Facebook login.
- **Account and AI presenter:** When you disconnect an account, the question also counts the posts scheduled for a Page that this login no longer reaches.
- **Account and AI presenter:** In Russian, a sentence that ends with a date no longer ends with two full stops.
- **MCP and command line:** Dismissing the access notice no longer freezes the MCP settings until Clipey is opened again.
- **MCP and command line:** When the state of the MCP server cannot be read, the settings say so and let you try again.
- **MCP and command line:** A failed export, caption or source request answers with the reason only, without internal details.

## 1.17.0 (2027-01-01)

Clipey 1.17.0 makes Auto Clip and its captions better, improves the editor, brings Clipey Pro with scheduling and an AI studio, and keeps recordings and posts that could be lost or sent twice before.

### Added

- **Accounts and plans:** recording and editing need no account, exporting and publishing need a free one. The free plan gives one video a day without the Clipey mark (the others carry it, with no limit on exports) and one publication a day, to up to 2 social networks with 1 account on each. Clipey Pro takes the mark off every video, removes the daily publishing limit, allows 2 accounts on each social network and adds scheduling, the AI studio and, in Auto Clip, **Cold open** and **Split long clips into parts**. Without the internet the mark cannot be left out: with Pro, Clipey asks first whether to wait or to export with it.
- **Scheduling:** with Clipey Pro, a post to YouTube, Instagram, Facebook or LinkedIn goes out at its time even with the computer off, once its video has finished uploading.
- **AI studio:** **Create with AI** makes images, B-roll and backgrounds, **Insert on timeline** puts a finished one in the project, **Generate cover** sits beside **Choose cover** in the publish step, and the AI presenter is a person speaking your narration in a circle at the corner of the video. It needs Clipey Pro, and each creation spends AI credits, bought by card and valid for 90 days. The whole price is on the screen before the click that charges it.
- **Extra account:** with Pro you can add more accounts on a social network, billed every month.
- **Plugin for AI programs:** Clipey Pro includes `clipey-agents`, the plugin that teaches Claude Code and Codex to edit videos in Clipey. Remove the earlier `clipey` plugin before you install it.
- **Delete account**, in the account menu: the window says first what you lose. With Pro paid by card, the account is deleted at the end of the paid period and you can give up until then. Otherwise it is deleted at once.
- **Two people on one computer:** each account has its own connected social networks, scheduled posts and AI keys. Projects and recordings stay on the computer for both.
- **Auto Clip, missing parts:** when part of a video could not be read, **Search only what was missing** asks for that part only. From the phone you can also follow a long search and cancel it.
- **Speech model:** **Settings** → **Transcription** shows the model and its size, and lets you download it ahead of time or cancel the download.
- **First opening:** a new install asks what you want to do first: record the screen, cut a long video into clips, edit a video you have, or just look around.
- **Save Project As…** is back in the menu, as a true copy: a new project with its own folder, media and sidecar files, which opens when it is saved.
- **Live magnifier:** a **Ring thickness** setting.
- MP4 exports keep 25 and 50 fps from PAL sources.
- **AI chat:** Clipey asks before it deletes a conversation.
- **Auto Clip, two speakers:** **Camera switch** changes the frame to whoever is speaking.
- **Qwen voices:** **Qwen — described voice** in narration, with a DashScope key in **Settings** → **Voice & dubbing**. A described voice needs a Beijing key.

### Changed

- **Captions of new clips:** a new Auto Clip has its captions on one line over a plate, up to three words at a time, and the spoken word grows and takes the accent colour. A style you had already chosen stays, and so do clips already on the timeline.
- **Size of the spoken word:** with the Kinetic animation you choose how large the spoken word grows, from 100% to 140%. With the Normal animation, a switch makes the line pulse on each word.
- **Auto Clip:** it reads the whole of a long recording, spreads equally scored clips over the video, takes each card's text from what is said inside the clip, and shows the **Emotion** bar when the AI rated it. It waits for a busy AI provider, stops on a silent one and says when your account with the provider has no credit.
- **Silence cuts:** a margin is kept beside each word, and a sound only half heard, such as singing over music, is not cut as silence (transcribe an older video again for that).
- **Speech:** it is always transcribed on this computer. The transcription server option and the remote transcription tool were removed.
- **Clipey mark:** on a video that has it, it is now a small logo on a dark plate in the top left corner (12% of the shorter side), outside the area the platforms' own interface covers on vertical video, and captions and headlines stay clear of it. Before, it was a large logo in the centre. The 2-second end card stays.
- **Cinematic zoom** (a switch on each zoom, off by default): the camera is planned from the whole recording. It stays put while the pointer is in the middle of the view, moves early and eases in and out, keeps the clicked point where you clicked, and matches between preview and export. It starts a long move earlier instead of running. In the shape of the recording it also leaves more calmly and does not chase a pointer that left it; where the recording fills another shape, such as 9:16 or 1:1, it goes out as in 1.16.2.
- **Bands of a vertical or square video:** a wider recording shown whole now has your wallpaper, gradient or colour above and below it. Before, a blurred copy of the recording filled them: turn on **Blurred Backdrop** for that.
- **Background blur:** it is the same share of the picture at every size. A 1080p export is as before, and a 4K one is blurred twice as much as in 1.16.2, as its preview shows.
- **Colours of imported videos on Windows and Linux:** they are read as the file says. A video marked BT.601, such as an MP4 exported by an earlier Clipey on Linux, no longer changes colour.
- **Live magnifier:** it shows the present picture instead of an old or empty one, stays out of its own image, marks the pointed place with a ring, and moves aside from a stroke drawn towards it.
- **Late posts:** with Clipey open, a post that missed its time is still sent, and late posts of one account go oldest first, 5 minutes apart. A post kept on this computer whose time passed with Clipey closed is marked as missed, as before.
- **Scheduling needs Clipey Pro:** posts scheduled by an earlier version stay on this computer and go out with Clipey open, without Pro.
- **LinkedIn, posts with no words:** a post with no text and no title is now refused, also from agents and scripts. Before, 1.16.2 sent the name of the file.
- **Network folders on Windows:** a project with files on another computer of the network now asks before it opens.
- **Kinetic captions:** projects that use the style keep it, now with a dark plate behind the line.
- **Exported colours on Linux:** the exported MP4 is now written in BT.709, as on Windows and macOS.
- **MP4 on macOS:** the exported file has a key frame every 2 seconds. Before, it had one every 12 frames, which took quality from the picture, or a single one in the whole file.
- **Agents and scripts, removed tools:** `quoteAutoclipFormats` and `runAutoclipFormats`.
- **Qwen voice:** a key from the international region (Singapore) now works for a cloned voice, as does a Beijing one. A described voice needs a Beijing key. Clipey picks the server that accepts yours.
- **Controls that do nothing:** a control that would not change the picture stays off, and a line under it says why.
- **Scripts, export frame rate:** `clipey export` without `--fps` used to render an MP4 at 60 fps. It now uses the choice saved in the project, else the source's rate (a platform preset: its own default), and so does `exportVideo` without `fps`. Pass `--fps 60` or `fps: 60` for 60.
- **Scripts, unknown arguments:** `clipey tool`, `clipey mcp` and the in-app MCP server now refuse an argument the tool does not have, and nothing runs. Before, it was dropped without a word.
- **Agents, existing files:** an agent export no longer replaces a file that is already there. It writes `name (2).ext` and returns that path, unless the request has `overwrite: true`. Agent exports also run one at a time, and overlapping zooms are refused.
- **Agents and scripts, OpenAI voice:** asking for the OpenAI voice now returns an error that names the replacement, ahead of OpenAI retiring its speech models on 6 January 2027.
- **Saved AI keys:** a key is sent only to the server address it was saved for, and a server that answers with a redirect is refused. After changing the address, type the key again. A key saved for a removed service can be deleted in Settings.
- **Installed app:** it refuses startup options that turn off connection protection, and ignores variables that name another address or program, such as `OPENSCREEN_FFMPEG_PATH`, `OPENSCREEN_FFPROBE_PATH`, `CLIPEY_YTDLP_PATH` and `OPENSCREEN_TEST_EXPORT_PATH`.

### Fixed

- **Auto Clip:** clips found are no longer lost to an undo, a new search or a project change, and its keys and the clip drag do what the hints say.
- **Captions:** the spoken word takes the colour in Arabic, Hebrew and Thai, right-to-left lines read in order, animated captions follow the chosen translation, and words are not lost, doubled or kept from a part you cut.
- **Emoji on Windows and Linux** are drawn in colour in captions and text. On macOS they fade together with their text.
- **Recording with a camera:** a take that could open with an empty timeline keeps its clip.
- **Auto Clip, your work on clips:** a clip made by Auto Clip keeps the blur, the cuts and the narration of its footage, and applying one more clip no longer loses what you did on the earlier ones.
- **Copy and paste:** a pasted zoom no longer covers another one, a copied clip keeps its transition, and Ctrl+C and Ctrl+X work on an audio track.
- **Repeated frames:** an export at the rate of the source shows each frame once.
- **Recordings with a still screen:** the paused preview and the transitions show the right frame.
- **Impact and camera:** on Linux, the flash of an impact looks as on Windows and macOS. On Windows and Linux, the shadow of the camera fades on the way to a block layout.
- **Transcription:** it finishes on the processor when the graphics card fails halfway.
- **Recording:** a take is deleted only when you discard it. A full disk, a failed recorder, a closed window, a quit or a shutdown keeps what was recorded, says what happened and offers to save it again or opens it at the next start.
- **Projects and edits:** a moved project folder opens with its media and edits, opening a project file no longer erases newer work, and two quick edits are both kept.
- **Phone videos:** a video filmed with the phone held upright, or upside down, stands the right way up in the preview and in the exported file. Before, its picture came out lying on its side. A camera file that asks to be mirrored is mirrored too.
- **Transitions:** every transition starts on the outgoing clip and ends on the incoming one, looks the same in preview and export, and the preview keeps playing through it.
- **Transcript:** dragging selected text no longer cuts the video, and nothing is cut while a dead key or input method is composing.
- **Slow computers:** a slow preview or transcription is no longer treated as broken.
- **Captions, titles and spotlight:** captions under the mark move to a free place, all cues of a video share one size, sentences break correctly around abbreviations, Auto Clip headlines are shown whole, and the spotlight stays on what it lights.
- **Cursor and camera:** what you cut no longer moves them.
- **Drawings and motion graphics:** ink drawn before a take stays out of the video, ink follows the footage in fill, block and 3D layouts, and every part of a graphic that crosses a cut can be edited.
- **Face framing:** wide close-ups stay centred on the face, and the face is found without a graphics card.
- **Export window:** its buttons stay inside a narrow window.
- **TikTok:** the caption you write now arrives with the video.
- **YouTube uploads:** an upload that stopped goes on only while the video file is the same. A file exported again over it is sent from the start, and a file that changes during the upload stops it, so a video is never made of two files.
- **Publishing:** a post is never sent twice after a final request that got no answer. Every post ends as published, not published or unknown, posts that surely failed are resumed, and an expired Facebook upload is sent again. A network that is not taking posts is told as such, and an ended sign-in asks you to connect again.
- **Saved keys:** they are no longer lost when the system key store fails or stops answering, and the command line can open the keys saved by the app.
- **Facebook and Instagram:** the permission you gave is no longer sent inside web addresses.
- **Chat with Gemini 3:** the assistant no longer answers "Empty response"; its replies appear in the chat.
- **Phone:** a post in progress survives leaving the screen, a reload or a lost connection, it is called published only when the job is done, and the position you chose is kept between Captions and Export.

### If you are updating from 1.16.2

- To export or publish, sign in with a free account. Agents and scripts need that account signed in on this computer too. On the free plan, publishing is now once a day, to up to 2 social networks: 1.16.2 had no such limit.
- Scheduling is now part of Clipey Pro. Posts you had already scheduled go out as before, with Clipey open and without Pro. To have them go out with the computer off, cancel them and schedule them again with Pro.
- TikTok does not accept a video with the Clipey mark: publish one exported without it.
- On Linux, AppImageUpdate and similar tools do not get 1.17.0: download it by hand. Updating inside the app works as always.
- If you had chosen a transcription server, it is no longer used.
- Scripts that relied on 60 fps from `clipey export`, on replacing a file through an agent, on the remote transcription tool or on the OpenAI voice need the changes listed above.
- If you pointed the installed app at your own ffmpeg, ffprobe, yt-dlp or transcription server with an environment variable, it now uses the ones it ships with.

## 1.16.2 (2026-12-20)

Clipey 1.16.2 adds motion graphics, hold-to-draw on Windows and more agent tools, and fixes problems found after 1.16.1.

- **Updates:** Check for updates and download/install prompts now use a themed in-app dialog in your language instead of native OS message boxes.

### Added

- **Colour grading:** The inspector **Colour** section adjusts brightness, contrast, saturation, temperature, vignette and film grain on the whole project or the active clip, with `.cube` LUT import in the same section. Agents use `setLook`.
- **Lens pack:** In the Colour section, three extra sliders add bloom, chromatic aberration and scanlines (each 0 to 1; 0 means off). Agents set the same strengths with `applyLensPack`.
- **Motion graphic templates:** Right-click a clip and choose **Add motion graphic** to place a lower third, title card, end card, logo reveal, counter or quote over your video, then edit its text in the **Motion graphic** section of the inspector. The editor shows the still; animation stays off until a local renderer is approved. The `listMotionTemplates`, `addMotionGraphic` and `setMotionGraphic` tools work on the same graphics.
- **Motion brand kit:** Tick **Use brand kit** on a motion graphic to link it to the kit you imported, and use **Use the brand logo as the cover** in the export panel. Import, replace, remove and apply the kit from the **Motion graphic** section, or with `setBrandKit` and `applyBrandKit`. Server motion render stays off.
- **Text motion:** Select a text annotation and use **Text motion** in **Layer motion** for Blur into focus, Rise with smear, Shrink into place, Count up, or Accent flash. New text uses **Time from word count**; dragging the end keeps **Manual** time. Agents use `addAnnotation` and `setAnnotation`.
- **Live motion:** Text, images and arrows can Float, Sway, Breathe, Spin or Micro shake. **Camera motion** on the Camera layout pane does the same for the webcam. Agents use `setAnnotation` (`liveMotion`) and `setWebcamLiveMotion`.
- **Impact:** **Add impact at the playhead** on the Composition pane shakes and flashes once. A second impact inside 20 seconds is refused. Agents use `addMotionImpact`.
- **Cursor press feel:** Turn on **Press the cursor** for the flat cursor. Agents use `setCursorPressFeel`.
- **Hold to draw on Windows:** Hold the draw shortcut to draw only while it is pressed; a tap still toggles draw mode. On macOS and Linux the shortcut toggles, as before.
- **Live mode:** An opt-in **Live mode** switch on the recording bar (off by default and remembered) lets you **Draw on screen** and use the spotlight without a recording; live ink is not saved, and starting a take clears it first. Viewers of a stream see that ink. On Windows 11 the drawing toolbar is not captured. Draw shortcuts stay off at startup and while idle unless Live mode is on or a take is running. With no take and Live mode off, **Draw on screen** is disabled and its tooltip says **Available while recording.** Turn on Live mode to draw without a recording. **View tutorial** on the idle bar opens the drawing guide, including the choice between editable and burned-in ink.
- **Drawing toolbar:** Whiteboard, blackboard and the draw-mode spotlight are buttons with key badges. `A` selects the straight arrow. Hold Alt while dragging an arrow to curve it. The same toolbar and ink surface are used for editable and burned-in capture.
- **Live magnifier:** While draw mode is on, **M** or **Magnifier** opens a lens beside the pointer. Scroll or **+** / **−** zooms from 1.5× to 4×. Escape closes the lens. On Windows 11 editable takes the lens stays out of the video; burn-in takes record it.
- **Show input live:** Turning on **Live mode** shows the **Controller** without a recording. **Show input live** on the recording bar shows or hides the overlay, including when you are not recording. The **Game keys** button opens the dialog that arms capture for the next take. On Windows the named game keys also appear. On macOS and Linux the tooltip says **Live game keys are available on Windows only. The controller still shows.** Nothing is written to disk. While keys are shown, the small keys of the button's icon answer each key you press; keys typed into a password field stay hidden. Live key caps use the interface language.
- **Shutter blur:** The export dialog shows **Shutter blur (export can take longer)**, unchecked by default. Agents can pass `shutterBlur` to `exportVideo`.
- **Open a video from your file manager:** Launching Clipey with a video file (MP4, MOV, M4V, WebM, MKV, AVI or WMV) opens the editor on a new project made from it. Launching Clipey a second time brings its window back.
- **Log files:** Clipey keeps a rotating log with secrets removed, and the tray menu has **Open logs folder**.
- **More agent tools:** Agents can record a voiceover through the editor and use more of the Export dialog's options, including its Publish fields. `getAccountStatus` and `getWalletStatus` read whether you are signed in and paying and your wallet balance, and `getStudioJob`, `cancelStudioJob` and `listStudioJobs` follow Studio jobs; the Studio tools still answer that they are off.
- **Every tool from the command line:** `clipey tool` runs any MCP tool. It uses the running Clipey when there is one, and tools that need the app answer `app_required` without it. `startRecording` with no app open starts Clipey in the background, so the take outlives the command.
- **Agent spending limit:** The new **Agent spending limit** setting under MCP server (default US$ 0, or **No limit**) sets how much an agent may spend on one paid request. Above it, the request waits for you to **Approve** or **Decline** in the editor, which opens if needed.
- **TikTok creator info for agents:** `getTikTokCreatorInfo` reads the connected account name, allowed privacy levels, interaction limits and the declaration text. `publish` and `schedulePublish` to TikTok now require `tiktokCreatorUsername` and refuse a privacy level or interaction the account does not allow, before anything is sent.
- **Android companion APK:** Settings, under **Mobile apps and instructions**, has **Download Android APK**, which opens https://clipey.com.br/download/. Opening the host address in Chrome on the phone and pairing with the QR code still works without the APK.
- **Clip transitions:** Add **Cut on the fastest move**, **Blur-matched cut**, **Feathered wipe**, **Stair wipe**, **Whip pan**, **Pull-back snap**, **Zoom through** or **Glitch blocks** on the cut between two clips, then edit duration, alignment, ease and direction in the **Transition** pane. A hard cut stays the default. Agents use `addTransition`, `setTransition` and `removeTransition`.
- **Cinematic zoom:** Select a zoom and turn on **Cinematic** beside the zoom motion control. The target stays in the same place on screen while the scale changes. The switch is off by default, so existing projects keep today's picture. Agents use `cinematicZoom` on `setEditorSettings` or `cinematic` on `addZoom`, `addZooms` and `setZoom`.
- AI chat: a new welcome screen with recipes and one place to choose the provider; replies show tables, italics, links, quotes and code you can copy; the model and its thinking time appear on each reply, with the thinking collapsed. Each turn lists its tool steps in one card with a short result per step, and an edit shows a before-and-after card. **Attach range** sends the timeline selection to the agent. Notices explain a rate limit (with the provider's wait time), a lost connection, a stopped turn and an approval request. The panel header fits one row, and the chat reads clearly in the light theme.
- ElevenLabs voices: choose the ElevenLabs model. Clipey applies that model's character limit, splits long text into parts, retries a part once after a busy or failed answer, and joins the parts into one file.

### Changed

- **Licence:** from 1.16.2 on, Clipey's own code is proprietary. Clipey stays free to install and use, for personal and commercial work, and the videos you make are yours. Copying or modifying its code and reselling or redistributing the app are not allowed. This licence now covers every version of Clipey; a copy you already received under another licence keeps the rights it gave you. Third-party components keep their own licences. The Windows installer shows the text, and **Licence** in the tray menu opens it.
- **Third-party notices:** they now name the licence of the yt-dlp program and the FFmpeg libraries exactly as shipped, with the full GPL 3 and LGPL 3 texts.
- Drop-down lists in captions, export and settings are drawn inside the app, so a screen recording shows the open list.
- **Enable MCP server** is the single switch for agent access over MCP (HTTP and `clipey mcp`); `clipey tool` is unaffected. The separate publish/schedule/spend switch is removed.
- **New installs and MCP access:** Fresh installs start with agent access over MCP off. Updating from an earlier version keeps access on and shows a one-time notice in the app.
- **Linux without a system keyring:** Settings → Integrations explains why the MCP server cannot start over HTTP; `clipey mcp` over stdio still works.
- The language menu is sorted by native name with the current language first; the HUD, editor, toasts and gamepad overlay always use the same language, and first launch no longer asks to switch to the language Clipey already uses. Hong Kong and Macau system languages (`zh-HK`, `zh-MO`) open Traditional Chinese.
- **Privacy and MCP documentation:** Legal references now describe the **Enable MCP server** switch, paid agent approvals and the optional anonymous usage count (**Send Anonymous Usage Count** in the tray menu). The companion privacy guide describes that usage count and says the companion does not send it.

### Fixed

- Padding no longer turns every vertical strip into a blurred copy of the recording. The outer padding margin keeps the wallpaper, gradient or colour you chose; when a wider recording is fitted into a taller format, the inner letterbox bands above and below the picture can still fill with a smooth blur (including while zoomed).
- The blurred letterbox fill is a smooth blur of the recording. Fine grain that showed at 1:1 is gone.
- Agents can import an MP4 or other video file into a new project through `clipey mcp`; it failed before for files outside Clipey's own folders.
- Agent calls to tools such as `detectViralMoments` and to publishing tools over `clipey mcp` no longer fail with "Unknown tool" or "exclusive is not a function".
- When `clipey tool` loses its connection to the running app, `setRecordingPrefs` answers "Clipey stopped answering during this call, so whether it took effect is unknown. Call getCurrentDocument with the same projectId to check before retrying." It no longer answers "Recording preferences are not available."
- `clipey tool detectViralMoments` no longer answers "No AI provider is connected" when the running Clipey app already stores your AI provider key.
- Long `clipey tool` and `clipey mcp` calls to the running app (including `detectViralMoments`) stay connected while progress frames arrive. They stop after 30 seconds without a frame, or at a cap of at least 30 minutes.
- Changing the app language no longer closes the open project.
- The tray menu opens in the language you chose in Clipey and no longer shows raw setting names under **Update settings** in any of the 15 languages.
- Auto Clip resets when you switch projects, and its repetition check now looks at words instead of characters. The source timeline no longer covers the settings column; settings scroll inside the window from 1024 px wide.
- Auto Clip on long recordings includes more of the transcript around each topic (at least 45 seconds on either side, or the maximum clip length when that is longer) and reports clearer errors when the model finds no suitable clips or returns unreadable output (including through `clipey tool`, MCP and the mobile companion). `detectViralMoments` no longer requires duration or clip-count arguments; omitted values use the Auto Clip settings (20 seconds, 60 seconds, and automatic count).
- Auto Clip on long recordings runs faster, reads ranking replies in more JSON shapes, and shows the current step on **Find highlights** while it works.
- Auto Clip, `clipey tool`, and MCP say when the AI provider took too long to respond and point you to **Settings → AI assistant**. The mobile companion says the same and points you to **Clipey Settings → AI assistant**. On a long recording, when no stretch returns a clip and at least one stretch failed, Auto Clip reports that failure instead of finishing with no clips.
- While **Find highlights** runs, Auto Clip keeps waiting while the AI provider is still sending the reply, including reasoning before the clip list. It stops after two minutes without data, or at a ten-minute safety limit.
- The mobile companion starts remote recording and Auto Clip more reliably, including when the recording bar appears after launch and when the video file is outside Clipey's project folders.
- Automatic sound effects are mixed against the normalized voice level, so they stay under speech in quiet passages.
- A video with no audio track is no longer sent to transcription and shows a clear state instead of an error; MCP `transcribe` answers the same way.
- Face reframe stops following a face at a cut into a shot with no face.
- Scene analysis on long recordings no longer fails when video decoding runs out of time. Scenes already decoded are kept; if every decode stage times out, none are recorded.
- The editor preview and the Auto Clip preview recover from temporary GPU memory pressure or a graphics driver reset. While they retry, they show **Recovering preview**. If that fails, they show **Preview paused — GPU resources low** or **Preview paused — graphics device lost** and offer **Retry**. An invalid graphics-driver call on Windows stops the editor preview and the Auto Clip preview on **Preview unavailable on this machine**, with no **Retry**, instead of retrying as low GPU memory.
- After you scrub the preview or cross a transition, variable-frame-rate video with a long still keeps the held image on Windows and macOS instead of jumping to the frame that ends the still. On Linux, an FFmpeg 8 decode keeps the frame that ends the still, so the preview changes when that frame is due instead of staying on the held image. Export on Windows, macOS, and Linux keeps that held frame when a clip starts inside the still, instead of failing the export for no readable frame at the clip start.
- The timeline waveform tries again the next time it loads that file after a temporary decode failure, instead of staying empty for the rest of the session.
- Transparent exports stay transparent: no letterbox fill and no end card. Transparent colour wallpapers keep their alpha on Windows and macOS instead of leaving opaque bars.
- Linux preview and export are more reliable with Vulkan loader 1.4.341.
- LinkedIn publishing waits for the video to finish processing before creating the post.
- Ink drawn during a recording now stays in the exported video and fades after 2.5 seconds. Before, it vanished the moment each stroke ended.
- Exported ink is as thick as it was on screen and stays on its target with padding and zooms. Highlighter, arrow heads, curved arrows and labels match what you saw.
- On macOS, ink is drawn once, in the right place, and the drawing toolbar stays out of the recording.
- Windows: pages in Chrome, Edge and other browsers no longer freeze in the recording while draw mode is on.
- Windows: the pencil on the recording bar works during a recording, and after the draw shortcut Esc and the tool keys work at once. Leaving draw mode gives the keyboard back to your app.
- Windows: **Show input live** and game-key capture no longer keep a whole processor core busy, and they hide keys sooner when a password field has the focus.
- macOS: a video whose format the Mac cannot decode in hardware no longer exports black, and exports on Macs without a hardware encoder keep their colours.
- The suggested export file name keeps accents and other alphabets.
- The Notes window follows the dark theme.
- Auto Clip says when the account of your AI provider has run out of credit (HTTP 402).
- Exports made by agents and by the command line keep the project's LUT, animated motion graphics, the controller overlay and the click sounds. An export started right after a project opens keeps its LUT too.
- Auto Clip: **Export selected** saves the kept clips again. Before, every clip was refused, whatever folder you chose. A failed clip now says why, file names keep accents, and the pacing switch shows what the first search will do.
- Phone: a phone paired over Wi-Fi keeps connecting after you set Tailscale up, and Clipey answers at the computer's new address without a restart (a phone paired at the old address is paired once more). A take started on the phone records the screen or window picked on the recording bar.
- Publishing queue: **Cancel**, **Publish now** and **Reschedule** work again. Exports of audio only from the command line and from agents are saved, and the publish kit accepts subtitle files.
- The AI editor draws lists, bold text and code in its answers.
- Importing a `.cube` LUT and dropping a `.clipey` project on the empty editor work again. A `.ts` or `.flv` video finds the subtitle file beside it, and audio imported from a link is filed as audio.
- A LUT now colours the video, in the preview and in exports, on the three systems. The blurred bars of a vertical clip follow the colours of the video.
- Publishing: each network counts its text with the hashtags and says when it will be cut. A network failure no longer asks you to sign in again, and **Open Clipey at startup, in the tray** does so on every system.
- Phone: Facebook asks which Page to use, the address field accepts `192.168.1.50:47822`, and files you send keep the accents in their names.
- Phone: the export uses the format you pick (9:16, 16:9 or 1:1), shows its real maximum size, and plays on the phone when it is ready. Home says a project is open on the computer only when it is.
- Face reframe is applied to exports even when the effects panel was never opened. Style presets keep the cursor focus effect. An agent's export that could not find the face says so. Applying a brand kit keeps your text font when the kit's font is not one Clipey includes.
- Kinetic captions no longer break a word across two lines. A line too wide for its column gets smaller instead.
- Windows: in a recording of one window, ink lands on that window, and the drawing overlay follows it to another display.
- Windows: the cursor, its click effects and the ink no longer sit up to 8 pixels off their target in a recording of one window.
- The recording bar stays above the drawing layer, so you can stop, pause or turn drawing off with the mouse.
- Ink appears in the exported video at the moment you drew it, on Windows, macOS and Linux.
- The audio, camera and cursor buttons are locked during the countdown, and the Record button says that it cancels.
- Esc cancels the countdown from any app, as the countdown says. Before, it only worked while the recording bar had the focus.
- **Show input live** releases held keys when the computer locks or sleeps.
- A shortcut for opening the app that the system refuses is no longer saved, and a plain letter is not accepted.
- Markers from a cancelled recording no longer appear in the next one.
- `clipey tools --json` prints its whole list when another program reads it.
- Disconnecting LinkedIn now says that LinkedIn keeps the permission for up to 60 days, and opens the LinkedIn page where you remove it. Before, it looked as if the access had ended.
- A failed export now names the cause: an empty timeline shows **Nothing to export — the timeline is empty.**, a full disk shows **Not enough disk space. Free up space and try again.**, and a file open elsewhere shows **The export file is open in another app. Close it and try exporting again.**
- A failed account sign-in and a failed caption translation now say why instead of showing a generic message. Caption text that is only punctuation is kept as written and is not sent for translation. When caption translation stops partway, lines already translated stay on the chosen language; older projects that stored translations under per-segment keys still show them; SRT and VTT files with a UTF-8 byte-order mark import correctly.
- AI provider settings check that a model id is filled in before saving, and that a base URL is filled in and valid for OpenAI Compatible. They explain when the system keychain cannot store the API key, and report an error when the configuration did not save.
- Publishing and scheduling ignore a second click on the same network while the first request is still running. A provider or reconnect failure also shows the provider message. Rescheduling a queued post fewer than 2 minutes ahead is refused with **Scheduled time must be at least 2 minutes in the future**.
- Some labels that were still in English now follow the app language: the whip-pan transition in Arabic, Czech, Italian, Brazilian Portuguese, Russian, Turkish, and Vietnamese; the Czech editor title; French Auto Clip scores on the mobile companion; and the Japanese mobile messages for a video that is too short and for no matching highlights.
- Update checks fall back to the download page, https://clipey.com.br/download/.
- Pressing Escape on an open drop-down list closes only the list; it no longer closes AI provider settings and clears your typed API key, or closes Auto Clip.
- Cancelling a voiceover while the microphone permission prompt is open no longer starts recording afterwards.
- The phone's Mark button during remote recording now adds a timeline marker at that moment; it failed before.
- **Agent spending limit (security):** The limit is checked against the price Clipey received for the quote, and an approval only covers the quote you approved.
- Automatic transcription runs again after an undo or a project switch; switching language quickly in the editor and the HUD keeps your last choice.
- The recording bar keeps the language code on one line instead of wrapping onto two. Long names in the language menu are cut with an ellipsis instead of wrapping.
- Teleprompter notes open with the editor visible instead of staying black.
- The update dialog receives clicks over the floating recording bar on Windows and macOS, and its error text is shown in your language.
- Agent tools that read or write the library (importing a LUT, the brand kit, generated backgrounds and others) work in the installed app; they failed with a module error.
- Agents see their own edits back: `getCurrentDocument` lists clip transitions and text motions, `addEffect` refuses code the compositor cannot compile, and `setTransition` changes to and from the velocity cut.
- `getAudioPeaks`, `measureLoudness` and `listDubVoices` answer agents instead of refusing them, `critiquePacing` no longer reads a video without a transcript as one long silence, and an export made by an agent can be verified and published.
- `clipey tool --json` returns the pictures of `getFrames` and similar tools.
- `--audio` mixes the voiceover into a command-line export, and a voiceover file that does not exist is refused instead of being left out.
- Motion graphics are drawn at 1080p in a real typeface with your kit's logo.
- The stand of the monitor frame and the keyboard of the laptop frame no longer show a piece of the blurred recording.
- Ink drawn over a window is recorded exactly where you drew it; it was 2 pixels off.
- The preview shows the spotlight with the size, softness and dimmed area of the exported video.
- **Shift+M** adds a marker. **M** alone adds an audio file; it used to do both.
- Undoing or deleting a clip closes the transition pane of a cut that no longer exists.
- On the phone: you can cancel a recording the computer is still preparing, a clip you upload becomes a project you can open, the editor has Redo, a selected region shows its own controls, and Captions says when a project has no transcript.
- A spotlight with a fixed place dims the exported video all the time, as the preview shows; it used to dim only while the cursor was visible, and never on a video without cursor data.
- An edit made while Clipey is saving something of its own is kept. Before, it could be refused with a save error and lost.
- Choosing **None (transparent)** after another background clears the preview.
- An AI chat failure now says whether the provider refused the key, is limiting requests or did not answer.
- Auto Clip marks a rejected highlight on its card, and its preview keeps its size when the chat is open.
- The beat controls fit the timeline ruler, the **Look** buttons look like buttons, and several panels, titles and translated names are aligned. Project search ignores accents.
- `clipey export` accepts a project whose media is outside Clipey's folders, `clipey pack` packs projects saved by the editor, and `clipey info` shows the real defaults.
- An audio-only export ends with the video, without two seconds of silence.
- Agents can import a brand kit and use the look library in the installed app, change only some fields of a style preset, and verify or publish what `exportMulti` and `exportAlpha` wrote. Refused calls say why.
- An audio-only download of a link without sound says so and leaves no file behind.
- On the phone: videos imported from any folder play in the preview, an uploaded clip is ready to play at once, a running export is still shown after a reload, an interrupted upload resumes, and the editor fits narrow and landscape screens.
- **Save Project As** left the menu: it saved the open project and made no copy.
- The spotlight dims the exported video around the recorded pointer even when you hide the cursor, and on a video without cursor data around its centre, as the preview shows. The draw-mode spotlight appears at its own time in the export.
- A project packed with `clipey pack` opens after you move its folder, and each video keeps its own cursor data.
- On the phone, undoing the delete of a music or voiceover track brings it back.
- On the phone, **Play** plays the project; it used to change the icon and stand still. The landscape editor keeps **Export** on screen, and narrow phones no longer cut the host name.
- Transcripts no longer keep a lone dash as a word.
- Voice: new projects and dubbing use the Gemini voice by default. OpenAI retires its text-to-speech models on 6 January 2027. Clipey hides the retiring OpenAI voices, shows that date, and moves a project saved on one to Gemini automatically and says so in the voice settings. A custom OpenAI voice id stays parked for OpenAI instead of going to Gemini. ElevenLabs gets a speed only when the model supports one, and Clipey warns when it ignores a requested speed. Auto Clip no longer lists an OpenAI speech key as an AI provider.
- On the phone: **Play** shows each preview picture as it arrives, and the frame stays on screen while the next one loads. Undoing a split restores the clip and keeps its music. The selected-clip bar has its own row and no longer covers the audio lane. On short phones the preview shrinks so the timeline lanes stay reachable, and on 360 px phones the host name has a full header row. The compact inspector and zoom segments stack at 568 x 320. A phone export uses the format you picked and the project's frame rate, and its duration counts the end card of the free plan. Joining two clips only works for halves of the same video, and undoing the delete of a clip brings back the part of its audio take.
- Timeline gaps and trims: motion impacts, draw-mode spotlight, ink, zoom and captions fire at the right moment in the export, and impacts or spotlight segments that fall inside a cut are dropped. A new zoom fits into a short gap, and a zoom that would overlap another is refused. The free zoom field shows the selected preset's value.
- Spotlight: the export scales the feather and box corners to the frame size, including smaller exports from agents. The preview pointer circle follows the clip crop and does not draw when the pointer is off the crop.
- Export: the export dialog opens on the project's frame rate and remembers your pick. A video's frame rate is never read from a timebase or cover art. The last seconds of an export without an end card are checked, and a free-plan end card counts in the duration check.
- Saving and undo: undo and redo keep the media details and cover images that finished loading in the background, and a background save that you keep off screen no longer leaves the next save in conflict. Joining two halves requires matching crop and look, and keeps the right half's transition.
- Brand kit logo: a logo that fails to decode is tried again instead of staying broken, and decoding happens in a worker so the editor stays responsive.
- Imports: media that moved next to the project is found again when you open it, including paths written on Windows, and Clipey no longer searches beside the shared projects folder. A link import keeps the real file extension for direct streams and tells you when the chosen quality could not be applied. An agent that imports a file gets its duration even when the editor cannot read it.

## 1.16.1 (2026-12-14)

Clipey 1.16.1 is a hotfix. The app itself does not change; the release build now ships Clipey's verified sign-in clients.

### Fixed

- YouTube sign-in uses Clipey's verified Google client, so the "unverified app" screen and the 100-user limit no longer apply.
- TikTok sign-in uses the production TikTok app instead of the sandbox app, so any TikTok account can connect. TikTok's Direct Post review is still pending, so posts sent from Clipey to TikTok stay private until TikTok approves it; Clipey shows this in the export dialog.
- Downloads: the official download page is https://clipey.com.br/download/.

## 1.16.0 (2026-12-14)

Clipey 1.16.0 adds Linux arm64, a stronger Auto Clip, free automation tools and a safer MCP/CLI. It is built for Windows (x64 and Arm64), macOS (Apple Silicon and Intel) and Linux (x86_64 and arm64).

### Auto Clip

- **Quality filters:** Cuts open on a complete sentence, skip frozen, black or title-card footage (a visible face keeps the cut), and keep Clipey captions out of a burned-in caption band in the source video. A few strong words can be marked with emoji at a limited rate. Long recordings are scanned in windows so the selected text and cut points follow the transcript.
- **Pause cuts that keep activity:** Automatic pause cuts keep a silent gap when loud audio or on-screen motion remains in it, and use an audio energy profile for more natural cut points.
- **Captions stay clear of the headline:** In 9:16 clips, captions stay outside the platform safe area (top, bottom and right).
- **Advanced candidate formats:** Cold open, numbered parts, clip roles and gap-protected cuts, with a part suffix on exported files. The format toggles and **Apply formats** appear only when `featureFlags.studio.wallet` and `featureFlags.studio.autoClipServerPasses` are both on, and standard builds keep both off (corrected 2026-12-24: Auto Clip uses your own AI key or provider, on the free plan and on Pro, and never spends Clipey credits).
- **Local clip judge:** Per-clip scores flag a weak frame, a score made stale by later edits and a cropped face. Clipey warns below 8 GiB of RAM. The judge panel renders only when both of those flags are on.
- **Clip count:** The default clip count is chosen automatically.

### Automation

- **Vertical letterbox fill:** Bars left when a 16:9 frame is fitted into 9:16 are filled with a blurred copy of the video.
- **Kinetic word captions:** Captions animate word by word.
- **Beat-synced edits:** Beats are detected natively, drawn on the preview and the ruler, and can be nudged. Snapping to beats is optional and off until you turn it on.
- **Publish schedule and retention:** Scheduling and the publish queue are available by default. Retention points can be shown locally; Clipey does not fetch YouTube Analytics.

### Editor

- **Generated backgrounds:** A new Generated tab under Composition > Background builds a Flow, Orbits or Bars plate from a seed, with random or brand colors. The same seed gives the same pixels on Windows, macOS and Linux. Plates can be saved to presets.
- **`.cube` LUT import:** Import a `.cube` LUT for color grading.
- **Draw shortcut:** The on-screen drawing shortcut toggles draw mode on each press during a recording. Press-and-hold (momentary) drawing is not active in 1.16.0.
- **AI editor agent:** Read-only creative tools (pacing critique, B-roll suggestions from Pexels, safe-area check and a contact-sheet view), three prompt playbooks, tool cards that show each call, a context ring, and the slash commands `/cortar`, `/zoom`, `/legendas`, `/criar` and `/cortes`. Editing from chat costs no credits.
- **Automatic sound effects check:** Placed effects are checked for sync, repetition and level against speech, with warnings in the export quality list.

### Export & publishing

- **MP4 size cap:** Pick a platform upload limit or a custom size in MB. Clipey aims the bitrate at the budget, measures the file and re-encodes once if it is still too large.
- **Transparent WebM export:** Export WebM with an alpha channel when the encoder supports it.
- **Export branding:** Exports carry the Clipey logo and a two-second end card.
- **Custom YouTube thumbnail:** The publish kit cover is sent as the video thumbnail.
- **LinkedIn publishing:** Publish a video to your own LinkedIn profile alongside YouTube, Facebook Pages, Instagram Reels and TikTok.

### MCP and CLI

- **Same tools in the CLI:** `clipey tool <name> --args <json|@file>` and `clipey tools --json` run the same tools as the MCP server. Tool names are camelCase; the old snake_case names stay as deprecated aliases for one version. More export tools are available, including `exportMulti` and `exportAlpha`.
- **Safer local MCP server:** The local MCP server authenticates with a stored token, and Settings warns when the mobile companion is set to listen on every network interface.

### Platform

- **Linux arm64:** Native `.deb`, `.rpm`, `.pacman` and AppImage packages for arm64 next to the x86_64 ones, with their own `latest-linux-arm64.yml` checksum file.
- **Bundled Vulkan loader:** More stable rendering on Linux systems without a full set of graphics drivers.
- **Rendering fixes:** Full-range video is read as full range in the Windows compositor, and macOS export and preview release memory steadily during long sessions.

### Licenses and notices

- **Third-party notices:** The app ships a notices file for bundled software and models, and the Help menu has a "Third-party notices" entry that opens it.

### Security hardening

- **Secrets in packaged builds:** `CLIPEY_*` environment secrets are ignored in packaged builds.

### Known limitations

- **Unsigned installers:** Windows and macOS installers and Linux packages are unsigned, as in 1.15.0. Windows SmartScreen and macOS Gatekeeper show a one-time warning.
- **Linux arm64 packages:** arm64 packages are built and launch-smoke-tested (the app binary starts under Xvfb and prints its version) on the public CI arm runner. They are not tested on real arm64 desktops with a GPU. The owner arm64 recipe is the fallback.
- **Mobile companion:** Unchanged from 1.15.0; the desktop host is off by default.
- **Studio features and Clipey Pro:** AI cover generation, the AI credits wallet, the Create with AI composer, the script assistant, the AI presenter and the Clipey Pro subscription are not available in 1.16.0. They need the media-forge service, which is not live yet, and are planned for a 1.16.x update. Overlays, visual transitions, look controls, motion curves and motion graphics are also not enabled in 1.16.0.

## 1.15.0

First public release. Clipey 1.15.0 is built for Windows (x64 and Arm64), macOS (Apple Silicon and Intel) and Linux (64-bit).

### Recording

- **Keystroke shortcut overlay (Windows):** Optional overlay displaying keyboard shortcut combinations and navigation keys during screen recording. A native privacy filter ensures ordinary typing, standalone Shift, and AltGr keys are never captured. Disabled by default; toggle it in the recording bar.
- **Gamepad capture & overlay (Windows):** Capture connected gamepad inputs and display real-time button, stick, and trigger activity directly on the video. Features stick quantization, edge coalescing, and automatic degradation to compact indicators under heavy event volume. Disabled by default.
- **On-screen live drawing:** Sketch and annotate directly on screen while recording using pen, highlighter, arrow, rectangle, and ellipse tools. Accessible via the recording bar or hotkey (Ctrl+Shift+D by default), with full keyboard drawing support and persistence to the video timeline.
- **Hardware acceleration choice:** Configure hardware acceleration preference (Auto, GPU, or CPU) in the app menu and Recording HUD device settings. Live preview, MP4 export, and capture backends (Windows WGC) respect the choice. A localized explanation is announced once per session if GPU is unavailable, and active recordings/exports are safeguarded with relaunch confirmation.
- **Auxiliary window exclusion & source protection:** Recording HUD, notes, drawing overlay, and device settings windows are automatically excluded from the window source picker and display captures. Mid-recording capture source loss is caught cleanly and surfaces a localized error code.
- **Color accuracy on Windows:** Software H.264 recordings now write correct BT.709 limited-range color tags (`pdin` to `colr` atom swap in MP4), eliminating washed-out colors.
- **Recording cadence & helper lifecycle:** The Windows cursor sampler registers with MMCSS for smooth tracking under heavy system load. Native helper processes (`cursor-sampler.exe`, `wgc-capture.exe`, `whisper-stt-server.exe`) exit reliably when Clipey terminates.
- **Resilient Linux takes:** Recording finalization on Linux preserves captured takes even if cursor telemetry fails to write.
- **Custom recordings directory:** Configure a custom folder location for saving raw screen recordings.

### Editor

- **Cursor motion presets:** Choose from Smooth, Balanced (default), Snappy, or Precise presets to tune cursor smoothing and motion blur, with live updates and single-step undo.
- **Mouse click and focus effects:** Highlight mouse clicks with customizable styles (ripple, rings, pulse) and pointer focus illumination (halo, spotlight) rendered natively via Direct3D 11 on Windows and Vulkan/wgpu on Linux. Disabled by default.
- **Face reframe & blurred backdrop:** Automatic face detection with MediaPipe reframes vertical (9:16) and square (1:1) video formats to follow the speaker. Empty margins around reframed footage are filled with a blurred copy of the video rather than black bars.
- **Link import:** Import video from public URLs into a project via bundled yt-dlp, with source quality selection, SSRF protection against private network addresses, and cancellation support.
- **Media card actions:** Context menu on media cards providing quick actions to rename, transcribe, find highlights, show in folder, copy path, and remove with undo.
- **Timeline editing workflow:** Timeline markers (pins), clip actions, temporary snap bypass, divider reset, and full keyboard control for the playhead, zoom pills, and pan window.
- **Project file format:** Projects save as `.clipey` files by default, with automatic adoption and migration for legacy project files.
- **Local MCP server for AI workflows:** Embedded Model Context Protocol (MCP) server enabling external AI agents to inspect project state, generate contact sheets, and apply safe timeline edits with user opt-in and concurrent-edit safety.

### Export & verification

- **Subtitle sidecar export:** Save `.srt` or `.vtt` subtitle files beside exported videos, with timings mapped to timeline cuts, trims, and playback speed modifications.
- **Hardware-accelerated export:** MP4 export respects the acceleration setting, leveraging hardware encoders (MediaFoundation on Windows) when set to GPU, or software rendering when set to CPU.
- **Export cancellation:** Cancel an in-progress MP4 export at any time with immediate cleanup of partial files.
- **Delivery verification with bundled ffprobe:** Packaged ffprobe across Windows, macOS, and Linux verifies output duration, stream validity, and audio/video sync before completing delivery.
- **Export performance & stability:** Hardware encoder surface re-acquisition per frame on Windows and buffer pooling prevent memory exhaustion during long exports or GIF rendering. Linux compositor export decoding safety hardened.

### Publishing/compliance

- **Direct social publishing:** Export and publish directly to YouTube, Facebook Pages, Instagram Reels, and TikTok from the export dialog.
- **Custom cover picker:** Choose an explicit image file for video cover thumbnails during export and social publishing, with verified path confinement and inclusion in publish kits.
- **TikTok Content Sharing Guidelines:** Compliant with TikTok's sharing guidelines, including creator info verification, commercial and branded content disclosure notices, duration checks, and live processing status updates.
- **Resumable uploads:** Interrupted YouTube uploads automatically resume from the last committed chunk without restarting from the beginning.
- **Persistent schedule queue:** Schedule posts for future publication. The queue persists across app restarts, retries temporary failures, and flags missed posts if the app was closed when a post was due.
- **Publish recovery & error clarity:** Scheduled jobs are claimed atomically with clear reasons when rescheduling or cancellation cannot proceed, and failure codes are fully localized across all 15 locales.
- **Publish kits:** Export complete publication packages containing the final video, cover thumbnail, subtitle sidecars, and platform post copy into a designated folder with traversal protection.
- **Secure OAuth & token lifecycle:** Dedicated, isolated Chromium session partition (`persist:publish-oauth`) for OAuth authentication; branded loopback confirmation pages; automatic server token revocation upon account disconnection with a persistent retry queue for offline states.
- **Provider status feedback:** Real-time visibility into post processing status, including pending TikTok encoding, detected Instagram container errors, and early prevention of 0-byte uploads.

### Transcription

- **Subtitle file import:** Import existing `.srt` and `.vtt` subtitle files directly into the timeline as timed captions without re-running speech recognition. Supports UTF-8 and BOM-less UTF-16.
- **CJK caption wrapping:** Natural line wrapping and display-width calculations for Chinese, Japanese, and Korean character sets and punctuation.
- **Auto Clip:** Intelligent candidate clip generation from long transcripts with chunked analysis, face-aware scoring, duration filtering (e.g. 15s, 30s, 60s), and structured candidate ranking.
- **AI Voiceover & Dubbing:** Text-to-speech generation with Gemini and Grok (xAI) alongside OpenAI; upfront cost estimates based on model rates; disk caching of unchanged lines to prevent duplicate generation costs.
- **Speech clarity & audio ducking:** Speech-presence equalization maintains vocal clarity and intelligibility over ducked background music.
- **Local Whisper speech recognition:** Transcribe recordings offline on your machine with per-project vocabulary glossaries and CTC word-level alignment. Whisper models download on first use from Hugging Face, while CTC aligners are fetched from Clipey release assets.

### Security hardening

- **Verified file handle architecture:** Media readers and decoders operate on canonical verified file handles opened with `O_NOFOLLOW | O_NONBLOCK` (and `dev`/`ino` verification on Windows) within approved directories. Decoders are fed via `pipe:0` or private restricted temporary copies, closing link traversal and TOCTOU vulnerabilities.
- **Native compositor path authorization:** Every asset path accessed or written by the native compositor is explicitly authorized against the active project document, preventing arbitrary file disclosure or output overwrites.
- **IPC sender validation:** Every IPC communication channel validates that incoming messages originate strictly from authorized Clipey application windows.
- **Sandboxing & Electron security fuses:** Every renderer window runs sandboxed. Packaged builds enforce Electron security fuses to disable Node.js execution arguments and protect runtime code integrity.
- **Private-network URL checks:** URLs pasted for link import and external thumbnail requests are pre-screened to reject loopback addresses, private RFC 1918/6890 ranges, and link-local destinations. This checks the submitted URL before download; it does not prevent a public URL from later redirecting to a private address. External yt-dlp path overrides are disabled in production builds.
- **Web-demuxer file worker CSP:** Demuxing file workers run in isolation under strict Content Security Policy directives.
- **Credential & data protection:** Account access tokens and API keys are stored in the system encrypted vault using asynchronous disk I/O with generation-tagged caching and cross-process `PathRwLock` guards. Diagnostics and CLI/MCP errors redact personal paths and secrets; diagnostic project-state output is limited to non-content metadata.
- **Publish kit folder confinement:** Publish kit generation enforces path confinement, refusing symlinks or junctions that resolve outside the selected destination directory.

### Accessibility

- **High-contrast focus indicators:** 3:1 minimum contrast ratio focus rings on all interactive elements across both dark and light color themes.
- **Screen reader live announcements:** ARIA live regions announce background progress and status changes, including export completion, publish queue events, subtitle export, and transcription progress.
- **Full keyboard navigation:** Complete keyboard support for timeline playhead scrubbing, pan window adjustments, zoom pills, publish mode tabs, and export preset radio selections.
- **Accessible form controls:** Explicit ARIA labels, descriptive roles, and accessible names for audio/video source selectors, language pickers, duration options, speed adjustments, and MCP toggles.
- **Modal focus traps:** Dialogs and confirmation prompts trap focus inside their shells and return focus to the triggering element upon dismissal.

### Localization

- **Comprehensive 15-language coverage:** Fully translated across 15 locales (English, Brazilian Portuguese, Spanish, French, German, Italian, Japanese, Korean, Russian, Simplified Chinese, Traditional Chinese, Arabic, Turkish, Vietnamese, and Czech).
- **Standardized technical terminology:** Consistent vocabulary across locales, including standardized transcript terminology in Arabic (التفريغ الصوتي), Russian (расшифровка), Traditional Chinese (逐字稿), Vietnamese (bản chép lời), Turkish (Transkript), and Korean (대본), plus informal register (du/dein) in German across relaunch dialogs and settings.
- **UI layout fit & truncation prevention:** Adjusted tab and button labels in French and Russian to prevent text clipping; delivery preset descriptions kept within container bounds; parameterized templates replace awkward concatenated strings.
- **Intl date & number formatting:** Project titles and generated speech cost estimates format dates, numbers, and currencies according to the active locale.

### Performance

- **Faster application startup:** AI agent libraries are kept out of the main startup bundle; first-run checks use a single asynchronous pass, and settings, announcements, and mobile state load without blocking window startup.
- **Smoother editor runtime:** Stabilized React `useMemo` hooks and list keys on hot playback and scrubbing render paths; structural sharing in timeline undo state to reduce heap memory usage; cached application settings by file mtime/size/ino.
- **Optimized telemetry processing:** Quantized gamepad stick axes, capped overlay serialization payloads under 2 MB, and unified image deduplication tables by SHA-256 to eliminate redundant memory overhead during recording.
- **Streamlined export memory:** Bounded audio mastering working memory, native CLI voiceover pipeline, and 32 MB in-memory source threshold for export decoding.
- **Accelerated face tracking:** Binary search acceleration for face bounding box lookup per timeline clip.

### Packaging

- **Multi-architecture binaries:** Native builds for Windows x64 (`Clipey.Setup.1.15.0-x64.exe`) and Windows on Arm (`Clipey.Setup.1.15.0-arm64.exe`); macOS Apple Silicon (`Clipey-macOS-Apple-Silicon-1.15.0.dmg`) and Intel (`Clipey-macOS-Intel-1.15.0.dmg`); and Linux AppImage, `.deb`, `.rpm`, and `.pacman` packages.
- **Bundled media diagnostics:** Pre-staged, bundled ffprobe utility across Windows, macOS, and Linux for export verification.
- **Update channels:** Opt-in beta update channel available via the system tray menu with downgrade protection and cross-channel race prevention.
- **In-app announcements:** Streamed updates from `clipey.com.br/announcements.json` with payload size caps.
- **CLI and MCP error details:** Common project, recording, and frame-inspection failures return stable error codes and actionable messages without exposing call stacks or private paths.
- **CLI improvements:** The command-line interface answers `--version` and rejects unknown leading flags.

### Upgrading

- **One-time welcome for new installs:** The welcome flow is not shown again to existing 1.14 users upgrading to 1.15. Fresh profiles still receive the first-run welcome.

### macOS setup

- **macOS 15 Sequoia first launch:** If Gatekeeper blocks the unsigned app, use System Settings > Privacy & Security > Open Anyway, as described in the installation instructions.

### Mobile companion

- **Mobile companion:** Connect a phone or tablet from Settings. The desktop host is off by default and pairs with a QR code and a short code. Android installs by APK sideload; iOS installs as a PWA over the local network. The phone can preview, edit, export, publish, and run auto clip only while the desktop allows it.

### Next

- **Generative AI studio:** Planned for a later version as a hosted media-forge client.

### Known limitations

- **Code signing:** Windows and macOS installers are currently unsigned (no paid Apple Developer or Microsoft Authenticode certificate in 1.15.0). Windows SmartScreen will show a warning on first run (click "More info" → "Run anyway"); macOS Gatekeeper requires a one-time "Open Anyway" approval in System Settings. See `docs/releases/code-signing-roadmap.md` for our signing roadmap.
- **macOS update mechanism:** Unsigned macOS builds cannot update in-place via Squirrel. When an update is detected, Clipey provides a direct "Download the new .dmg" button to replace the app bundle in Applications without losing settings or projects.
- **Linux unsigned status & verification:** Linux packages and AppImages are unsigned. Downloads can be verified using the SHA-512 checksum published in `latest-linux.yml`.
- **Linux transcription backend:** Local Whisper speech recognition on Linux uses Vulkan when compatible hardware and drivers (such as Mesa Vulkan drivers) are available, falling back to CPU execution otherwise.
- **Third-party platform reviews:** TikTok, Meta, and Google app verifications are ongoing; connecting publishing accounts may show an unverified app banner in external authorization screens.
- **TikTok server revocation:** Disconnecting a TikTok account logs a retry warning if the auth broker's server revocation route is not yet deployed; Clipey retains the revocation intent and retries automatically.
- **Model downloads:** Speech recognition models (~264 MB) are fetched on first use from Hugging Face; CTC word-alignment models are downloaded on demand from Clipey release assets.
