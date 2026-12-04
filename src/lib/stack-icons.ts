import {
  siDocker,
  siGithubactions,
  siGo,
  siMongodb,
  siMysql,
  siNewrelic,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siRedis,
  siSonarqubeserver,
  siSwagger,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

// Brand icons for stack items, keyed by the exact item name used in
// `stack.groups` (identical in en.ts and es.ts). Items without a brand icon
// (concepts, AWS services) are intentionally left out and render as plain text.
export const stackIcons: Record<string, SimpleIcon> = {
  Go: siGo,
  PHP: siPhp,
  "Node.js": siNodedotjs,
  Python: siPython,
  Java: siOpenjdk,
  TypeScript: siTypescript,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Docker: siDocker,
  "GitHub Actions": siGithubactions,
  "New Relic": siNewrelic,
  SonarQube: siSonarqubeserver,
  "Swagger/OpenAPI": siSwagger,
};
