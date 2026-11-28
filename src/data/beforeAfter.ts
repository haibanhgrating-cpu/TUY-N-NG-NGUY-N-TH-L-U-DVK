// Ảnh từ 2 thư mục Google Drive (đã chia sẻ "Bất kỳ ai có đường liên kết"):
// TRƯỚC: https://drive.google.com/drive/folders/1qxcoK0XtORmcipC0y6fqgrvNUIA_Wrdy
// SAU:   https://drive.google.com/drive/folders/1z_QmWlduatmVnVLfGlLKy_Ow0NEMCUoY

export const BEFORE_PHOTO_IDS: string[] = [
  '1KsWwDeSGeiaLHCblZb_fgDLGSo1vzyPv',
  '11GXDi3sDLwp3sx_9PnkZHH12LgnwL_Sd',
  '1qBaielzuH_k-nRM9vP9GcpX_trro9wea',
  '1-npTxCh-asUS4d4GNnP5k1Czciv9Ahnr',
  '11CJKhHMbTiyCTi62HChdXvqbeslIA5U8',
  '1fPGwJfLpBBPuj9Ma1CPdnZWFbl-cwj6F',
  '19eYe6UbDMF9s1JyphzpgOCv0MI2YW65k',
  '1kkXhMidir91SGQMkoblHgQSRRLpTIRXK',
  '10z4FD59Gt1CHHR9JYDrpHeNRvty-zZTA',
  '1lZCiE7LvTk2yus5nIn67NOcJ-7uIvmNQ',
  '1cqrndBtqeCmfScphTzCexVX01ZLAGLHF',
  '1vmTjvTB6cFAm0Pe5fJRDce0TTxl5isdE',
  '1Tqw-zNsMt8cybUCaIkPGUMoF69xEtq5t',
  '1qO6uwNAGSGwkAE0LIdrcvqq2hmb1EYYm',
  '1cV61Wik2skD12mVoVCl5GHTu1ADRpury',
];

export const AFTER_PHOTO_IDS: string[] = [
  '1Ak-7dn-zW81ri-aFS4-icuQ2yG47uGVD',
  '1_rha9mkOpT6Weh0K12rKOFSAs98FCbxZ',
  '1Q1nulMrT20CLiEfWHv82-tBuH4F_iGOd',
  '1FyX7pg0lUyDWQE4lL9rgCqOgAkgEQ14U',
  '1aM5oVfc35vLzl4bPZQSfo43X2Jcy9-Rz',
  '10nLzxBszZBfeMco-q--5PCfDohmsFeKM',
  '1wvzjEK2qVoWdFn73JNbaEMmqbVFGjgDs',
  '1OOaTL_juFR-SS6QvXd53_vCQRM_dn6lq',
  '1_ODKEsdQpo9hg_2FJarX_lQW0pBVmTKN',
  '1prN3ZKa1m3UA1UyFqJjNY8i9JpeT_Sku',
  '1p9bBAfeTxmZU8YVCweT4v-7vkC8wpA5_',
  '16Sf1Mb0NSfPEfaDx83Ma7Be79RoTldYs',
  '16y2i1m8Yh1EcbDIbRKuvLRoAEkLWyBpM',
  '162hshxFGFE1j6cUf8pCfDWLJX_xcYGHd',
  '1QOhHo752pkYH6jJJmnffbxpbvN39jRCd',
  '1GnBT7LAiYO73NI481vXX-BZbN0EAgdJF',
  '1u-Mdhm1Bu6Fx77UyGYB7ANKnUqwZEywt',
  '1m5XxDbHOO3r9EXIXjF9oEiB5RLo_YFkg',
  '1p77cCBcqOb7HMjAZ8nanARn5JyqGqIUG',
  '12izde3Bh0KKCfEdkQPvcY4sJxpTa3eqa',
  '13uOL9D9euh5SDsR8IBe0sjsPmgTKoZnC',
];

export function driveImage(id: string, width: number): string {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}
