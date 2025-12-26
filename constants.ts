
import { Position, PlayerProfile } from './types';

export const PLAYERS: PlayerProfile[] = [
  {
    id: '1',
    name: 'Andi Saputra',
    position: Position.PG,
    number: '#10',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p1/200/200',
    age: 24,
    country: 'Indonesia',
    height: '185 cm',
    weight: '80 kg',
    wingspan: '190 cm',
    avgPts: 18.5,
    avgReb: 4.2,
    avgAst: 6.8,
    seasonStats: {
      games: 25, pts_g: 18.5, rb_g: 4.2, ast_g: 6.8, blk_g: 0.2, stl_g: 1.5,
      fg: 6.5, fga: 14.2, fg_pct: '45.7%', three_p: 2.1, three_pa: 5.5, three_p_pct: '38.2%',
      ft: 3.4, fta: 4.0, ft_pct: '85.0%', tpg: 2.5
    },
    recentPerformance: [
      { date: '2025-01-10', opponent: 'Satria Muda', min: 35, pts: 21, reb: 6, ast: 9, stl: 2, blk: 1, tov: 3, fg_pct: '56%', three_p_pct: '47%', eff: 28 },
      { date: '2025-01-15', opponent: 'Prawira Bandung', min: 32, pts: 19, reb: 4, ast: 7, stl: 1, blk: 0, tov: 3, fg_pct: '48%', three_p_pct: '39%', eff: 21 },
      { date: '2025-01-18', opponent: 'Bali United', min: 31, pts: 25, reb: 3, ast: 5, stl: 3, blk: 1, tov: 4, fg_pct: '54%', three_p_pct: '48%', eff: 24 },
      { date: '2025-01-22', opponent: 'RANS Simba', min: 33, pts: 18, reb: 4, ast: 6, stl: 1, blk: 0, tov: 2, fg_pct: '49%', three_p_pct: '43%', eff: 20 },
      { date: '2025-01-26', opponent: 'Dewah United', min: 34, pts: 22, reb: 5, ast: 8, stl: 2, blk: 0, tov: 3, fg_pct: '51%', three_p_pct: '45%', eff: 27 },
    ]
  },
  {
    id: '2',
    name: 'Budi Santoso',
    position: Position.SG,
    number: '#0',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p2/200/200',
    age: 22,
    country: 'Indonesia',
    height: '192 cm',
    weight: '85 kg',
    wingspan: '198 cm',
    avgPts: 14.2,
    avgReb: 3.5,
    avgAst: 2.1,
    seasonStats: {
      games: 25, pts_g: 14.2, rb_g: 3.5, ast_g: 2.1, blk_g: 0.4, stl_g: 1.2,
      fg: 5.2, fga: 11.5, fg_pct: '45.2%', three_p: 2.8, three_pa: 6.2, three_p_pct: '45.1%',
      ft: 1.0, fta: 1.2, ft_pct: '83.3%', tpg: 1.5
    },
    recentPerformance: [
      { date: '2025-01-10', opponent: 'Satria Muda', min: 28, pts: 15, reb: 3, ast: 2, stl: 1, blk: 0, tov: 1, fg_pct: '44%', three_p_pct: '50%', eff: 14 },
      { date: '2025-01-15', opponent: 'Prawira Bandung', min: 30, pts: 18, reb: 4, ast: 1, stl: 2, blk: 1, tov: 2, fg_pct: '50%', three_p_pct: '40%', eff: 17 },
    ]
  },
  {
    id: '3',
    name: 'Rizky Pratama',
    position: Position.SF,
    number: '#7',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p3/200/200',
    age: 27,
    country: 'Indonesia',
    height: '198 cm',
    weight: '92 kg',
    wingspan: '205 cm',
    avgPts: 12.5,
    avgReb: 6.8,
    avgAst: 3.2,
    seasonStats: {
      games: 24, pts_g: 12.5, rb_g: 6.8, ast_g: 3.2, blk_g: 0.8, stl_g: 1.1,
      fg: 4.8, fga: 10.2, fg_pct: '47.1%', three_p: 1.2, three_pa: 3.5, three_p_pct: '34.2%',
      ft: 1.7, fta: 2.5, ft_pct: '68.0%', tpg: 1.8
    },
    recentPerformance: [
      { date: '2025-01-10', opponent: 'Satria Muda', min: 32, pts: 14, reb: 8, ast: 4, stl: 1, blk: 1, tov: 2, fg_pct: '46%', three_p_pct: '33%', eff: 19 },
    ]
  },
  {
    id: '4',
    name: 'Dimas Setiawan',
    position: Position.PF,
    number: '#15',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p4/200/200',
    age: 25,
    country: 'Indonesia',
    height: '201 cm',
    weight: '100 kg',
    wingspan: '208 cm',
    avgPts: 10.8,
    avgReb: 8.5,
    avgAst: 1.5,
    seasonStats: {
      games: 25, pts_g: 10.8, rb_g: 8.5, ast_g: 1.5, blk_g: 1.2, stl_g: 0.6,
      fg: 4.2, fga: 8.5, fg_pct: '49.4%', three_p: 0.5, three_pa: 1.5, three_p_pct: '33.3%',
      ft: 1.9, fta: 2.8, ft_pct: '67.8%', tpg: 2.1
    },
    recentPerformance: []
  },
  {
    id: '5',
    name: 'Eko Wahyudi',
    position: Position.C,
    number: '#99',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p5/200/200',
    age: 29,
    country: 'Indonesia',
    height: '208 cm',
    weight: '115 kg',
    wingspan: '215 cm',
    avgPts: 9.5,
    avgReb: 10.2,
    avgAst: 1.1,
    seasonStats: {
      games: 20, pts_g: 9.5, rb_g: 10.2, ast_g: 1.1, blk_g: 2.1, stl_g: 0.4,
      fg: 3.8, fga: 6.5, fg_pct: '58.5%', three_p: 0.0, three_pa: 0.1, three_p_pct: '0%',
      ft: 1.9, fta: 3.5, ft_pct: '54.3%', tpg: 1.2
    },
    recentPerformance: []
  },
  {
    id: '6',
    name: 'Kevin Wijaya',
    position: Position.PG,
    number: '#3',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p6/200/200',
    age: 21,
    country: 'Indonesia',
    height: '180 cm',
    weight: '75 kg',
    wingspan: '182 cm',
    avgPts: 6.2,
    avgReb: 1.5,
    avgAst: 3.8,
    seasonStats: {
      games: 15, pts_g: 6.2, rb_g: 1.5, ast_g: 3.8, blk_g: 0.0, stl_g: 0.9,
      fg: 2.1, fga: 5.2, fg_pct: '40.4%', three_p: 1.0, three_pa: 2.8, three_p_pct: '35.7%',
      ft: 1.0, fta: 1.2, ft_pct: '83.3%', tpg: 1.8
    },
    recentPerformance: []
  },
  {
    id: '7',
    name: 'Fajar Nugraha',
    position: Position.SG,
    number: '#11',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p7/200/200',
    age: 23,
    country: 'Indonesia',
    height: '188 cm',
    weight: '82 kg',
    wingspan: '190 cm',
    avgPts: 8.4,
    avgReb: 2.2,
    avgAst: 1.8,
    seasonStats: {
      games: 22, pts_g: 8.4, rb_g: 2.2, ast_g: 1.8, blk_g: 0.1, stl_g: 0.7,
      fg: 3.0, fga: 7.1, fg_pct: '42.3%', three_p: 1.5, three_pa: 4.0, three_p_pct: '37.5%',
      ft: 0.9, fta: 1.1, ft_pct: '81.8%', tpg: 1.1
    },
    recentPerformance: []
  },
  {
    id: '8',
    name: 'Hendra Kurniawan',
    position: Position.SF,
    number: '#23',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p8/200/200',
    age: 26,
    country: 'Indonesia',
    height: '195 cm',
    weight: '88 kg',
    wingspan: '200 cm',
    avgPts: 7.5,
    avgReb: 4.5,
    avgAst: 2.0,
    seasonStats: {
      games: 25, pts_g: 7.5, rb_g: 4.5, ast_g: 2.0, blk_g: 0.5, stl_g: 0.8,
      fg: 2.8, fga: 6.2, fg_pct: '45.2%', three_p: 0.8, three_pa: 2.2, three_p_pct: '36.4%',
      ft: 1.1, fta: 1.5, ft_pct: '73.3%', tpg: 1.4
    },
    recentPerformance: []
  },
  {
    id: '9',
    name: 'Doni Tata',
    position: Position.PF,
    number: '#45',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p9/200/200',
    age: 24,
    country: 'Indonesia',
    height: '203 cm',
    weight: '105 kg',
    wingspan: '210 cm',
    avgPts: 5.8,
    avgReb: 5.2,
    avgAst: 0.8,
    seasonStats: {
      games: 18, pts_g: 5.8, rb_g: 5.2, ast_g: 0.8, blk_g: 0.9, stl_g: 0.3,
      fg: 2.2, fga: 4.5, fg_pct: '48.9%', three_p: 0.1, three_pa: 0.4, three_p_pct: '25.0%',
      ft: 1.3, fta: 2.0, ft_pct: '65.0%', tpg: 0.9
    },
    recentPerformance: []
  },
  {
    id: '10',
    name: 'Agung Laksono',
    position: Position.C,
    number: '#55',
    team: 'Pelita Jaya',
    photoUrl: 'https://picsum.photos/seed/p10/200/200',
    age: 22,
    country: 'Indonesia',
    height: '210 cm',
    weight: '110 kg',
    wingspan: '218 cm',
    avgPts: 4.5,
    avgReb: 6.1,
    avgAst: 0.5,
    seasonStats: {
      games: 12, pts_g: 4.5, rb_g: 6.1, ast_g: 0.5, blk_g: 1.5, stl_g: 0.2,
      fg: 1.8, fga: 3.2, fg_pct: '56.3%', three_p: 0.0, three_pa: 0.0, three_p_pct: '0%',
      ft: 0.9, fta: 1.8, ft_pct: '50.0%', tpg: 0.7
    },
    recentPerformance: []
  }
];
