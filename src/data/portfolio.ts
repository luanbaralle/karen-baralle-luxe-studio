export type PortfolioItem = {
  id: string;
  src: string;
};

const jpgModules = import.meta.glob<string>("../assets/Portfolio/*.jpg", {
  eager: true,
  import: "default",
});

const jpegModules = import.meta.glob<string>("../assets/Portfolio/*.jpeg", {
  eager: true,
  import: "default",
});

const portfolioModules = { ...jpgModules, ...jpegModules };

function sortKey(path: string): number {
  const plus = path.match(/\+(\d+)\./);
  if (plus) return -1000 + Number(plus[1]);

  const match = path.match(/(\d+)\.jpe?g$/i);
  return match ? Number(match[1]) : 9999;
}

function fileId(path: string): string {
  const plus = path.match(/\+(\d+)\./);
  if (plus) return `portfolio-plus-${plus[1]}`;
  const match = path.match(/(\d+)\.jpe?g$/i);
  return match ? `portfolio-${match[1]}` : path;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = Object.entries(portfolioModules)
  .sort(([a], [b]) => sortKey(a) - sortKey(b))
  .map(([path, src]) => ({
    id: fileId(path),
    src,
  }));
