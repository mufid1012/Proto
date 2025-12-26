
export enum Position {
  PG = 'Point Guard',
  SG = 'Shooting Guard',
  SF = 'Small Forward',
  PF = 'Point Forward',
  C = 'Center'
}

export interface PlayerStats {
  date: string;
  opponent: string;
  min: number;
  pts: number;
  reb: number;
  ast: number;
  stl: number;
  blk: number;
  tov: number;
  fg_pct: string;
  three_p_pct: string;
  eff: number;
}

export interface PlayerProfile {
  id: string;
  name: string;
  position: Position;
  number: string;
  team: string;
  photoUrl: string;
  age: number;
  country: string;
  height: string;
  weight: string;
  wingspan: string;
  avgPts: number;
  avgReb: number;
  avgAst: number;
  seasonStats: {
    games: number;
    pts_g: number;
    rb_g: number;
    ast_g: number;
    blk_g: number;
    stl_g: number;
    fg: number;
    fga: number;
    fg_pct: string;
    three_p: number;
    three_pa: number;
    three_p_pct: string;
    ft: number;
    fta: number;
    ft_pct: string;
    tpg: number;
  };
  recentPerformance: PlayerStats[];
}

export type TabType = 'Dashboard' | 'Statistik Pemain' | 'Perbandingan Pemain' | 'Laporan Scout' | 'Pemain & Calon Pemain' | 'Assign Calon Pemain';
