import { profile } from "./profile";
import type { Dictionary } from "./types";

export const es: Dictionary = {
  meta: {
    title: "Diego Martín Benítez · Senior Software Engineer",
    description:
      "Senior Software Engineer especializado en backend y sistemas distribuidos con Go y PHP. Pagos, pedidos, envíos y datos para e-commerce y fintech.",
    ogLocale: "es_PY",
  },
  nav: {
    cases: "Casos",
    openSource: "Open source",
    experience: "Experiencia",
    contact: "Contacto",
    switchLanguage: "Read in English",
  },
  hero: {
    location: "Asunción, Paraguay · Remoto",
    role: "Senior Software Engineer",
    tagline: "Backend y sistemas distribuidos",
    intro:
      "Más de 16 años construyendo software que tiene que seguir funcionando cuando algo sale mal: pagos, pedidos, envíos y los datos que los conectan. Go y PHP en producción.",
    primaryCta: "Ver casos",
    secondaryCta: "Contacto",
    cv: "Descargar CV",
  },
  summary: {
    title: "Resumen",
    paragraphs: [
      "Soy Analista de Sistemas con más de 16 años en desarrollo de software. Hoy trabajo en itti diseñando y evolucionando el backend en Go de umarket, un e-commerce multi-tenant: carritos, pedidos, pagos, envíos y la exportación de datos para analítica.",
      "Me especializo en backends escalables, microservicios y sistemas distribuidos sobre AWS, con arquitectura hexagonal, consistencia entre servicios, idempotencia y observabilidad.",
      "Participo de punta a punta: definición técnica, alineación con stakeholders, operación en producción, manejo de incidentes y post-mortems.",
    ],
    facts: [
      { label: "Experiencia", value: "16+ años" },
      { label: "Dominios", value: "E-commerce y fintech" },
      { label: "Formación", value: "Lic. en Análisis de Sistemas, Universidad Católica de Asunción" },
      { label: "Idiomas", value: "Español nativo, inglés técnico (B2)" },
    ],
  },
  stack: {
    title: "Stack",
    groups: [
      { label: "Lenguajes principales", items: ["Go", "PHP"] },
      { label: "Experiencia adicional", items: ["Node.js", "Python", "Java", "TypeScript"] },
      {
        label: "Cloud y datos",
        items: ["AWS Lambda", "S3", "SNS/SQS", "DynamoDB", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
      },
      {
        label: "Entrega y operación",
        items: ["Docker", "GitHub Actions", "New Relic", "SonarQube", "Swagger/OpenAPI"],
      },
      {
        label: "Arquitectura y prácticas",
        items: [
          "Microservicios",
          "Arquitectura hexagonal",
          "DDD",
          "Event-driven",
          "Idempotencia",
          "Testing",
        ],
      },
    ],
  },
  cases: {
    title: "Casos de trabajo",
    intro:
      "Microservicios en Go que llevan una compra del carrito al pedido pagado, el envío y la analítica. Son proyectos privados: describo el problema y el stack, no el código.",
    company: "umarket · itti",
    items: [
      {
        name: "Pagos",
        summary:
          "Fuente de verdad de cobros y reembolsos. Integración con pasarelas de pago locales, idempotencia en webhooks y conciliación, y sincronización del resultado del pago con pedidos, tanto en éxito como en fallo.",
        stack: ["Go", "Echo", "DynamoDB", "PostgreSQL", "SNS", "New Relic", "SonarQube", "Hexagonal"],
      },
      {
        name: "Pedidos y carritos",
        summary:
          "Dominios de orquestación y consumo del checkout. En carritos probé y validé los endpoints y los integré en pedidos: modelos de dominio, API REST y contratos de los que dependen los servicios downstream.",
        stack: ["Go", "Echo", "DynamoDB", "SNS/SQS", "New Relic", "Swagger", "testify"],
      },
      {
        name: "Envíos",
        summary:
          "Ciclo de vida con máquinas de estado validadas, auditoría de eventos y flujos operativos de alto volumen para entrega a domicilio y retiro en tienda.",
        stack: ["Go", "Echo", "DynamoDB", "SNS", "SQS", "New Relic", "Swagger"],
      },
      {
        name: "Data lake exporter",
        summary:
          "Alimenta la capa de analítica: extracción paginada multi-dominio (pedidos, pagos, envíos y sus eventos, catálogo, usuarios) a CSV en S3, con reintentos, feature flags y procesamiento paralelo por tenant.",
        stack: ["Go", "AWS S3", "AWS Lambda", "LocalStack", "New Relic"],
      },
    ],
    note: "Los repos open source de más abajo implementan estos mismos patrones con código propio y datos sintéticos.",
  },
  successCase: {
    title: "Caso de éxito",
    name: "Te Invitamos",
    role: "Co-owner · desde 2021",
    description:
      "Emprendimiento propio de invitaciones digitales para bodas, quinceaños y cumpleaños. Llevo la gestión del proyecto de software y la infraestructura.",
    highlights: [
      "Producto en producción con clientes reales",
      "Login social con Google, Facebook y Apple",
      "Gestión del proyecto e infraestructura de punta a punta",
    ],
    stack: ["PHP", "MySQL", "Google Sign-In", "Facebook Login", "Sign in with Apple"],
    note: "El código es privado.",
  },
  openSource: {
    title: "Open source",
    intro:
      "Repos públicos con código original y datos sintéticos. Cada uno incluye tests, CI con GitHub Actions, Docker y decisiones de diseño documentadas (ADRs).",
    linkLabel: "Ver en GitHub",
    repos: [
      {
        name: "go-shipment-state-machine",
        description:
          "Máquina de estados de envíos con tabla de transiciones explícita, guards, concurrencia optimista y log de auditoría append-only.",
        tags: ["Go", "Echo", "OpenAPI", "Docker"],
      },
      {
        name: "go-webhook-idempotency",
        description:
          "Receptor de webhooks de pagos con firma HMAC, idempotencia con inbox transaccional, outbox con reintentos y backoff con jitter.",
        tags: ["Go", "Echo", "PostgreSQL", "pgx"],
      },
      {
        name: "go-api-contract-tests",
        description:
          "Servicios de carritos y pedidos con tests de contrato OpenAPI de proveedor y consumidor, cobertura de contrato y colección Postman/newman.",
        tags: ["Go", "Echo", "OpenAPI", "Postman"],
      },
      {
        name: "go-data-exporter",
        description:
          "Exportador multi-tenant con paginación por cursor, worker pool, CSV gzip a S3 (LocalStack), reintentos, feature flags y manifest.",
        tags: ["Go", "Echo", "AWS S3", "LocalStack"],
      },
    ],
  },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        company: "itti",
        role: "Senior Software Engineer",
        period: "abr. 2023 – actualidad",
        location: "Remoto",
        description:
          "Backend en Go de umarket (umarket.com.py): carritos, pedidos, pagos, envíos y data lake exporter, sobre AWS con arquitectura hexagonal, aislamiento multi-tenant y observabilidad en New Relic.",
        stack: ["Go", "Echo", "DynamoDB", "MongoDB", "AWS", "New Relic", "SonarQube", "Hexagonal", "Microservices", "Event-driven", "Idempotency", "Testing", "DDD", "GitHub Actions", "Docker"],
      },
      {
        company: "Pagopar / Hendyla",
        role: "Full Stack Developer",
        period: "abr. 2023 – abr. 2025",
        location: "Remoto",
        description:
          "Integré Pagopar como pasarela de pago para tiendas en Wix. En Hendyla, mantenimiento y optimización de la plataforma, tests automatizados, observabilidad con New Relic, migración de la infraestructura desde DigitalOcean y pipelines de CI/CD con GitHub Actions.",
        stack: ["PHP", "MySQL", "PostgreSQL", "Redis", "Elasticsearch", "GitHub Actions"],
      },
      {
        company: "Bristol S.A.",
        role: "Analista de Sistemas y Desarrollador",
        period: "may. 2020 – abr. 2023",
        location: "Asunción",
        description:
          "ERP interno en PHP y Scriptcase, administración de bases de datos (triggers, procedimientos almacenados, jobs) y servidores, y una app Android interna para seguir la distribución de mercadería.",
        note: "Con una pausa de oct. a dic. 2021 por el proyecto del MITIC.",
        stack: ["PHP", "Scriptcase", "PostgreSQL", "MySQL", "Linux", "Android", "Flutter"],
      },
      {
        company: "MITIC Paraguay",
        role: "Consultor Analista de Sistemas",
        period: "oct. 2021 – dic. 2021",
        location: "Asunción",
        description:
          "Proyecto de interoperabilidad financiado por el BID: desarrollo y mantenimiento de APIs en Java y TypeScript sobre PostgreSQL, optimización y tuning de la base de datos y documentación de endpoints con Swagger.",
        stack: ["Java", "TypeScript", "PostgreSQL", "Swagger"],
      },
      {
        company: "Servicios Digitales S.A.",
        role: "Analista de Sistemas y Desarrollador",
        period: "mar. 2010 – may. 2020",
        location: "Asunción",
        description:
          "Sitios de Grupo Vierci (ultimahora.com, telefuturo.com.py, entre otros). Líder de desarrollo de Ticketea y de su integración por API REST con Bancard para venta y canje de entradas en la red Infonet; líder de proyecto de ya.com.py con pasarelas de pago locales; replicación de MySQL en Linux.",
        stack: ["PHP", "MySQL", "PostgreSQL", "SQL Server", "Linux"],
      },
      {
        company: "Coati Tech",
        role: "Desarrollador Web",
        period: "feb. 2009 – abr. 2010",
        location: "Asunción",
        description: "Sitios dinámicos en PHP y MySQL, y personalización de módulos y componentes de Joomla.",
        stack: ["PHP", "MySQL", "Joomla"],
      },
    ],
  },
  contact: {
    title: "Contacto",
    text: "¿Querés conversar sobre un proyecto o un puesto? Escribime.",
    email: profile.email,
    links: [
      { label: "LinkedIn", href: profile.linkedin },
      { label: "GitHub", href: profile.github },
    ],
    cv: "Descargar CV (PDF)",
  },
  footer: {
    builtWith: "Hecho con Next.js y Tailwind CSS, desplegado en Vercel.",
  },
};
