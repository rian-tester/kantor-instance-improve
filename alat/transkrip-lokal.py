#!/usr/bin/env python3
"""Transkrip suara lokal pakai faster-whisper (CPU).

Pakai: bin/venv/bin/python alat/transkrip-lokal.py <audio-atau-video> [--model small] [--bahasa id]
Hasil: masuk/transcripts/<nama>.txt dan <nama>.json (dengan waktu per kalimat).
Model diunduh sekali ke bin/model-whisper/.
"""
import argparse
import json
import os
import sys

AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('berkas')
    ap.add_argument('--model', default='small', choices=['tiny', 'base', 'small', 'medium'])
    ap.add_argument('--bahasa', default=None, help='id, en, dst. Kosong = deteksi otomatis')
    a = ap.parse_args()
    if not os.path.isfile(a.berkas):
        sys.exit(f'Berkas gak ada: {a.berkas}')
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device='cpu', compute_type='int8',
                         download_root=os.path.join(AKAR, 'bin', 'model-whisper'))
    segmen, info = model.transcribe(a.berkas, language=a.bahasa, vad_filter=True)
    baris = [{'mulai': round(s.start, 2), 'selesai': round(s.end, 2), 'teks': s.text.strip()} for s in segmen]
    nama = os.path.splitext(os.path.basename(a.berkas))[0]
    keluar = os.path.join(AKAR, 'masuk', 'transcripts')
    os.makedirs(keluar, exist_ok=True)
    with open(os.path.join(keluar, nama + '.txt'), 'w') as f:
        f.write('\n'.join(b['teks'] for b in baris) + '\n')
    with open(os.path.join(keluar, nama + '.json'), 'w') as f:
        json.dump({'bahasa': info.language, 'durasi': round(info.duration, 2), 'segmen': baris}, f, ensure_ascii=False, indent=1)
    print(f"{len(baris)} kalimat, bahasa {info.language}, {round(info.duration, 1)} dtk -> masuk/transcripts/{nama}.txt")


if __name__ == '__main__':
    main()
