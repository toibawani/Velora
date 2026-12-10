# Audio notes

## Generating audio
Run `npm run languages:audio -- --lang fa` with `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` set in the process environment.

- Default voice: `fa-IR-DilaraNeural`.
- Optional voice: `fa-IR-FaridNeural` via `--voice farid`.
- Output: `public/audio/fa/<itemId>.mp3`.
- Existing files are skipped.
- `--dry-run` prints the total character count without calling the service.
- The script refuses to run when the total character count exceeds 100,000.

## Redistribution terms
Based on Microsoft Q&A answers dated 2026 and the Azure Product Terms:

- Output from a **paid (S0) Azure Speech resource** using **prebuilt neural voices** may be used commercially and redistributed, including shipping generated MP3 files in an app.
- The same explicit right is **not** granted for the free (F0) tier. Use S0 for production audio.
- You must hold the rights to the submitted text.
- Disclose that the voice is synthetic.
- Do not use the output to train or improve a competing text-to-speech service.
- Custom and personal voices have extra voice-talent consent requirements; this project uses prebuilt voices only.

## Commit policy
Do not commit generated audio files until explicitly approved. Keep keys in the process environment only; never in client code or commits.
