#!/usr/bin/env python3
"""Analisis musik/audio pakai librosa: BPM, estimasi key, energi, kecerahan, waktu beat.

Pakai: bin/venv/bin/python alat/musik-analisis.py <audio-atau-video>
Hasil: masuk/music-analysis/<nama>-music.json
"""
import json
import os
import sys

AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
NADA = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
MAYOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88]
MINOR = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17]


def main():
    if len(sys.argv) != 2 or not os.path.isfile(sys.argv[1]):
        sys.exit('Pakai: bin/venv/bin/python alat/musik-analisis.py <berkas audio>')
    import librosa
    import numpy as np
    import subprocess
    import tempfile
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, 'a.wav')
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-vn', '-ac', '1', '-ar', '22050', wav])
        if r.returncode != 0 or not os.path.isfile(wav):
            sys.exit('Gagal ambil audio (berkas tanpa suara?)')
        y, sr = librosa.load(wav, sr=22050, mono=True)
    if float(np.abs(y).max()) < 1e-4:
        sys.exit('Audio senyap (tidak ada suara/musik), analisis dilewati.')
    tempo, beat =librosa.beat.beat_track(y=y, sr=sr)
    waktu = librosa.frames_to_time(beat, sr=sr)
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr).mean(axis=1)
    best = (-2, '')
    for i in range(12):
        for profil, mode in ((MAYOR, 'mayor'), (MINOR, 'minor')):
            c = float(np.corrcoef(chroma, np.roll(profil, i))[0, 1])
            if c > best[0]:
                best = (c, f'{NADA[i]} {mode}')
    hasil = {
        'durasi_dtk': round(float(len(y) / sr), 2),
        'bpm': round(float(np.atleast_1d(tempo)[0]), 1),
        'key_estimasi': best[1],
        'key_keyakinan': round(best[0], 2),
        'energi_rms_rata2': round(float(librosa.feature.rms(y=y).mean()), 4),
        'kecerahan_hz': round(float(librosa.feature.spectral_centroid(y=y, sr=sr).mean()), 0),
        'waktu_beat_dtk': [round(float(t), 2) for t in waktu[:64]],
    }
    nama = os.path.splitext(os.path.basename(sys.argv[1]))[0]
    keluar = os.path.join(AKAR, 'masuk', 'music-analysis')
    os.makedirs(keluar, exist_ok=True)
    with open(os.path.join(keluar, nama + '-music.json'), 'w') as f:
        json.dump(hasil, f, indent=1)
    print(f"BPM {hasil['bpm']}, key {hasil['key_estimasi']}, {hasil['durasi_dtk']} dtk -> masuk/music-analysis/{nama}-music.json")


if __name__ == '__main__':
    main()
