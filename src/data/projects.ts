export type Language = 'en' | 'tr';
export type LocalText = Record<Language, string>;
export const copy = (en: string, tr: string): LocalText => ({ en, tr });

export const thesisQuestion = copy(
  'Which techniques and malware are associated with this threat group?',
  'Bu tehdit grubuyla hangi teknikler ve zararlı yazılımlar ilişkili?'
);

export const projects = [
  {
    id: 'scanner',
    name: 'Vulnerability Web Scanner',
    field: copy('Application security', 'Uygulama güvenliği'),
    github: 'https://github.com/lacintemel/Vulnerability-Scanner-For-Web',
    tools: ['Python', 'HTTP', 'HAR'],
    description: copy(
      'A Python tool I built for web application security reviews. It maps the application surface, inspects observed HTTP traffic, and reports security findings with supporting evidence and remediation guidance.',
      'Web uygulamalarının güvenlik incelemeleri için Python ile geliştirdiğim bir araç. Uygulamanın haritasını çıkarıyor, gözlemlenen HTTP trafiğini inceliyor ve güvenlik bulgularını kanıtları ve çözüm önerileriyle raporluyor.'
    ),
    details: [
      {
        title: copy('Discovery and traffic', 'Keşif ve trafik'),
        body: copy(
          'Discovery follows links within the configured scope. A browser HAR capture can also be imported for offline review of requests and responses from in-scope hosts.',
          'Araç, tanımlanan kapsam içindeki bağlantıları takip eder. Tarayıcıdan alınan HAR kaydı içe aktarılarak kapsamdaki sunuculara ait istekler ve yanıtlar çevrimdışı incelenebilir.'
        ),
      },
      {
        title: copy('Header checks', 'Başlık denetimleri'),
        body: copy(
          'The review checks for expected HTTP security headers. A missing header is a prompt for manual review. The endpoint, evidence, and remediation guidance travel together in the report.',
          'İnceleme, beklenen HTTP güvenlik başlıklarının yanıtta bulunup bulunmadığını denetler. Eksik bir başlık elle inceleme gerektirir. Raporda uç nokta, kanıt ve çözüm önerisi birlikte yer alır.'
        ),
      },
    ],
  },
  {
    id: 'thesis',
    name: 'CyberSec Ontology LLM',
    field: copy('Knowledge engineering', 'Bilgi mühendisliği'),
    status: copy(
      'Graduation Thesis · In Development',
      'Bitirme Tezi · Geliştirme Aşamasında'
    ),
    github: 'https://github.com/lacintemel/CyberSec-Ontology-LLM',
    tools: ['Neo4j', 'STIX', 'OWL'],
    description: copy(
      'My graduation thesis explores how to model MITRE ATT&CK threat intelligence in a knowledge graph and make it queryable in natural language.',
      'Bitirme tezimde MITRE ATT&CK tehdit istihbaratının bir bilgi grafında nasıl modellenebileceğini ve doğal dille nasıl sorgulanabileceğini araştırıyorum.'
    ),
    details: [
      {
        title: copy('Current work', 'Mevcut çalışma'),
        body: copy(
          'I developed a Python ingestion script designed to load threat groups, malware, attack techniques, and their relationships from MITRE ATT&CK STIX data into Neo4j. The repository also contains an OWL ontology for modeling the cyber threat domain and Unified Cyber Ontology (UCO) materials.',
          'MITRE ATT&CK STIX verilerindeki tehdit gruplarını, zararlı yazılımları, saldırı tekniklerini ve bunların arasındaki ilişkileri Neo4j’ye aktarmak için bir Python betiği geliştirdim. Depoda ayrıca siber tehdit alanını modelleyen bir OWL ontolojisi ve Unified Cyber Ontology (UCO) kaynakları bulunuyor.'
        ),
      },
      {
        title: copy('Thesis goal', 'Tezin amacı'),
        body: copy(
          `I plan to connect the knowledge graph to an LLM interface so analysts can ask threat intelligence questions in natural language. For example, someone could ask, ‘${thesisQuestion.en}’ The proposed system would answer using relationships in the graph and show the supporting ATT&CK records and graph connections so the analyst can inspect the evidence.`,
          `Analistlerin tehdit istihbaratıyla ilgili sorularını doğal dille sorabilmeleri için bilgi grafını bir LLM arayüzüne bağlamayı planlıyorum. Örneğin bir analist “${thesisQuestion.tr}” diye sorabilir. Önerdiğim sistem, graftaki ilişkilerden yararlanarak yanıt verecek ve analistin kanıtları inceleyebilmesi için ilgili ATT&CK kayıtlarıyla graf bağlantılarını gösterecek.`
        ),
      },
      {
        title: copy('Planned evaluation', 'Planlanan değerlendirme'),
        body: copy(
          'I plan to evaluate the prototype on a set of threat intelligence questions, checking whether its answers agree with the graph records and whether their supporting evidence is traceable.',
          'Prototipi bir dizi tehdit istihbaratı sorusuyla değerlendirmeyi planlıyorum. Yanıtların graf kayıtlarıyla tutarlı olup olmadığını ve dayandıkları kanıtların izlenebilirliğini kontrol edeceğim.'
        ),
      },
    ],
  },
  {
    id: 'moda',
    name: 'MODA',
    field: copy('Document forensics', 'Adli belge analizi'),
    github: 'https://github.com/lacintemel/Masterclass/tree/main/moda',
    tools: ['YARA', 'OOXML', 'OLE'],
    description: copy(
      'A static analysis tool I built to inspect Office, RTF, and PDF documents without executing them. It surfaces document structure and indicators that warrant closer security review.',
      'Office, RTF ve PDF belgelerini çalıştırmadan incelemek için geliştirdiğim bir statik analiz aracı. Belgenin yapısını ve güvenlik açısından daha yakından incelenmesi gereken göstergeleri ortaya çıkarıyor.'
    ),
    details: [
      {
        title: copy('Inside the document', 'Belgenin içinde'),
        body: copy(
          'MODA (Malicious Office Document Analyzer) inspects OOXML packages and legacy OLE streams for macro storage, embedded objects, and external relationships where applicable.',
          'MODA (Malicious Office Document Analyzer), OOXML paketlerini ve eski OLE biçimindeki veri akışlarını inceler. Dosya türüne göre makro depolarını, gömülü nesneleri ve dış bağlantıları belirler.'
        ),
      },
      {
        title: copy('From indicators to a report', 'Göstergelerden rapora'),
        body: copy(
          'Optional YARA rules add pattern matches to the structural findings. Analysts can inspect the results in the console or export JSON, HTML, and PDF reports.',
          'İsteğe bağlı YARA kuralları, yapısal bulgulara örüntü eşleşmelerini ekler. Sonuçlar konsolda incelenebilir veya JSON, HTML ve PDF olarak dışa aktarılabilir.'
        ),
      },
    ],
  },
];
