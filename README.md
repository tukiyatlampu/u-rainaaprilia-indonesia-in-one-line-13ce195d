[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/tukiyatlampu/u-rainaaprilia-indonesia-in-one-line-13ce195d/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/tukiyatlampu/u-rainaaprilia-indonesia-in-one-line-13ce195d/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)

# Indonesia in One Line

- Bounty: `u-rainaaprilia-indonesia-in-one-line-13ce195d`
- Deadline: 07 Des 2026 23:00 WIB (2026-12-07T16:00:00Z) — hadiah $2
- Entry fee: GRATIS (terverifikasi: `no_entry_fee`)

## Entry terpilih (`entry.txt`, 198 karakter, 1 baris)

> In Indonesia's Leuser rainforest, guide Rudi whispers, 'Three.' You count two orangutans, then spot a tiny hand gripping its mother's fur. You've never been happier to be left out of a family photo.

Satu scene terhitung, bukan daftar metafora: hitungan "Three" memaksa
pembaca mencari orangutan ketiga, yang ternyata tangan bayi di bulu
induknya; penutupnya membalik rasa tersisih jadi keinginan ikut hadir.

## Judge (gpt-6.1-sol Mode MAX, 6 kandidat baru + entry lama, skala jujur)

- Terpilih (Leuser/orangutan): **85/100** — "The count drives an actual
  reveal and the family-photo reversal makes exclusion desirable."
- Runner-up: Bromo coffee 80/100, Solo shadow play 77/100, Raja Ampat
  manta 73/100, midnight satay 70/100, Jakarta chess 67/100.
- Entry lama (Borobudur/sambal/boatman, 124 karakter): **56/100** pada
  skala jujur ini — montage tiga metafora tanpa hitungan, penutup pantai
  generik. (Skor 92/100 sebelumnya dari pass lama yang inflasi; diganti.)

## Cara jalan

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` (Node, tanpa dependensi) memvalidasi gate 1–280 karakter
(dihitung per code point), satu baris, plain text, kalimat selesai, lalu
menulis `entry.txt` + newline ke `$MAKEFUN_OUTPUT_DIR` (default
`/output`), chmod 644, dan round-trip read-back.

## Checklist requirements

- [x] Satu baris, maks 280 karakter → 198 karakter
- [x] Mempromosikan Indonesia (hutan Leuser, orangutan, guide lokal)
- [x] Vivid + persuasif, bikin pembaca ingin booking flight
- [x] Plain text, original
- [x] `main.ts` menulis `entry.txt` ke `$MAKEFUN_OUTPUT_DIR`, byte-identik
- [x] `.makefun/owner.json` 58 byte (wallet Tia)
- [x] `prompt.txt` = teks tugas
- [ ] Push GitHub + submit — tugas parent (JANGAN dilakukan worker)
