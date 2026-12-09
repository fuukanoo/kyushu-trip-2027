/* 天気
   旅行日が予報の届く範囲より遠いので、その土地の「平年値」を出す。予報とは書かない。
   出発が近づき Open-Meteo の予報範囲に入った日は、自動で実予報に切り替わる（app.js の loadWx）。
   平年値は気象庁の平年値（1991–2020）の概数。 */
window.WX = {
  loc: {
    km: { name: '熊本', lat: 32.8032, lon: 130.7079 },
    mz: { name: '宮崎', lat: 31.9111, lon: 131.4239 },
    kg: { name: '鹿児島', lat: 31.5603, lon: 130.5581 },
    yk: { name: '屋久島', lat: 30.3833, lon: 130.6583 },
    am: { name: '奄美', lat: 28.3789, lon: 129.4950 }
  },
  normals: {
    km: [ { from: '03-01', to: '03-31', hi: 17, lo: 6, sky: 'sun', span: '3月', src: 'jma' } ],
    mz: [ { from: '03-01', to: '03-31', hi: 18, lo: 7, sky: 'sun', span: '3月', src: 'jma' } ],
    kg: [ { from: '03-01', to: '03-31', hi: 18, lo: 9, sky: 'sun', span: '3月', src: 'jma' } ],
    yk: [ { from: '03-01', to: '03-31', hi: 19, lo: 11, sky: 'cloud', span: '3月', src: 'jma' } ],
    am: [ { from: '03-01', to: '03-31', hi: 20, lo: 13, sky: 'cloud', span: '3月', src: 'jma' } ]
  },
  src: {
    jma: { t: '気象庁 平年値（1991–2020）の概数', u: 'https://www.data.jma.go.jp/stats/etrn/', at: '2026-12-09' },
    om: { t: 'Open-Meteo 天気予報 API', u: 'https://open-meteo.com/en/docs' }
  },
  byDate: {
    '2027-03-01': 'km',
    '2027-03-02': 'mz',
    '2027-03-03': 'kg',
    '2027-03-04': 'yk',
    '2027-03-05': 'am',
    '2027-03-06': 'am',
    '2027-03-07': 'am',
    '2027-03-08': 'am',
    '2027-03-09': 'kg'
  },
  note: {}
};