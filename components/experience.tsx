import { Building2, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const jobs = [
  {
    "role": "Desenvolvedor Full Stack Júnior (foco em back-end)",
    "company": "Frog Summit",
    "period": "Mar/2025 – Presente · Remoto",
    "intro": "Plataforma SaaS de mídia digital com cerca de 3 mil usuários ativos por mês.",
    "metrics": [
      [
        "~35%",
        "menos tempo de resposta em endpoints críticos"
      ],
      [
        "40 → <10 min",
        "de deploy, com CI/CD"
      ],
      [
        "80%+",
        "de cobertura de testes nos módulos críticos"
      ],
      [
        "~25%",
        "menos bugs em produção"
      ]
    ],
    "topics": [
      [
        "Relatórios de mídia",
        [
          "Integração com as APIs de 9 plataformas de anúncio (Meta, Google Ads, TikTok, LinkedIn, DV360 e outras).",
          "Mais de 20 modelos de relatório por objetivo de campanha, como alcance, tráfego, vídeo, conversão e leads.",
          "Formato único de métricas para 8 plataformas e migração dos relatórios da V1 para a V2.",
          "Relatório consolidado com várias plataformas, link público e filtros.",
          "Workers de sincronização horária e diária sem duplicar registros, com painel de status da coleta."
        ]
      ],
      [
        "API e integrações",
        [
          "API externa para clientes, com listagem de campanhas e dados diários de 7 plataformas.",
          "Autenticação por token temporário trocado por um permanente.",
          "Webhooks com headers personalizados por URL e registro de cada envio.",
          "Portal de documentação da API em Docusaurus."
        ]
      ],
      [
        "Gestão de campanhas",
        [
          "Módulo construído do zero, com a minha participação: campanhas com vários flights e dados do HubSpot.",
          "KPIs, ritmo de gasto, progresso de verba e de período e alertas.",
          "Comentários com anexos e histórico de atividades."
        ]
      ],
      [
        "Financeiro",
        [
          "Boa parte do back-end: impostos e retenções, comissões, faturamento, notas fiscais e parcelas.",
          "Trilha de auditoria com histórico de quem alterou cada registro."
        ]
      ],
      [
        "Segurança",
        [
          "Permissões por funcionalidade e grupo com JWT e revogação imediata de acesso via Redis.",
          "Credenciais migradas para o AWS Secrets Manager.",
          "Bloqueio de reutilização de senhas antigas."
        ]
      ],
      [
        "Performance e entrega",
        [
          "Otimização de queries MySQL e cache com Redis.",
          "CI/CD com GitHub Actions.",
          "Observabilidade com Prometheus, Grafana e AWS CloudWatch."
        ]
      ]
    ],
    "tech": [
      "Node.js",
      "NestJS",
      "TypeScript",
      "Vue.js",
      "MySQL",
      "Redis",
      "AWS",
      "Docker",
      "GitHub Actions",
      "Jest"
    ]
  },
  {
    "role": "Desenvolvedor Back-end",
    "company": "Freelancer",
    "period": "Out/2024 – Dez/2024 · Remoto",
    "intro": "Projetos de back-end com foco em pagamentos e APIs.",
    "metrics": [],
    "topics": [
      [
        "Coluna Reta",
        [
          "Checkout transparente do Mercado Pago, webhooks, Node.js e Docker."
        ]
      ],
      [
        "GMG Mais Educação",
        [
          "Plataforma EAD em PHP e MySQL, com matrícula liberada após o pagamento via webhooks do Mercado Pago."
        ]
      ],
      [
        "IMW",
        [
          "Portal e painel de gestão institucional em Laravel e Node.js."
        ]
      ],
      [
        "AAPR",
        [
          "CRM de gestão e agendamento para clínicas com NestJS, Next.js, TypeScript, PostgreSQL, Docker e Tailwind."
        ]
      ]
    ],
    "tech": []
  },
  {
    "role": "Desenvolvedor Full Stack",
    "company": "Brasmid",
    "period": "Mai/2024 – Dez/2024 · Freelance, remoto",
    "intro": "Três produtos digitais do zero (dois sites institucionais e um Micro-SaaS), sozinho no front-end e no back-end.",
    "metrics": [
      [
        "~30%",
        "mais rápidas as rotas de maior tráfego"
      ],
      [
        "1 h → <15 min",
        "de deploy, com Docker"
      ],
      [
        "~20%",
        "menos duplicação de código"
      ]
    ],
    "topics": [
      [
        "Entregas",
        [
          "Consultas e índices otimizados no PostgreSQL.",
          "Deploy padronizado com Docker.",
          "Camada de serviços reestruturada com os padrões Repository e Factory."
        ]
      ]
    ],
    "tech": [
      "Node.js",
      "NestJS",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "Laravel",
      "PHP"
    ]
  }
];

export function Experience() {
  return (
    <section id="experiencia" className="py-16 md:py-24 container">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-on-scroll transition-all duration-700 ease-out">
        <span className="bg-gradient-to-r from-pink-500 to-indigo-600 text-transparent bg-clip-text">
          Experiência Profissional
        </span>
      </h2>
      <div className="max-w-5xl mx-auto space-y-8">
        {jobs.map((job) => (
          <Card key={job.company} className="border-none shadow-lg animate-on-scroll transition-all duration-700 ease-out">
            <CardHeader className="bg-gradient-to-r from-pink-50 to-indigo-50">
              <h3 className="text-xl font-bold">{job.role}</h3>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1 font-medium text-purple-600">
                  <Building2 className="h-4 w-4" /> {job.company}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-4 w-4" /> {job.period}
                </span>
              </div>
              <p className="text-muted-foreground">{job.intro}</p>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {job.metrics.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))] md:grid-flow-col gap-3">
                  {job.metrics.map(([value, label]) => (
                    <div key={label} className="rounded-xl border border-purple-100 p-3 text-center">
                      <p className="text-xl font-bold text-purple-600">{value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className={job.topics.length > 1 ? "grid md:grid-cols-2 gap-6" : ""}>
                {job.topics.map(([title, items]) => (
                  <div key={title as string}>
                    <h4 className="font-semibold mb-2">{title}</h4>
                    <ul className="list-disc pl-4 space-y-1.5 text-sm text-muted-foreground">
                      {(items as string[]).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {job.tech.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <Badge key={t} variant="outline" className="border-purple-200 text-purple-700">{t}</Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
