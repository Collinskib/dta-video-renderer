import { staticFile } from "remotion";

export interface SfxEvent {
  at_s: number;
  id: string;
}

export interface SceneSpec {
  id: string;
  index: number;
  title: string;
  type: string;
  params: Record<string, any>;
  sfx: SfxEvent[];
  start_s: number;
  end_s: number;
  duration_s: number;
  from_frame: number;
  duration_frames: number;
  chunks: string[];
}

export interface Caption {
  start_s: number;
  end_s: number;
  text: string;
}

export interface Manifest {
  production_id: string;
  title: string;
  source_article: string;
  fps: number;
  width: number;
  height: number;
  duration_s: number;
  duration_frames: number;
  narration: { master: string; chunks: { id: string; scene_no: number; start_s: number; duration_s: number; end_s: number; text: string }[] };
  captions: string | null;
  music: { bed: string; duck_db: number; fade_in_s: number; fade_out_s: number } | null;
  scenes: SceneSpec[];
  assets: string[];
}

export const loadManifest = async (): Promise<Manifest> => {
  const res = await fetch(staticFile("production.json"));
  if (!res.ok) throw new Error(`production.json fetch failed: ${res.status}`);
  return res.json();
};

export const loadCaptions = async (
  rel: string | null,
): Promise<Caption[]> => {
  if (!rel) return [];
  const res = await fetch(staticFile(`assets/${rel}`));
  if (!res.ok) return [];
  const data = await res.json();
  return data.captions ?? [];
};

export const asset = (rel: string) => staticFile(`assets/${rel}`);
export const sfxSrc = (id: string) => asset(`media/sfx/${id}.wav`);
