import hub from "@/hub.json";

// Ficha da página: o hub lê o mesmo hub.json, então nome e descrição ficam iguais nos dois lugares.
export const site = hub;

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const hubUrl = process.env.NEXT_PUBLIC_HUB_URL ?? "https://wenderu00.github.io/hub/";

// Caminho de arquivo em /public. O export estático não prefixa o basePath em <img> e afins.
export function asset(path: string) {
  return `${basePath}/${path.replace(/^\//, "")}`;
}
