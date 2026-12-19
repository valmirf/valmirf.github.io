/* =============================================================
   data.js — Conteúdo do site / Site content
   Edite este arquivo para atualizar o site. Cada campo com
   { pt: "...", en: "..." } é bilíngue.
   ============================================================= */

const SITE = {
  /* ---------- Identidade ---------- */
  person: {
    /* Caminho da foto, ex.: "assets/img/valmir.jpg". Vazio = sem foto,
       e aí nenhum pedido de imagem é feito. */
    photo: "",
    name: "Valmir Macario Filho",
    shortName: "Valmir Macario",
    role: {
      pt: "Professor Associado · UFRPE",
      en: "Associate Professor · UFRPE",
    },
    email: "valmir.macario@ufrpe.br",
    /* A ordem aqui é a ordem na linha de links do site.
       E-mail vem antes, montado no main.js. */
    links: {
      linkedin: "https://www.linkedin.com/in/valmir-macario-filho-83b4027/",
      github: "https://github.com/valmirf",
      scholar: "https://scholar.google.com.br/citations?user=jwM31K0AAAAJ",
      orcid: "https://orcid.org/0000-0002-7816-5759",
      researchgate: "https://www.researchgate.net/profile/Valmir-Macario",
      vcl: "https://dc.ufrpe.br/node/14",
      aibox: "https://aiboxlab.org",
      nees: "https://www.nees.ufal.br",
      lattes: "http://lattes.cnpq.br/4346898674852080",
    },
  },

  /* ---------- Nota discreta abaixo dos links ---------- */
  metrics: {
    line: {
      pt: '629 citações, índice h 12 e índice i10 17, segundo o <a href="https://scholar.google.com.br/citations?user=jwM31K0AAAAJ" target="_blank" rel="noopener">Google Acadêmico</a>.',
      en: '629 citations, an h-index of 12, and an i10-index of 17, per <a href="https://scholar.google.com.br/citations?user=jwM31K0AAAAJ" target="_blank" rel="noopener">Google Scholar</a>.',
    },
  },

  /* ---------- Sobre ---------- */
  about: {
    pt: [
      'Sou professor associado do Departamento de Computação da <a href="https://www.ufrpe.br" target="_blank" rel="noopener">UFRPE</a>, onde leciono desde 2013, e um dos líderes do <a href="https://dc.ufrpe.br/node/14" target="_blank" rel="noopener">VCL — Visual Computing Lab</a>. Também sou membro do <a href="https://aiboxlab.org" target="_blank" rel="noopener">AIBox Lab</a>, laboratório de inteligência artificial do mesmo departamento, e membro pesquisador do <a href="https://www.nees.ufal.br" target="_blank" rel="noopener">NEES</a>, na UFAL. Fiz doutorado no <a href="https://www2.cin.ufpe.br" target="_blank" rel="noopener">CIn/UFPE</a>, orientado por Francisco de Assis Tenório de Carvalho, onde desenvolvi algoritmos de agrupamento semissupervisionado com ponderação automática de variáveis.',
      "Hoje trabalho principalmente em visão computacional. O <strong>reconhecimento de texto manuscrito</strong> é a linha mais antiga, e é por aí que começam os projetos de educação: antes de avaliar a redação ou a conta do aluno, é preciso ler o que está escrito à mão. Sigo essa linha desde 2007, quando comecei com análise de imagem de documento. Meus projetos partem quase sempre da mesma combinação. De um lado, um problema que já existe fora da universidade: segurança de banhistas, avaliação de matemática no ensino fundamental, comunicação de quem não fala. De outro, poucos recursos, de máquina e de dados. Entre as respostas estão os modelos compactos, o ajuste fino que os torna competitivos e o custo computacional como objetivo de otimização.",
      "Boa parte desses projetos deixa uma base de dados anotada: imagens de praia, cromossomos em metáfase, equações manuscritas de alunos, redações escolares, pictogramas de comunicação alternativa e ampliada. Montar e anotar o conjunto foi parte do trabalho em cada um. No caso da comunicação alternativa e ampliada em português, não existia nenhum conjunto público antes. Três já estão abertos: <a href='https://doi.org/10.5281/zenodo.4041488' target='_blank' rel='noopener'>MyFood</a> e <a href='https://doi.org/10.5281/zenodo.15611389' target='_blank' rel='noopener'>Chromo-CRCN</a> no Zenodo, e o de <a href='https://www.kaggle.com/datasets/aibox-lab/portuguese-narrative-essays' target='_blank' rel='noopener'>redações</a> no Kaggle.",
      'Meus trabalhos aparecem em <em>Applied Soft Computing</em>, <em>Expert Systems with Applications</em>, <em>Machine Vision and Applications</em> e no <em>International Journal of Artificial Intelligence in Education</em>, além de IJCNN, BRACIS, SIBGRAPI, ICTAI e AIED. Recebi o prêmio de <strong>Melhor Artigo</strong> da trilha de IA na Educação do SBIE 2023. A linha de IA é financiada pelo <strong>Ministério da Educação</strong> e pela <strong>FINEP</strong>. A <strong>Fundação Itaú</strong> a selecionou entre 26 iniciativas do edital nacional de Inteligência Artificial para Educação, e há coautoria na Harvard Graduate School of Education e na University of Pennsylvania.',
    ],
    en: [
      'I am an Associate Professor in the Department of Computing at <a href="https://www.ufrpe.br" target="_blank" rel="noopener">UFRPE</a>, where I have taught since 2013, and one of the leaders of <a href="https://dc.ufrpe.br/node/14" target="_blank" rel="noopener">VCL — Visual Computing Lab</a>. I am also a member of <a href="https://aiboxlab.org" target="_blank" rel="noopener">AIBox Lab</a>, the artificial intelligence laboratory of the same department, and a research member of <a href="https://www.nees.ufal.br" target="_blank" rel="noopener">NEES</a>, at UFAL. I did my PhD at <a href="https://www2.cin.ufpe.br" target="_blank" rel="noopener">CIn/UFPE</a>, advised by Francisco de Assis Tenório de Carvalho, where I developed semi-supervised clustering algorithms with automatic variable weighting.',
      "I work mainly on computer vision. <strong>Handwritten text recognition</strong> is my oldest line, and it is where the education projects begin: before an essay or a child's arithmetic can be assessed, what is written by hand has to be read. I have followed this line since 2007, when I started in document image analysis. My projects almost always start from the same combination. On one side, a problem that already exists outside the university: bather safety, elementary mathematics assessment, communication for people who do not speak. On the other, scarce resources, in both hardware and data. Among the answers are compact models, the fine-tuning that makes them competitive, and computational cost as an optimization objective.",
      "Most of these projects leave an annotated dataset behind: beach imagery, metaphase chromosomes, students' handwritten equations, school essays, augmentative and alternative communication pictograms. Building and annotating the set was part of the work in each one. For augmentative and alternative communication in Portuguese, no public dataset existed at all. Three are already open: <a href='https://doi.org/10.5281/zenodo.4041488' target='_blank' rel='noopener'>MyFood</a> and <a href='https://doi.org/10.5281/zenodo.15611389' target='_blank' rel='noopener'>Chromo-CRCN</a> on Zenodo, and the <a href='https://www.kaggle.com/datasets/aibox-lab/portuguese-narrative-essays' target='_blank' rel='noopener'>essay</a> corpus on Kaggle.",
      'My work appears in <em>Applied Soft Computing</em>, <em>Expert Systems with Applications</em>, <em>Machine Vision and Applications</em>, and the <em>International Journal of Artificial Intelligence in Education</em>, as well as IJCNN, BRACIS, SIBGRAPI, ICTAI, and AIED. I received the <strong>Best Paper Award</strong> in the AI in Education track of SBIE 2023. The AI line is funded by the <strong>Brazilian Ministry of Education</strong> and by <strong>FINEP</strong>. The <strong>Itaú Foundation</strong> selected it among 26 initiatives in its national Artificial Intelligence for Education call, and there is co-authorship at the Harvard Graduate School of Education and the University of Pennsylvania.',
    ],
  },

  /* ---------- Texto da seção Pesquisa ---------- */
  research: {
    pt: [
      "Meu ponto de partida foi teórico: algoritmos particionais que incorporam supervisão parcial na própria função objetivo. Durante a otimização, eles aprendem o peso de cada variável em cada grupo. A ideia é deixar o modelo descobrir o que importa, em vez de fixar isso de antemão, e ela liga tudo o que fiz depois.",
      "Em <strong>visão computacional</strong>, isso virou segmentação e detecção em cenários que quebram os métodos padrão: banhistas parcialmente submersos em imagens de praia, cromossomos em metáfase para dosimetria biológica, alimentos em pratos, gestos de mão em tempo real.",
      "A vertente mais antiga é o <strong>reconhecimento de manuscrito</strong>. Começou em 2007, com binarização de cheque bancário e zoneamento de documento manuscrito. Hoje sustenta os projetos de educação: reconhecer a expressão matemática escrita por uma criança de escola pública, detectar a equação numa foto de celular tirada sem controle de luz nem de enquadramento, transcrever a redação em papel pautado. A letra de um aluno do ensino fundamental não se parece com o manuscrito adulto dos conjuntos de referência da área. É isso que torna o problema difícil, e é onde está a maior parte do meu trabalho recente.",
      "Em <strong>IA na Educação</strong>, trabalho com o que a área chama de <strong>IA desplugada</strong>: sistemas tutores que operam sem internet e sem um dispositivo por aluno. A tecnologia educacional quase sempre pressupõe conexão e um aparelho por criança, condição que a escola pública brasileira raramente tem. Aqui quem faz a ponte é o professor. Ele fotografa a atividade resolvida no papel, o modelo roda no próprio celular e devolve a correção.",
      "Em <strong>linguagem natural</strong>, trabalho com modelos para o português aplicados à avaliação de textos escolares. Em <strong>acessibilidade</strong>, com comunicação alternativa e ampliada: pictogramas e modelos compactos para quem não se comunica pela fala. Até então o português não tinha corpus público para isso.",
      "O mesmo problema aparece num relatório internacional recente. O <a href='https://www.un.org/independent-international-scientific-panel-ai/en/preliminary-report' target='_blank' rel='noopener'>relatório preliminar</a> do Painel Científico Internacional Independente sobre IA, das Nações Unidas, publicado em julho de 2026, organiza os efeitos da inteligência artificial em sete domínios. Um deles é o das <strong>aplicações sociais</strong>: ciência, saúde, educação e agricultura. O que o relatório descreve ali é benefício desigual, qualidade irregular na entrega e pouca evidência sobre impacto. É onde meus projetos ficam. A evidência é a parte que menos aparece, e por isso os estudos em sala de aula real e as bases abertas contam aqui tanto quanto os modelos.",
    ],
    en: [
      "My starting point was theoretical: partitional algorithms that embed partial supervision in the objective function itself. During optimization they learn the weight of each variable within each cluster. The idea is to let the model discover what matters, instead of fixing it in advance, and it connects everything I did afterwards.",
      "In <strong>computer vision</strong>, it became segmentation and detection in settings that break standard methods: partially submerged bathers in beach imagery, metaphase chromosomes for biological dosimetry, food on plates, real-time hand gestures.",
      "The oldest strand is <strong>handwriting recognition</strong>. It began in 2007, with bank-cheque binarization and zoning of handwritten documents. Today it holds up the education projects: recognizing mathematical expressions written by public-school children, detecting the equation in a phone photo with no control of lighting or framing, transcribing essays from ruled paper. A child's handwriting looks nothing like the adult script in the field's benchmark corpora. That is what makes the problem hard, and it is where most of my recent work sits.",
      "In <strong>AI for education</strong>, I work on what the field calls <strong>AIED Unplugged</strong>: tutoring systems that run without internet and without one device per student. Educational technology almost always assumes connectivity and a device per child, a condition Brazilian public schools rarely meet. Here the teacher is the bridge. They photograph the work solved on paper, the model runs on the phone itself, and the correction comes back.",
      "In <strong>natural language</strong>, I work with Portuguese models applied to school essay assessment. In <strong>accessibility</strong>, with augmentative and alternative communication: pictograms and compact models for people who do not communicate through speech. Until now Portuguese had no public corpus for it.",
      "The same problem appears in a recent international report. The <a href='https://www.un.org/independent-international-scientific-panel-ai/en/preliminary-report' target='_blank' rel='noopener'>preliminary report</a> of the United Nations Independent International Scientific Panel on AI, published in July 2026, organizes the effects of artificial intelligence into seven domains. One of them is <strong>societal applications</strong>: science, health, education and agriculture. What the report describes there is uneven benefit, uneven quality of delivery and weak evidence on impact. That is where my projects sit. Evidence is the part that shows up least, and that is why real-classroom studies and open datasets count here as much as the models do.",
    ],
  },


  projects: [
    {
      id: "mathaide",
      pin: 1,
      dataset: {
        pt: "Expressões matemáticas manuscritas por alunos do ensino fundamental, fotografadas em sala e anotadas para detecção e reconhecimento.",
        en: "Mathematical expressions handwritten by elementary-school students, photographed in class and annotated for detection and recognition.",
      },
      from: 2022,
      to: null,
      blurb: { pt: "Tutor inteligente de matemática que roda sem internet, em celular barato: o professor fotografa a atividade e o sistema lê a equação manuscrita e classifica o erro.", en: "An intelligent mathematics tutor that runs offline on a low-cost phone: the teacher photographs the work and the system reads the handwritten equation and classifies the error." },
      featured: true,
      periodLabel: { pt: "2022 — atual", en: "2022 — present" },
      status: "active",
      title: { pt: "MathAIde — Tutor Inteligente Desplugado", en: "MathAIde — Unplugged Intelligent Tutor" },
      role: { pt: "Coordenador principal", en: "Principal investigator" },
      desc: {
        pt: "Sistema tutor inteligente de matemática para o ensino fundamental, feito para rodar <strong>sem internet e em celulares de baixo custo</strong>. O professor fotografa a atividade resolvida à mão. O sistema detecta e reconhece as equações manuscritas, classifica o tipo de erro com base em teoria pedagógica e devolve recomendações.",
        en: "An intelligent tutoring system for elementary mathematics, built to run <strong>without internet on low-cost phones</strong>. The teacher photographs the work solved by hand. The system detects and recognizes the handwritten equations, classifies the error type on pedagogical grounds and returns recommendations.",
      },
      contributions: {
        pt: [
          "Otimização multiobjetivo de redes convolucionais para reconhecimento de expressões matemáticas manuscritas em dispositivos com restrição de memória",
          "Detecção de equações manuscritas em imagens capturadas em condições não controladas",
          "Avaliação comparativa de LLMs leves quanto a custo computacional e qualidade de saída",
          "Estudos qualitativos com professores da rede pública sobre adoção e percepção",
        ],
        en: [
          "Multi-objective optimization of CNNs for handwritten mathematical expression recognition on memory-constrained devices",
          "Handwritten equation detection in images captured under uncontrolled conditions",
          "Comparative evaluation of lightweight LLMs on computational cost versus output quality",
          "Qualitative studies with public-school teachers on adoption and perception",
        ],
      },
      tags: ["Reconhecimento de manuscrito", "Deep Learning", "LLM", "Edge AI", "AIED"],
      outputs: {
        pt: "Publicado em IJAIED, IJHCI, <em>Education and Information Technologies</em>, AIED, SIBGRAPI e SBIE. O artigo <em>Teacher-Centered Intelligent Tutoring Systems</em> recebeu o <strong>Prêmio de Melhor Artigo</strong> da trilha de IA na Educação do SBIE 2023. O módulo que transcreve a equação manuscrita para LaTeX está registrado como programa de computador no <strong>INPI</strong> (BR 51 2026 010508-0), com titularidade da UFAL. Financiamento do <strong>FNDE/Ministério da Educação</strong> (2023–2024), no projeto em que foi desenvolvido o módulo de correção de matemática manuscrita da plataforma do programa Brasil na Escola, e da <strong>Fundação Itaú Social</strong> (2025–2026), que selecionou o projeto de geração de questões com LLMs leves entre 26 iniciativas do edital nacional de IA para Educação. O <strong>Aritma</strong>, aplicativo offline que saiu desse projeto, recebeu <strong>Menção Honrosa</strong> na categoria Protótipo do Apps.Edu, no CBIE 2026.",
        en: "Published in IJAIED, IJHCI, <em>Education and Information Technologies</em>, AIED, SIBGRAPI, and SBIE. The paper <em>Teacher-Centered Intelligent Tutoring Systems</em> received the <strong>Best Paper Award</strong> in the AI in Education track of SBIE 2023. The module that transcribes the handwritten equation into LaTeX is registered as a computer program at <strong>INPI</strong>, Brazil's patent office (BR 51 2026 010508-0), owned by UFAL. Funded by the <strong>FNDE / Brazilian Ministry of Education</strong> (2023–2024), in the project that built the handwritten maths correction module for the Brasil na Escola program's platform, and by the <strong>Itaú Social Foundation</strong> (2025–2026), which selected the lightweight-LLM question generation project among 26 initiatives in its national AI for Education call. <strong>Aritma</strong>, the offline app that came out of that project, received an <strong>Honourable Mention</strong> in the Prototype category of Apps.Edu at CBIE 2026.",
      },
      collab: {
        pt: "O sistema foi desenhado <em>com</em> professores: 14 professoras participaram das sessões de concepção, e a avaliação em sala real acompanhou 3 professores e 49 alunos ao longo de 12 aulas. O trabalho integra o consórcio brasileiro de IA Desplugada (UFRPE, UFAL/NEES, USP, UFPA e UEM), com coautoria na Harvard Graduate School of Education e na University of Pennsylvania.",
        en: "The system was designed <em>with</em> teachers: 14 teachers took part in the co-design sessions, and the real-classroom evaluation followed 3 teachers and 49 students across 12 lessons. The work is part of the Brazilian AIED Unplugged consortium (UFRPE, UFAL/NEES, USP, UFPA, and UEM), with co-authorship at the Harvard Graduate School of Education and the University of Pennsylvania.",
      },
    },
    {
      id: "banhistas",
      dataset: {
        pt: "Imagens da orla do Recife anotadas com a posição dos banhistas, incluindo o conjunto de segmentação semântica usado no ENIAC 2021.",
        en: "Recife shoreline imagery annotated with bather positions, including the semantic segmentation set used at ENIAC 2021.",
      },
      from: 2015,
      to: 2018,
      blurb: { pt: "Detecção e rastreamento de banhistas nas praias do Recife, onde as pessoas aparecem pequenas, parcialmente submersas e sob luz que muda o tempo todo.", en: "Detecting and tracking bathers on Recife's beaches, where people appear small, partly submerged, and under constantly shifting light." },
      featured: true,
      periodLabel: { pt: "2015 — 2018", en: "2015 — 2018" },
      status: "done",
      title: { pt: "Monitoramento Automático de Banhistas", en: "Automatic Bather Monitoring" },
      role: { pt: "Coordenador · Financiamento FACEPE", en: "Coordinator · Funded by FACEPE" },
      desc: {
        pt: "Protótipo de sistema de visão computacional para detectar e rastrear banhistas nas praias da região metropolitana do Recife, uma das áreas com maior incidência de acidentes com tubarões do mundo. As pessoas aparecem parcialmente submersas e em escala reduzida, sob ondas, reflexo e variação extrema de iluminação.",
        en: "A computer vision prototype to detect and track bathers on the beaches of metropolitan Recife, one of the world's highest-incidence shark accident areas. The people appear partially submerged and at small scale, under waves, glare, and extreme lighting variation.",
      },
      contributions: {
        pt: [
          "Detecção de pessoas em imagens de praia com aprendizado profundo",
          "Segmentação semântica para separar banhistas de mar, areia e céu",
          "Agrupamento com seleção automática do número de grupos para segmentação de multidões",
          "Avaliação de algoritmos de rastreamento para pessoas no mar",
        ],
        en: [
          "Deep-learning person detection in beach imagery",
          "Semantic segmentation separating bathers from sea, sand, and sky",
          "Clustering with automatic selection of cluster count for crowd segmentation",
          "Evaluation of tracking algorithms for people in the water",
        ],
      },
      tags: ["Visão Computacional", "Deep Learning", "Segmentação", "Tracking"],
      outputs: {
        pt: "Publicado em IEEE ICTAI 2017 (90,31% de acurácia na detecção), BRACIS 2018 e ENIAC 2021 (F-score de 90,89% com LinkNet). Coordenei o projeto com financiamento da <strong>FACEPE</strong>, no edital de prevenção e mitigação de incidentes com tubarões conduzido com a Secretaria de Defesa Social via CEMIT. A proposta foi a única aprovada entre as seis submetidas. Gerou 4 TCCs, 3 iniciações científicas e 2 dissertações de mestrado.",
        en: "Published at IEEE ICTAI 2017 (90.31% detection accuracy), BRACIS 2018, and ENIAC 2021 (90.89% F-score with LinkNet). I coordinated the project under <strong>FACEPE</strong> funding, in the state call on shark incident prevention run with the Secretariat of Social Defense through CEMIT. It was the only proposal approved of the six submitted. It produced 4 undergraduate theses, 3 research fellowships, and 2 master's dissertations.",
      },
    },
    {
      id: "myfood",
      /* Base pública. Para as demais, PREENCHER a url quando houver
         repositório, ou o texto de disponibilidade que você quiser oferecer. */
      dataset: {
        url: "https://doi.org/10.5281/zenodo.4041488",
        pt: "1.250 imagens de refeições brasileiras em 9 classes, anotadas para segmentação. Publicada no Zenodo sob CC-BY.",
        en: "1,250 images of Brazilian meals across 9 classes, annotated for segmentation. Published on Zenodo under CC-BY.",
      },
      from: 2017,
      to: 2020,
      blurb: { pt: "Segmentação e classificação de alimentos em fotos de prato, com um conjunto de dados de refeições brasileiras publicado abertamente.", en: "Food segmentation and classification in plate photographs, with an openly published dataset of Brazilian meals." },
      periodLabel: { pt: "2017 — 2020", en: "2017 — 2020" },
      status: "done",
      title: { pt: "MyFood — Reconhecimento de Alimentos", en: "MyFood — Food Recognition" },
      role: { pt: "Orientador", en: "Supervisor" },
      desc: {
        pt: "Sistema de segmentação e classificação de alimentos em imagens de pratos, voltado ao monitoramento nutricional automático. O trabalho inclui a construção de um <em>dataset</em> próprio de refeições brasileiras, recurso escasso numa literatura dominada por culinária asiática e norte-americana.",
        en: "A food segmentation and classification system for plate images, aimed at automatic nutritional monitoring. The work includes building a dedicated dataset of Brazilian meals, a scarce resource in a literature dominated by Asian and North American cuisine.",
      },
      tags: ["Segmentação", "Saúde", "Dataset"],
      outputs: {
        pt: "SIBGRAPI 2020, um dos meus trabalhos mais citados. O conjunto de dados está público no <strong>Zenodo</strong> (1.250 imagens, 9 classes, licença CC-BY, DOI 10.5281/zenodo.4041488), já passou de 490 downloads e foi catalogado em revisão sistemática internacional publicada na <em>Healthcare</em>.",
        en: "SIBGRAPI 2020, one of my most-cited works. The dataset is public on <strong>Zenodo</strong> (1,250 images, 9 classes, CC-BY, DOI 10.5281/zenodo.4041488), has passed 490 downloads, and is catalogued in an international systematic review published in <em>Healthcare</em>.",
      },
    },
    {
      id: "cromossomos",
      dataset: {
        url: "https://doi.org/10.5281/zenodo.15611389",
        pt: "<strong>Chromo-CRCN</strong>: 519 imagens de células em metáfase, com os cromossomos anotados em formato YOLO. Construída na parceria entre o CRCN-NE e a UFRPE e publicada no Zenodo sob CC-BY. A mesma parceria abriu o <a href='https://doi.org/10.5281/zenodo.14947933' target='_blank' rel='noopener'>CRCN-NE Micronucleus</a>, com 889 imagens de linfócitos binucleados.",
        en: "<strong>Chromo-CRCN</strong>: 519 images of cells in metaphase, with chromosomes annotated in YOLO format. Built in the CRCN-NE–UFRPE partnership and published on Zenodo under CC-BY. The same partnership released <a href='https://doi.org/10.5281/zenodo.14947933' target='_blank' rel='noopener'>CRCN-NE Micronucleus</a>, with 889 images of binucleated lymphocytes.",
      },
      from: 2017,
      to: 2020,
      blurb: { pt: "Segmentação automática de cromossomos em metáfase para dosimetria biológica, onde a contagem manual leva de 6 a 8 horas por amostra.", en: "Automatic metaphase chromosome segmentation for biological dosimetry, where the manual count takes 6 to 8 hours per sample." },
      periodLabel: { pt: "2017 — 2020", en: "2017 — 2020" },
      status: "done",
      title: { pt: "Análise de Cromossomos para Dosimetria Biológica", en: "Chromosome Analysis for Biological Dosimetry" },
      role: { pt: "Pesquisador · parceria com o CRCN-NE", en: "Researcher · with CRCN-NE" },
      desc: {
        pt: "Dosimetria biológica estima a dose de radiação absorvida por uma pessoa contando aberrações em cromossomos em metáfase. É um processo manual, lento e dependente de especialistas raros. Desenvolvemos abordagens fuzzy-adaptativas e de aprendizado profundo para segmentar e classificar cromossomos automaticamente.",
        en: "Biological dosimetry estimates absorbed radiation dose by counting aberrations in metaphase chromosomes. The process is manual, slow and dependent on scarce specialists. We developed fuzzy-adaptive and deep-learning approaches to segment and classify chromosomes automatically.",
      },
      tags: ["Imagem Médica", "Fuzzy", "Deep Learning"],
      outputs: {
        pt: "<em>Machine Vision and Applications</em> (2020), BRACIS 2018, ENIAC 2018. As imagens vêm do banco real do <strong>CRCN-NE/CNEN</strong>, em coautoria com a equipe do Serviço de Dosimetria: 74 metáfases geraram 2.174 regiões, classificadas com sensibilidade de 0,98 e especificidade de 0,99. O padrão internacional exige a leitura de centenas de metáfases por amostra, o que leva de 6 a 8 horas de contagem manual.",
        en: "<em>Machine Vision and Applications</em> (2020), BRACIS 2018, ENIAC 2018. The images come from the real archive of <strong>CRCN-NE/CNEN</strong>, co-authored with its Dosimetry Service team: 74 metaphases yielded 2,174 regions, classified at 0.98 sensitivity and 0.99 specificity. The international standard requires reading hundreds of metaphases per sample, which takes 6 to 8 hours of manual counting.",
      },
    },
    {
      id: "gestos",
      from: 2016,
      to: 2021,
      blurb: { pt: "Reconhecimento de gestos de mão tratado como otimização multiobjetivo: a fronteira de Pareto entre custo computacional e acurácia.", en: "Hand gesture recognition treated as multi-objective optimization: the Pareto frontier between computational cost and accuracy." },
      featured: true,
      periodLabel: { pt: "2016 — 2021", en: "2016 — 2021" },
      status: "done",
      title: { pt: "Reconhecimento de Gestos em Tempo Real", en: "Real-Time Gesture Recognition" },
      role: { pt: "Orientador", en: "Supervisor" },
      desc: {
        pt: "Reconhecimento de posturas de mão sob restrição dupla: alta acurácia e execução em tempo real. Tratamos o problema como <strong>otimização multiobjetivo</strong>, buscando explicitamente a fronteira de Pareto entre custo computacional e desempenho, em vez de otimizar acurácia isoladamente.",
        en: "Hand posture recognition under a dual constraint: high accuracy and real-time execution. We framed it as <strong>multi-objective optimization</strong>, explicitly seeking the Pareto frontier between computational cost and performance, rather than optimizing accuracy alone.",
      },
      tags: ["Otimização Multiobjetivo", "CNN", "Tempo Real"],
      outputs: {
        pt: "<em>Applied Soft Computing</em> (2018) e <em>Expert Systems with Applications</em> (2018), meus dois trabalhos mais citados, ambos em periódicos Q1. São citados por grupos em mais de uma dezena de países, entre eles Índia, China, Vietnã, Turquia, Egito, Marrocos e Peru, com desdobramentos em reconhecimento de línguas de sinais, robótica e reabilitação.",
        en: "<em>Applied Soft Computing</em> (2018) and <em>Expert Systems with Applications</em> (2018), my two most-cited works, both in Q1 journals. They are cited by groups in more than a dozen countries, including India, China, Vietnam, Turkey, Egypt, Morocco, and Peru, with follow-on work in sign language recognition, robotics, and rehabilitation.",
      },
    },
    {
      id: "nlp-pt",
      dataset: {
        url: "https://www.kaggle.com/datasets/aibox-lab/portuguese-narrative-essays",
        pt: "<strong>Brazilian Portuguese Narrative Essays</strong>: 1.235 redações manuscritas de alunos de escola pública, transcritas, anonimizadas e avaliadas por três especialistas segundo uma rubrica de quatro competências. É o primeiro conjunto de redações do ensino fundamental em português para avaliação automática. Publicada pelo AIBox Lab no Kaggle sob CC BY-NC-SA, foi a base da competição do PROPOR 2024 e está documentada em <em>Data in Brief</em> (<a href='https://doi.org/10.1016/j.dib.2025.111526' target='_blank' rel='noopener'>2025</a>).",
        en: "<strong>Brazilian Portuguese Narrative Essays</strong>: 1,235 handwritten essays by public-school students, transcribed, anonymized, and graded by three specialists against a four-competency rubric. It is the first elementary-school essay corpus in Portuguese for automated assessment. Published by AIBox Lab on Kaggle under CC BY-NC-SA, it was the basis for the PROPOR 2024 shared task and is documented in <em>Data in Brief</em> (<a href='https://doi.org/10.1016/j.dib.2025.111526' target='_blank' rel='noopener'>2025</a>).",
      },
      from: 2021,
      to: null,
      blurb: { pt: "Ler a redação manuscrita e avaliá-la: reconhecimento de caracteres em texto escolar e modelos de linguagem para o português.", en: "Reading the handwritten essay and assessing it: character recognition in school writing and Portuguese language models." },
      periodLabel: { pt: "2021 — atual", en: "2021 — present" },
      status: "active",
      title: { pt: "Avaliação Automática de Redações", en: "Automated Essay Assessment" },
      role: { pt: "Pesquisador · coordenação de Rafael Ferreira Mello", en: "Researcher · coordinated by Rafael Ferreira Mello" },
      desc: {
        pt: "São dois problemas encadeados, um de cada área. Primeiro é preciso <strong>ler</strong>. A redação chega manuscrita, com letra irregular, papel pautado e foto tirada de celular, e reconhecer esse texto é <strong>visão computacional</strong>. Só depois vem <strong>avaliar</strong>: restauração e verificação de pontuação com transformers explicáveis, pontuação automática com classificadores por votação e medida de coerência temática. A qualidade da segunda etapa depende inteiramente da primeira.",
        en: "These are two chained problems, one from each field. First the text has to be <strong>read</strong>. The essay arrives handwritten, with irregular handwriting, ruled paper and a photo taken on a phone, and recognizing it is <strong>computer vision</strong>. Only then comes <strong>assessment</strong>: explainable transformer-based punctuation restoration and verification, automated scoring with voting classifiers, and thematic coherence measurement. The quality of the second stage depends entirely on the first.",
      },
      tags: ["Reconhecimento de manuscrito", "Visão Computacional", "NLP", "Transformers", "XAI"],
      contributions: {
        pt: [
          "Reconhecimento de texto manuscrito para digitalização de redações escolares em português",
          "Compreensão visual de documento com ajuste fino por LoRA, comparando modelos sob restrição de memória",
          "Restauração e verificação de pontuação com transformers explicáveis",
          "Pontuação automática por classificadores de votação e medida de coerência temática",
        ],
        en: [
          "Handwritten text recognition for digitizing school essays in Portuguese",
          "Visual document understanding with LoRA fine-tuning, comparing models under memory constraints",
          "Explainable transformer-based punctuation restoration and verification",
          "Automated scoring with voting classifiers and thematic coherence measurement",
        ],
      },
      outputs: {
        pt: "A linha nasceu de um termo de execução descentralizada do <strong>FNDE/Ministério da Educação</strong>, a <em>Plataforma Adaptativa de Avaliação e Diagnóstico Pedagógico de Textos</em>, coordenada por <strong>Rafael Ferreira Mello</strong> e executada pelo NEES/UFAL com a UFRPE entre 2021 e 2023, no âmbito do programa Brasil na Escola. A ferramenta ficou aberta a qualquer escola pública pela Plataforma Integrada Brasil na Escola. Publicações em <em>Expert Systems with Applications</em> (2024), PROPOR 2024, ENIAC 2023 e SBIE 2023.",
        en: "The line began with a decentralized execution agreement from the <strong>FNDE / Brazilian Ministry of Education</strong>, the <em>Adaptive Platform for Assessment and Pedagogical Diagnosis of Texts</em>, coordinated by <strong>Rafael Ferreira Mello</strong> and run by NEES/UFAL with UFRPE between 2021 and 2023, under the Brasil na Escola program. The tool was open to any public school through the Plataforma Integrada Brasil na Escola. Published in <em>Expert Systems with Applications</em> (2024), PROPOR 2024, ENIAC 2023, and SBIE 2023.",
      },
    },
    {
      id: "aac",
      dataset: {
        pt: "Corpus de comunicação alternativa e ampliada em português, construído a partir do acervo aberto do ARASAAC — não existia nenhum conjunto público antes. Em construção.",
        en: "A corpus of augmentative and alternative communication in Portuguese, built from the open ARASAAC collection — no public dataset existed before. Under construction.",
      },
      from: 2025,
      to: null,
      featured: true,
      blurb: {
        pt: "Modelos de linguagem e pictogramas para comunicação alternativa e ampliada em português, a língua para a qual não existia corpus público.",
        en: "Language models and pictograms for augmentative and alternative communication in Portuguese, the language that had no public corpus.",
      },
      periodLabel: { pt: "2025 — atual", en: "2025 — present" },
      status: "active",
      title: {
        pt: "Janda.IA — Comunicação Alternativa e Ampliada",
        en: "Janda.IA — Augmentative and Alternative Communication",
      },
      role: { pt: "Pesquisador · coordenação de André Câmara", en: "Researcher · coordinated by André Câmara" },
      desc: {
        pt: "Comunicação alternativa e ampliada é o conjunto de recursos que permite alguém se expressar quando a fala não está disponível: pranchas de pictogramas, seleção assistida, construção de sentenças. O levantamento que abriu o projeto mostrou que <strong>não existe corpus público de CAA em português brasileiro</strong>: tudo o que havia era em inglês, ou fechado. Sem corpus não há modelo, então a primeira frente foi construí-lo, a partir do acervo aberto de pictogramas do <a href=\"https://arasaac.org\" target=\"_blank\" rel=\"noopener\">ARASAAC</a>.",
        en: "Augmentative and alternative communication is the set of resources that lets someone express themselves when speech is unavailable: pictogram boards, assisted selection, sentence construction. The survey that opened the project found that <strong>no public AAC corpus exists in Brazilian Portuguese</strong>: what existed was in English, or closed. Without a corpus there is no model, so the first front was building one, from the open pictogram collection of <a href=\"https://arasaac.org\" target=\"_blank\" rel=\"noopener\">ARASAAC</a>.",
      },
      contributions: {
        pt: [
          "Seleção e justificativa das fontes primárias, diante da ausência de corpus de CAA em português",
          "Curadoria e anotação do corpus, com taxonomia hierárquica de vocabulário nuclear e periférico",
          "Extração de pictogramas e construção de um grafo de conhecimento (PictoInstruct-KG)",
          "Sistema de recomendação de pictogramas e modelos de linguagem compactos com adaptadores LoRA",
        ],
        en: [
          "Selecting and justifying primary sources, given the absence of a Portuguese AAC corpus",
          "Curating and annotating the corpus, with a hierarchical core and fringe vocabulary taxonomy",
          "Pictogram extraction and construction of a knowledge graph (PictoInstruct-KG)",
          "A pictogram recommendation system and compact language models with LoRA adapters",
        ],
      },
      outputs: {
        pt: "Projeto de subvenção econômica da <strong>FINEP</strong>, coordenado por <strong>André Câmara</strong>, em parceria entre a UFRPE e a <a href=\"https://livox.com.br\" target=\"_blank\" rel=\"noopener\">Livox</a>.",
        en: "An economic subvention project funded by <strong>FINEP</strong>, coordinated by <strong>André Câmara</strong>, in partnership between UFRPE and <a href=\"https://livox.com.br\" target=\"_blank\" rel=\"noopener\">Livox</a>.",
      },
      tags: ["Acessibilidade", "LLM", "Grafo de Conhecimento", "Pictogramas"],
    },
    {
      id: "clustering",
      dormant: true,
      from: 2009,
      to: 2015,
      blurb: { pt: "A base teórica de tudo: algoritmos de agrupamento que incorporam supervisão parcial na função objetivo e aprendem o peso de cada variável.", en: "The theoretical base of everything else: clustering algorithms that embed partial supervision in the objective function and learn each variable's weight." },
      periodLabel: { pt: "2009 — 2015", en: "2009 — 2015" },
      status: "done",
      title: { pt: "Agrupamento Semissupervisionado Adaptativo", en: "Adaptive Semi-Supervised Clustering" },
      role: { pt: "Doutorado e mestrado · UFPE", en: "Doctorate and master's · UFPE" },
      desc: {
        pt: "Linha fundacional da minha pesquisa. Desenvolvi uma família de algoritmos particionais que incorporam supervisão parcial diretamente na função objetivo e aprendem <strong>pesos adaptativos por variável e por grupo</strong> durante a otimização, entre eles o NebFuzz, uma variante <em>p</em>-exponencial ajustável e versões ISODATA adaptativas.",
        en: "The foundational line of my research. I developed a family of partitional algorithms that embed partial supervision directly in the objective function and learn <strong>adaptive per-variable, per-cluster weights</strong> during optimization, among them NebFuzz, an adjustable <em>p</em>-exponential variant, and adaptive ISODATA versions.",
      },
      tags: ["Fuzzy Clustering", "Otimização", "Bioinformática"],
      outputs: {
        pt: "IEEE FUZZ-IEEE, IEEE SMC, ESANN, SBRN. Aplicado à predição de funções gênicas e à segmentação de imagens coloridas.",
        en: "IEEE FUZZ-IEEE, IEEE SMC, ESANN, SBRN. Applied to gene function prediction and color image segmentation.",
      },
    },
  ],

  /* ---------- Formação ---------- */
  education: [
    {
      period: "2010 — 2015",
      work: "thesis",
      degree: { pt: "Doutorado em Ciência da Computação", en: "Ph.D. in Computer Science" },
      inst: { pt: "Universidade Federal de Pernambuco (CIn/UFPE)", en: "Federal University of Pernambuco (CIn/UFPE)" },
      thesis: {
        pt: "Algoritmos Particionais Semissupervisionados com Ponderação Automática de Variáveis",
        en: "Semi-Supervised Partitional Algorithms with Automatic Variable Weighting",
      },
      advisor: "Francisco de Assis Tenório de Carvalho",
      funding: { pt: "Bolsista FACEPE", en: "FACEPE fellowship" },
    },
    {
      period: "2007 — 2009",
      work: "dissertation",
      degree: { pt: "Mestrado em Ciência da Computação", en: "M.Sc. in Computer Science" },
      inst: { pt: "Universidade Federal de Pernambuco (CIn/UFPE)", en: "Federal University of Pernambuco (CIn/UFPE)" },
      thesis: {
        pt: "Um Novo Algoritmo de Agrupamento Semissupervisionado Baseado no Fuzzy C-Means",
        en: "A New Semi-Supervised Clustering Algorithm Based on Fuzzy C-Means",
      },
      advisor: "Francisco de Assis Tenório de Carvalho",
      funding: { pt: "Bolsista CNPq", en: "CNPq fellowship" },
    },
    {
      period: "2000 — 2006",
      work: "undergrad",
      degree: { pt: "Graduação em Engenharia da Computação", en: "B.Sc. in Computer Engineering" },
      inst: { pt: "Universidade de Pernambuco (POLI/UPE)", en: "University of Pernambuco (POLI/UPE)" },
      thesis: {
        pt: "e-Recommender: Sistema Inteligente de Recomendação para Comércio Eletrônico",
        en: "e-Recommender: An Intelligent Recommendation System for E-Commerce",
      },
      advisor: "Fernando Buarque de Lima Neto",
    },
  ],

  /* ---------- Trajetória profissional ---------- */
  positions: [
    {
      period: { pt: "2025 — atual", en: "2025 — present" },
      title: { pt: "Professor Associado", en: "Associate Professor" },
      org: { pt: "UFRPE — Departamento de Computação", en: "UFRPE — Department of Computing" },
    },
    {
      period: { pt: "2013 — 2025", en: "2013 — 2025" },
      title: { pt: "Professor Adjunto", en: "Assistant Professor" },
      org: { pt: "UFRPE — Departamento de Computação", en: "UFRPE — Department of Computing" },
    },
    {
      period: { pt: "2020 — 2024", en: "2020 — 2024" },
      title: { pt: "Professor externo — Mineração Textual", en: "External lecturer — Text Mining" },
      org: { pt: "UPE — Especialização em Ciência de Dados e Analytics", en: "UPE — Specialization in Data Science and Analytics" },
    },
    {
      /* O VCL foi criado em 2022; ele está no laboratório desde a fundação. */
      period: { pt: "2022 — atual", en: "2022 — present" },
      title: { pt: '<a href="https://dc.ufrpe.br/node/14" target="_blank" rel="noopener">VCL — Visual Computing Lab</a>', en: '<a href="https://dc.ufrpe.br/node/14" target="_blank" rel="noopener">VCL — Visual Computing Lab</a>' },
      org: { pt: "Um dos líderes · Departamento de Computação, UFRPE", en: "One of the leaders · Department of Computing, UFRPE" },
    },
    {
      period: { pt: "2021 — atual", en: "2021 — present" },
      title: { pt: '<a href="https://aiboxlab.org" target="_blank" rel="noopener">AIBox Lab</a>', en: '<a href="https://aiboxlab.org" target="_blank" rel="noopener">AIBox Lab</a>' },
      org: { pt: "Membro · Departamento de Computação, UFRPE", en: "Member · Department of Computing, UFRPE" },
    },
    {
      period: { pt: "2021 — atual", en: "2021 — present" },
      title: { pt: '<a href="https://www.nees.ufal.br" target="_blank" rel="noopener">NEES</a>', en: '<a href="https://www.nees.ufal.br" target="_blank" rel="noopener">NEES</a>' },
      org: { pt: "Membro · UFAL", en: "Member · UFAL" },
    },
  ],

  /* ---------- Ensino ---------- */
  teaching: {
    intro: {
      pt: "Ministro disciplinas de graduação e pós-graduação na UFRPE. O material de várias delas é aberto: cadernos Jupyter com o código das aulas e dos exercícios, no GitHub, livres para quem quiser usar em outra turma.",
      en: "I teach undergraduate and graduate courses at UFRPE. Material for several of them is open: Jupyter notebooks with the code from the lectures and exercises, on GitHub, free for anyone to reuse in another classroom.",
    },
    courses: [
      { name: { pt: "Inteligência Artificial", en: "Artificial Intelligence" }, level: { pt: "Graduação", en: "Undergraduate" } },
      { name: { pt: "Redes Neurais Artificiais", en: "Artificial Neural Networks" }, level: { pt: "Graduação e Mestrado", en: "Undergraduate & Master's" }, repo: "https://github.com/valmirf/redes_neurais_pos" },
      { name: { pt: "Processamento de Imagens", en: "Image Processing" }, level: { pt: "Graduação", en: "Undergraduate" }, repo: "https://github.com/valmirf/processamento_imagens" },
      { name: { pt: "Mineração Textual", en: "Text Mining" }, level: { pt: "Pós-graduação", en: "Graduate" }, repo: "https://github.com/valmirf/mineracao_textual" },
      { name: { pt: "Teoria da Computação", en: "Theory of Computation" }, level: { pt: "Graduação", en: "Undergraduate" } },
      { name: { pt: "Introdução à Programação", en: "Introduction to Programming" }, level: { pt: "Graduação", en: "Undergraduate" } },
    ],
  },

  /* ---------- Orientações ---------- */
  supervision: {
    intro: {
      pt: "Oriento no Mestrado Acadêmico em Informática Aplicada (PPGIA/UFRPE) e na graduação em Ciência da Computação. Vários dos trabalhos concluídos resultaram em publicações em conferências e periódicos internacionais.",
      en: "I supervise in the Academic Master's in Applied Informatics (PPGIA/UFRPE) and in the undergraduate Computer Science program. Several of the completed projects led to publications at international conferences and journals.",
    },
    current: [
      /* Orientação em andamento pode ficar sem `topic`: enquanto o tema não
         está definido, a linha simplesmente não aparece. Acrescente
         topic: { pt: "...", en: "..." } quando o título fechar. */
      { name: "Katisshaline Fazane dos Santos", since: "2026.1", level: { pt: "Mestrado", en: "Master's" },
        topic: { pt: "Taxonomia de erros em matemática manuscrita no ensino fundamental", en: "A taxonomy of errors in elementary-school handwritten mathematics" } },
      { name: "Lucas Nascimento Tavora", since: "2026.1", level: { pt: "Mestrado", en: "Master's" },
        topic: { pt: "Reconhecimento de redações manuscritas escolares em nível de texto", en: "Text-level recognition of handwritten school essays" } },
      { name: "Lucas Matheus do N. Alves", since: "2025", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "Processos de binarização de folhas manuscritas para o reconhecimento de redação", en: "Binarization of handwritten sheets for essay recognition" } },
      { name: "Everton da Silva Souza", since: "2025", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "Detecção de equações manuscritas em dispositivos móveis desconectados e de baixo custo",
                 en: "Handwritten equation detection in disconnected, low-cost mobile devices" } },
    ],
    alumni: [
      { name: "Nicholas Camargo Silva", year: "2026", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "RealMath: reconhecimento de escrita matemática manuscrita infantil em atividades escolares reais", en: "RealMath: recognizing children's handwritten mathematics in real school activities" },
        note: { pt: "Publicado no SIBGRAPI 2026.", en: "Published at SIBGRAPI 2026." } },
      { name: "Cicero Pereira de Lima Júnior", year: "2026", level: { pt: "Mestrado", en: "Master's" },
        topic: { pt: "Otimização multiobjetivo de algoritmos de reconhecimento de equações matemáticas do ensino fundamental", en: "Multi-objective optimization of elementary-school mathematical equation recognition" } },
      { name: "Matheus Florentino S. C. G. dos Santos", year: "2026", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "Avaliação comparativa dos modelos CAN, SAN e SAM no reconhecimento de expressões matemáticas manuscritas",
                 en: "A comparative evaluation of the CAN, SAN, and SAM models for handwritten mathematical expression recognition" } },
      { name: "Edivaldo Leitão de A. Neto", year: "2026", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "Análise de comparação entre modelos de compreensão visual de documentos usando LoRA",
                 en: "A comparison of document visual understanding models using LoRA" } },
      { name: "Pedro Paulo Barros Interaminense", year: "2025", level: { pt: "Mestrado", en: "Master's" },
        topic: { pt: "Do manuscrito ao digital: reconhecimento óptico de caracteres e pós-processamento ortográfico em escrita estudantil brasileira", en: "From handwriting to digital: optical character recognition and spelling post-processing in Brazilian student writing" } },
      { name: "Lucas Valentim Dias", year: "2025", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "Aplicação de reconhecimento de texto manuscrito (HTR) para a digitalização de redações do ensino médio em português",
                 en: "Applying handwritten text recognition (HTR) to digitize high-school essays in Portuguese" } },
      { name: "Everton da Silva Souza", year: "2025", level: { pt: "Iniciação científica", en: "Research fellowship" },
        topic: { pt: "Detecção de equações manuscritas em dispositivos móveis desconectados e de baixo custo",
                 en: "Handwritten equation detection in disconnected, low-cost mobile devices" },
        note: { pt: "Publicado no AIED 2024.", en: "Published at AIED 2024." } },
      { name: "Diego Rafael Ferreira de Souza", year: "2024", level: { pt: "Graduação", en: "Undergraduate" },
        topic: { pt: "Análise comparativa de técnicas de aumento de dados no reconhecimento de gestos de mão",
                 en: "Comparative Analysis of Data Augmentation Techniques in Hand Gesture Recognition" } },
      { name: "Charles Nícollas Cavalcante Freitas", year: "2020", level: { pt: "Mestrado", en: "Master's" },
        topic: { pt: "Sistema automático de reconhecimento de alimentos para auxílio nutricional (MyFood)", en: "Automatic food recognition system for nutritional support (MyFood)" },
        note: { pt: "Publicado no SIBGRAPI 2020.", en: "Published at SIBGRAPI 2020." } },
      { name: "Sérgio Chevtchenko", year: "2018", level: { pt: "Mestrado", en: "Master's" },
        topic: { pt: "Rede convolucional com fusão de características para reconhecimento de gestos em tempo real", en: "CNN with feature fusion for real-time hand posture recognition" },
        note: { pt: "Publicado em <em>Applied Soft Computing</em>; hoje pesquisador em aprendizado de máquina.", en: "Published in <em>Applied Soft Computing</em>; now a machine learning researcher." } },
    ],
    note: {
      pt: "Além dessas, orientei dezenas de trabalhos de conclusão de curso e vários projetos de iniciação científica em Ciência da Computação na UFRPE.",
      en: "In addition, I have supervised dozens of undergraduate final projects and several research fellowships in Computer Science at UFRPE.",
    },
  },

  /* ---------- Serviço acadêmico ---------- */
  service: {
    pt: [
      "Um dos líderes do <a href='https://dc.ufrpe.br/node/14' target='_blank' rel='noopener'><strong>VCL — Visual Computing Lab</strong></a>, de computação visual, e membro do <a href='https://aiboxlab.org' target='_blank' rel='noopener'><strong>AIBox Lab</strong></a>, de inteligência artificial, ambos no Departamento de Computação da UFRPE.",
      "Membro pesquisador do <a href='https://www.nees.ufal.br' target='_blank' rel='noopener'><strong>NEES</strong></a>, na UFAL.",
      "Participação em mais de 30 bancas de mestrado, doutorado, qualificação e trabalhos de conclusão na UFRPE, UFPE e UPE.",
      "Revisor e autor em BRACIS, SIBGRAPI, ENIAC, SBIE, AIED, IJCNN e ICTAI.",
    ],
    en: [
      "One of the leaders of <a href='https://dc.ufrpe.br/node/14' target='_blank' rel='noopener'><strong>VCL — Visual Computing Lab</strong></a>, for visual computing, and a member of <a href='https://aiboxlab.org' target='_blank' rel='noopener'><strong>AIBox Lab</strong></a>, for artificial intelligence, both in UFRPE's Department of Computing.",
      "A research member of <a href='https://www.nees.ufal.br' target='_blank' rel='noopener'><strong>NEES</strong></a>, at UFAL.",
      "Served on more than 30 master's, doctoral, qualifying, and undergraduate thesis committees at UFRPE, UFPE, and UPE.",
      "Reviewer and author at BRACIS, SIBGRAPI, ENIAC, SBIE, AIED, IJCNN, and ICTAI.",
    ],
  },

  /* ---------- Rótulos de tópico (filtros de publicação) ---------- */
  topicLabels: {
    vision: { pt: "Visão computacional", en: "Computer vision" },
    ocr:    { pt: "Reconhecimento de manuscrito", en: "Handwriting recognition" },
    aied:   { pt: "IA na Educação", en: "AI in Education" },
    nlp:    { pt: "Linguagem natural", en: "Natural language" },
    ml:     { pt: "Aprendizado de máquina", en: "Machine learning" },
  },

  /* ---------- Publicações ---------- */
  publications: [
    { y: 2026, t: "A Mixed User-Centered Approach to Enable Augmented Intelligence in Intelligent Tutoring Systems: The Case of MathAIde App", doi: "10.1080/10447318.2025.2553778", a: "G. Guerino, L. Rodrigues, L. Bianchini, M. Alves, M. Marinho, T. Veloso, V. Macario, D. Dermeval, T. Vieira, I. I. Bittencourt, S. Isotani", v: "International Journal of Human–Computer Interaction, 42(8), 6558–6580", k: "journal", c: 2, topic: "aied", proj: "mathaide" },
    { y: 2026, t: "Redesigning the Validation of AI-Generated Content in an AIED-Unplugged System: A Participatory Design Study with Teachers", doi: "10.1007/978-3-032-29788-4_24", a: "E. Neto, M. Alves, V. Aguiar, A. Barros, M. Santos, J. Gomes, G. Silva, M. Siqueira, I. I. Bittencourt, S. Isotani, V. Macario, D. Dermeval, L. Rodrigues", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", topic: "aied", proj: "mathaide" },
    { y: 2026, t: "AIED Unplugged, Teacher Workload, and Numeracy Learning: A Clustered Quasi-Experimental Mixed-Methods Study", doi: "10.1186/s40561-026-00465-x", s: { pt: "Primeiro estudo quantitativo do projeto: ensaio quase-experimental com grupos, medindo carga de trabalho do professor e aprendizagem de numeracia.", en: "The project's first quantitative study: a clustered quasi-experimental trial measuring teacher workload and numeracy learning." }, a: "L. Rodrigues, G. Guerino, T. E. Silva, L. Bianchini, M. Alves, G. C. Challco, T. Vieira, M. Marinho, V. Macario, D. Dermeval, I. I. Bittencourt, S. Isotani", v: "Smart Learning Environments, 13(1), 48", k: "journal", c: 1, hl: true, topic: "aied", proj: "mathaide" },
    { y: 2026, t: "RealMath: Recognition of Children's Handwritten Mathematical Expressions in Real-World School Activities", a: "N. C. Silva, E. Souza, F. R. Cordeiro, R. Carvalho, S. Chevtchenko, L. Rodrigues, V. Macario", v: "SIBGRAPI Conference on Graphics, Patterns and Images, 591–599", k: "conference", topic: "ocr", proj: "mathaide" },
    { y: 2026, t: "Aritma: Aplicativo Offline para Apoio à Geração de Lista de Questões Matemáticas alinhadas à BNCC com SLMs", a: "L. Rodrigues, A. Barros, M. Monteiro, M. Alves, E. Neto, V. Aguiar, J. G. Silva, D. Dermeval, I. I. Bittencourt, S. Isotani, V. Macario", v: "Congresso Brasileiro de Informática na Educação (CBIE), 148–151", k: "conference", award: { pt: "Menção Honrosa", en: "Honourable Mention" }, s: { pt: "Menção Honrosa na categoria Protótipo do Apps.Edu, o concurso de soluções e objetos de aprendizagem do CBIE 2026. O aplicativo gera listas de questões alinhadas à BNCC sem conexão, e saiu do projeto financiado pela Fundação Itaú Social.", en: "Honourable Mention in the Prototype category of Apps.Edu, the learning-solutions contest at CBIE 2026. The app generates BNCC-aligned question lists with no connection, and came out of the project funded by the Itaú Social Foundation." }, topic: "aied", proj: "mathaide" },
    { y: 2025, t: "Forecasting AWS Spot Prices: Comparative Analysis of Deep Learning Architectures and Residual Auto-Correlation", doi: "10.1007/s11761-025-00475-6", a: "S. Berdine, V. Macario, R. W. A. de Medeiros", v: "Service Oriented Computing and Applications", k: "journal", topic: "ml" },
    { y: 2025, t: "“Small Device, Big Decision”: Comparing Lightweight LLMs' Computational Performance and Output Quality for AIED Unplugged", doi: "10.1007/978-3-031-99267-4_20", a: "M. Monteiro, A. Barros, L. Rodrigues, D. Dermeval, I. I. Bittencourt, S. Isotani, V. Macario", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", c: 4, topic: "aied", proj: "mathaide" },
    { y: 2025, t: "Geração de Questões com LLMs Leves: Um Estudo Inicial sobre a Percepção de Educadores", doi: "10.5753/sbie.2025.12574", a: "M. M. Santos, A. P. Barros, E. Santos, J. G. da Silva, S. Isotani, I. I. Bittencourt, V. Macario", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", c: 4, topic: "aied", proj: "mathaide" },
    { y: 2025, t: "MathAIde: A Qualitative Study of Teachers' Perceptions of an ITS Unplugged for Underserved Regions", doi: "10.1007/s40593-024-00397-y", s: { pt: "Estudo em sala de aula real com 3 professores e 49 alunos ao longo de 12 aulas, avaliando um tutor inteligente que funciona sem internet.", en: "A real-classroom study with 3 teachers and 49 students across 12 lessons, evaluating an intelligent tutor that works without internet." }, a: "L. Rodrigues, G. Guerino, T. E. V. Silva, G. C. Challco, L. Oliveira, R. S. da Penha, R. F. Mello, T. Vieira, M. Marinho, V. Macario, I. I. Bittencourt, D. Dermeval, S. Isotani", v: "International Journal of Artificial Intelligence in Education, 35(1), 2–30", k: "journal", c: 31, hl: true, topic: "aied", proj: "mathaide" },
    { y: 2025, t: "Integrating Participatory Design and Dual-Track Software Development Process: A Case Study from an Intelligent Mathematics Tutoring System", doi: "10.5753/cibse.2025.35290", a: "J. V. Assis, G. Guerino, L. Rodrigues, V. Macario, M. Marinho", v: "Congresso Ibero-Americano em Engenharia de Software (CIbSE)", k: "conference", c: 2, topic: "aied", proj: "mathaide" },
    { y: 2025, t: "Remote Team Management in Educational System Development: A Work-From-Home Experience on Developing an Unplugged Mathematics Tutoring Solution", doi: "10.1109/CLEI67442.2025.11420811", a: "J. V. Assis, L. Rodrigues, V. Macario, G. Guerino, M. Marinho", v: "Latin American Computer Conference (CLEI)", k: "conference", topic: "aied", proj: "mathaide" },
    { y: 2024, t: "Towards Explainable Automatic Punctuation Restoration for Portuguese Using Transformers", doi: "10.1016/j.eswa.2024.125097", a: "T. B. de Lima, V. Rolim, A. C. A. Nascimento, P. Miranda, V. Macario, L. Rodrigues, E. Freitas, D. Gašević, R. F. Mello", v: "Expert Systems with Applications, 257, 125097", k: "journal", c: 6, hl: true, topic: "nlp", proj: "nlp-pt" },
    { y: 2024, t: "Mathematics Intelligent Tutoring Systems with Handwritten Input: A Scoping Review", doi: "10.1007/s10639-023-12245-y", a: "L. Rodrigues, F. D. Pereira, M. Marinho, V. Macario, I. I. Bittencourt, S. Isotani, D. Dermeval, R. F. Mello", v: "Education and Information Technologies, 29(9), 11183–11209", k: "journal", c: 20, hl: true, topic: "aied", proj: "mathaide" },
    { y: 2024, t: "An Optimization Approach for Elementary School Handwritten Mathematical Expression Recognition", doi: "10.1007/978-3-031-64312-5_28", a: "S. F. Chevtchenko, R. Carvalho, L. Rodrigues, E. Souza, D. Rosa, F. Cordeiro, C. Pereira, T. Vieira, M. Marinho, D. Dermeval, I. I. Bittencourt, S. Isotani, V. Macario", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", c: 3, topic: "ocr", proj: "mathaide" },
    { y: 2024, t: "Handwritten Equation Detection in Disconnected, Low-Cost Mobile Devices", doi: "10.1007/978-3-031-64312-5_16", a: "E. Souza, E. L. Santos, L. Rodrigues, D. Rosa, F. Cordeiro, C. Pereira, S. Chevtchenko, R. Carvalho, T. Vieira, M. Marinho, D. Dermeval, I. I. Bittencourt, S. Isotani, V. Macario", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", topic: "ocr", proj: "mathaide" },
    { y: 2024, t: "Can VLM Understand Children's Handwriting? An Analysis on Handwritten Mathematical Equation Recognition", doi: "10.1007/978-3-031-64315-6_28", a: "C. Pereira Júnior, L. Rodrigues, N. Costa, V. Macario, R. F. Mello", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", topic: "ocr", proj: "mathaide" },
    { y: 2024, t: "Knowledge Tracing Unplugged: From Data Collection to Model Deployment", doi: "10.1007/978-3-031-64302-6_7", a: "L. Rodrigues, A. P. Avila-Santos, T. E. Silva, R. S. da Penha, C. Neto, G. Challco, E. L. dos Santos, E. Souza, G. Guerino, T. Vieira, M. Marinho, V. Macario, I. I. Bittencourt, D. Dermeval, S. Isotani", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", c: 3, topic: "aied", proj: "mathaide" },
    { y: 2024, t: "AESVoting: Automatic Essay Scoring with BERT and Voting Classifiers", a: "T. B. de Lima, E. Freitas, V. Macario", v: "International Conference on Computational Processing of Portuguese (PROPOR)", k: "conference", c: 4, topic: "nlp", proj: "nlp-pt" },
    { y: 2024, t: "Design, Development and Evaluation of a Lightweight Knowledge-Based System for Theoretically-Grounded Math Error Classification", doi: "10.5753/sbie.2024.242500", a: "A. P. Avila-Santos, L. Rodrigues, T. E. V. Veloso, T. Vieira, M. Marinho, V. Macario, D. Dermeval, I. I. Bittencourt, S. Isotani", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", c: 2, topic: "aied", proj: "mathaide" },
    { y: 2024, t: "MathAIde in the Classroom: A Qualitative Analysis of Teachers' Perspectives of Intelligent Tutoring Systems Unplugged", doi: "10.5753/sbie.2024.242017", a: "L. Rodrigues, G. Guerino, T. E. V. Silva, L. Bianchini, M. X. M. Alves, T. Vieira, M. Marinho, V. Macario, D. Dermeval, I. I. Bittencourt, S. Isotani", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", c: 9, topic: "aied", proj: "mathaide" },
    { y: 2023, t: "Recognizing Handwritten Mathematical Expressions of Vertical Addition and Subtraction", doi: "10.1109/SIBGRAPI59091.2023.10347150", a: "D. Rosa, F. R. Cordeiro, R. Carvalho, E. Souza, S. Chevtchenko, L. Rodrigues, M. Marinho, T. Vieira, V. Macario", v: "SIBGRAPI Conference on Graphics, Patterns and Images", k: "conference", c: 9, topic: "ocr", proj: "mathaide" },
    { y: 2023, t: "Teacher-Centered Intelligent Tutoring Systems: Design Considerations from Brazilian Public School Teachers", doi: "10.5753/sbie.2023.235159", s: { pt: "Premiado como Melhor Artigo da trilha de IA na Educação do SBIE 2023.", en: "Best Paper of the AI in Education track at SBIE 2023." }, a: "L. Rodrigues, G. Guerino, G. C. Challco, T. E. Veloso, L. Oliveira, R. S. da Penha, R. F. Mello, T. Vieira, M. Marinho, V. Macario, I. I. Bittencourt, S. Isotani, D. Dermeval", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", c: 11, award: true, topic: "aied", proj: "mathaide" },
    { y: 2023, t: "A Case Study on AIED Unplugged Applied to Public Policy for Learning Recovery Post-Pandemic in Brazil", doi: "10.1007/978-3-031-36336-8_120", a: "C. Portela, R. Lisbôa, K. Yasojima, T. Cordeiro, A. Silva, D. Dermeval, L. Marques, J. Santos, R. F. Mello, V. Macario, I. I. Bittencourt, S. Isotani", v: "International Conference on Artificial Intelligence in Education (AIED)", k: "conference", c: 17, topic: "aied", proj: "mathaide" },
    { y: 2023, t: "ITS Unplugged: Leapfrogging the Digital Divide for Teaching Numeracy Skills in Underserved Populations", a: "T. E. Veloso, G. C. Challco, L. Rodrigues, F. M. Versuti, R. Sena da Penha, V. Macario", v: "Workshop Towards the Future of AI-Augmented Human Tutoring in Math Learning", k: "conference", c: 13, topic: "aied", proj: "mathaide" },
    { y: 2023, t: "Automatic Punctuation Verification of School Students' Essay in Portuguese", doi: "10.5753/eniac.2023.233559", a: "T. B. de Lima, L. Rodrigues, V. Macario, E. Freitas, R. F. Mello", v: "Encontro Nacional de Inteligência Artificial e Computacional (ENIAC)", k: "conference", c: 4, topic: "nlp", proj: "nlp-pt" },
    { y: 2023, t: "Algoritmos de Reconhecimento de Dígitos para Integração de Equações Manuscritas em Sistemas Tutores Inteligentes", doi: "10.5753/sbie.2023.235237", a: "S. Chevtchenko, L. Rodrigues, D. Rosa, F. Cordeiro, R. Carvalho, E. Souza, T. Vieira, D. Dermeval, I. I. Bittencourt, S. Isotani, M. Marinho, V. Macario", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", c: 4, topic: "ocr", proj: "mathaide" },
    { y: 2023, t: "Automated Thematic Coherence Scoring of Student Essays Written in Portuguese", doi: "10.5753/sbie.2023.233447", a: "R. Pacheco, L. Rodrigues, L. Lins, P. Miranda, V. Macario, S. Isotani, T. Cordeiro, I. I. Bittencourt, D. Dermeval, D. Gašević, R. F. Mello", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", c: 1, topic: "nlp", proj: "nlp-pt" },
    { y: 2023, t: "Clustering Evaluation", a: "V. Macario", v: "Introduction to Computational Intelligence (IEEE Computational Intelligence Society Open Access Book, vol. 1), p. 241", k: "chapter", topic: "ml", proj: "clustering" },
    { y: 2022, t: "Agrupamento Automático de Mensagens em Fóruns Educacionais", doi: "10.5753/sbie.2022.224635", a: "F. Mariano, V. Macario, R. F. Mello", v: "Simpósio Brasileiro de Informática na Educação (SBIE)", k: "conference", topic: "nlp", proj: "nlp-pt" },
    { y: 2021, t: "Semantic Segmentation for People Detection on Beach Images", doi: "10.5753/eniac.2021.18295", s: { pt: "Segmentação semântica sobre 300 imagens de praia; a LinkNet alcança F-score de 90,89% separando banhista de mar, areia e céu.", en: "Semantic segmentation over 300 beach images; LinkNet reaches a 90.89% F-score separating bathers from sea, sand, and sky." }, a: "L. A. Monte, E. G. Oliveira, F. R. Cordeiro, V. Macario", v: "Encontro Nacional de Inteligência Artificial e Computacional (ENIAC)", k: "conference", c: 1, topic: "vision", proj: "banhistas" },
    { y: 2020, t: "MyFood: A Food Segmentation and Classification System to Aid Nutritional Monitoring", data: "https://doi.org/10.5281/zenodo.4041488", doi: "10.1109/SIBGRAPI51738.2020.00039", s: { pt: "Um conjunto de 1.250 imagens de pratos brasileiros em 9 classes, com segmentação por FCN e Mask R-CNN atingindo IoU de 0,70. O dataset está público no Zenodo sob CC-BY.", en: "A dataset of 1,250 Brazilian meal images across 9 classes, segmented by FCN and Mask R-CNN at 0.70 IoU. The dataset is public on Zenodo under CC-BY." }, a: "C. N. C. Freitas, F. R. Cordeiro, V. Macario", v: "SIBGRAPI Conference on Graphics, Patterns and Images", k: "conference", c: 71, hl: true, topic: "vision", proj: "myfood" },
    { y: 2020, t: "A Study of Deep Learning Approaches for Classification and Detection Chromosomes in Metaphase Images", doi: "10.1007/s00138-020-01115-z", s: { pt: "A partir de 74 metáfases reais do laboratório de dosimetria do CRCN-NE, 2.174 regiões classificadas com VGG16 a 0,98 de sensibilidade e 0,99 de especificidade.", en: "From 74 real metaphases from the CRCN-NE dosimetry laboratory, 2,174 regions classified by VGG16 at 0.98 sensitivity and 0.99 specificity." }, a: "M. F. S. Andrade, L. V. Dias, V. Macario, F. F. Lima, S. F. Hwang, J. C. G. Silva, F. R. Cordeiro", v: "Machine Vision and Applications, 31(7), 65", k: "journal", c: 25, hl: true, topic: "vision", proj: "cromossomos" },
    { y: 2018, t: "A Convolutional Neural Network with Feature Fusion for Real-Time Hand Posture Recognition", doi: "10.1016/j.asoc.2018.09.010", s: { pt: "Fusão de características numa rede convolucional que roda em tempo real; é o trabalho mais citado da minha produção.", en: "Feature fusion in a convolutional network that runs in real time; this is my most-cited paper." }, a: "S. F. Chevtchenko, R. F. Vale, V. Macario, F. R. Cordeiro", v: "Applied Soft Computing, 73, 748–766", k: "journal", c: 127, hl: true, topic: "vision", proj: "gestos" },
    { y: 2018, t: "Multi-Objective Optimization for Hand Posture Recognition", doi: "10.1016/j.eswa.2017.09.046", s: { pt: "Trata reconhecimento de gestos como busca explícita na fronteira de Pareto entre custo computacional e acurácia, chegando a 97,63% no conjunto Massey.", en: "Frames gesture recognition as an explicit search on the Pareto frontier between computational cost and accuracy, reaching 97.63% on the Massey set." }, a: "S. F. Chevtchenko, R. F. Vale, V. Macario", v: "Expert Systems with Applications, 92, 170–181", k: "journal", c: 54, hl: true, topic: "vision", proj: "gestos" },
    { y: 2018, t: "Plant Classification Using Artificial Neural Networks", doi: "10.1109/IJCNN.2018.8489701", a: "L. D. S. Pacifico, V. Macario, J. F. L. Oliveira", v: "International Joint Conference on Neural Networks (IJCNN)", k: "conference", c: 41, hl: true, topic: "ml" },
    { y: 2018, t: "Deep Learning for People Detection on Beach Images", doi: "10.1109/BRACIS.2018.00045", a: "S. Chevtchenko, R. Vale, F. Cordeiro, V. Macario", v: "Brazilian Conference on Intelligent Systems (BRACIS)", k: "conference", c: 7, topic: "vision", proj: "banhistas" },
    { y: 2018, t: "A Fuzzy-Adaptive Approach to Segment Metaphase Chromosome Images", doi: "10.1109/BRACIS.2018.00057", a: "M. F. S. Andrade, F. R. Cordeiro, V. Macario, F. F. Lima, S. F. Hwang, J. C. G. Mendonça", v: "Brazilian Conference on Intelligent Systems (BRACIS)", k: "conference", c: 15, topic: "vision", proj: "cromossomos" },
    { y: 2018, t: "A Multi-Gaussian Fuzzy Membership Function to the Algorithm Fuzzy GrowCut Applied to Segment Lesions in Mammography Images", doi: "10.5753/eniac.2018.4426", s: { pt: "2º lugar na trilha de graduação do ENIAC 2018. Uma função de pertinência multi-gaussiana no Fuzzy GrowCut para delimitar lesões em mamografias.", en: "Second place in the undergraduate track at ENIAC 2018. A multi-Gaussian membership function in Fuzzy GrowCut to delineate lesions in mammograms." }, a: "F. R. Cordeiro, B. Albuquerque, V. Macario", v: "Encontro Nacional de Inteligência Artificial e Computacional (ENIAC)", k: "conference", award: { pt: "2º lugar, trilha de graduação", en: "2nd place, undergraduate track" }, topic: "vision" },
    { y: 2017, t: "Detecting People from Beach Images", doi: "10.1109/ICTAI.2017.00102", s: { pt: "Detecção de banhistas em imagens da orla do Recife com 90,31% de acurácia, num cenário em que as pessoas aparecem pequenas, parcialmente submersas e sob luz variável.", en: "Bather detection in Recife shoreline imagery at 90.31% accuracy, in a scene where people appear small, partly submerged, and under shifting light." }, a: "R. L. da Silva, S. Chevtchenko, A. A. de Moura, F. R. Cordeiro, V. Macario", v: "IEEE International Conference on Tools with Artificial Intelligence (ICTAI)", k: "conference", c: 9, topic: "vision", proj: "banhistas" },
    { y: 2017, t: "A Study of Swimmers Detection in Beach Images", a: "R. L. da Silva, S. Chevtchenko, A. A. de Moura, V. Macario, F. R. Cordeiro", v: "Workshop de Visão Computacional (WVC)", k: "conference", c: 1, topic: "vision", proj: "banhistas" },
    { y: 2017, t: "Binarization Algorithms Applied to Chromosomes Image Segmentation", a: "A. L. Jesus, V. Macario, F. R. Cordeiro, S. F. Hwang, F. F. Lima", v: "Workshop de Visão Computacional (WVC)", k: "conference", topic: "vision", proj: "cromossomos" },
    { y: 2016, t: "Allocation of Volunteers in Non-Governmental Organizations Aided by Non-Supervised Learning", doi: "10.1109/BRACIS.2016.049", a: "C. M. M. Bezerra, D. R. B. Araújo, V. Macario", v: "Brazilian Conference on Intelligent Systems (BRACIS)", k: "conference", c: 5, topic: "ml" },
    { y: 2014, t: "An Adjustable p-Exponential Clustering Algorithm", a: "V. Macario Filho, F. A. T. de Carvalho", v: "European Symposium on Artificial Neural Networks (ESANN)", k: "conference", topic: "ml", proj: "clustering" },
    { y: 2013, t: "Metaclasses and Zoning for Handwritten Document Recognition", doi: "10.1109/IJCNN.2013.6707056", a: "V. Macario, G. F. P. Silva, M. R. P. Souza, C. Zanchettin, G. D. C. Cavalcanti", v: "International Joint Conference on Neural Networks (IJCNN)", k: "conference", topic: "ocr" },
    { y: 2013, t: "Some Local Adaptive Semi-Supervised Clustering Algorithms", a: "V. Macario, F. A. T. de Carvalho", v: "French-Brazilian Workshop on Numerical and Symbolic Methods of Data Analysis", k: "conference", topic: "ml", proj: "clustering" },
    { y: 2012, t: "An Adaptive Semi-Supervised Fuzzy Clustering Algorithm Based on Objective Function Optimization", doi: "10.1109/FUZZ-IEEE.2012.6251345", a: "V. Macario, F. A. T. de Carvalho", v: "IEEE International Conference on Fuzzy Systems (FUZZ-IEEE)", k: "conference", c: 12, topic: "ml", proj: "clustering" },
    { y: 2012, t: "An Adaptive ISODATA Fuzzy Clustering Algorithm with Partial Supervision", doi: "10.1109/ICSMC.2012.6378028", a: "V. Macario, F. A. T. de Carvalho", v: "IEEE International Conference on Systems, Man, and Cybernetics (SMC)", k: "conference", c: 2, topic: "ml", proj: "clustering" },
    { y: 2012, t: "Predicting Gene Functions Using Semi-Supervised Clustering Algorithms with Objective Function Optimization", doi: "10.1109/SBRN.2012.33", a: "V. Macario, I. G. Costa, J. F. L. Oliveira, F. A. T. de Carvalho", v: "Brazilian Symposium on Neural Networks (SBRN)", k: "conference", c: 1, topic: "ml", proj: "clustering" },
    { y: 2011, t: "NebFuzz: Um Novo Algoritmo de Agrupamento Semi-Supervisionado Baseado no Fuzzy C-Means", a: "V. Macario, F. A. T. de Carvalho", v: "Encontro Nacional de Inteligência Artificial (ENIA)", k: "conference", topic: "ml", proj: "clustering" },
    { y: 2010, t: "A New Approach for Semi-Supervised Clustering Based on Fuzzy C-Means", doi: "10.1109/FUZZY.2010.5584306", a: "V. Macario, F. A. T. de Carvalho", v: "IEEE World Congress on Computational Intelligence (FUZZ-IEEE)", k: "conference", c: 14, topic: "ml", proj: "clustering" },
    { y: 2009, t: "Combining Text Classifiers and Hidden Markov Models for Information Extraction", doi: "10.1142/S0218213009000147", a: "F. A. Barros, E. F. A. Silva, R. B. C. Prudêncio, V. Macario, A. C. A. Nascimento", v: "International Journal on Artificial Intelligence Tools, 18, 311", k: "journal", topic: "nlp" },
    { y: 2008, t: "Automatic Information Extraction in Semi-Structured Official Journals", doi: "10.1109/SBRN.2008.36", a: "V. Macario, R. B. C. Prudêncio, F. A. T. de Carvalho, L. R. Torres, R. Rodrigues Júnior, M. G. Lima", v: "Brazilian Symposium on Neural Networks (SBRN)", k: "conference", c: 2, topic: "nlp" },
    { y: 2008, t: "Hidden Markov Models and Text Classifiers for Information Extraction on Semi-Structured Texts", doi: "10.1109/HIS.2008.63", a: "F. A. Barros, E. F. A. Silva, R. B. C. Prudêncio, V. Macario, A. C. A. Nascimento", v: "International Conference on Hybrid Intelligent Systems (HIS)", k: "conference", topic: "nlp" },
    { y: 2007, t: "An Efficient Thresholding Algorithm for Brazilian Bank Checks", doi: "10.1109/ICDAR.2007.4378702", a: "C. Mello, B. Bezerra, C. Zanchettin, V. Macario", v: "International Conference on Document Analysis and Recognition (ICDAR)", k: "conference", c: 5, topic: "ocr" },
    { y: 2007, t: "Um Método de Filtragem Híbrida Baseado em Perfis Simbólicos Colaborativos", a: "B. L. D. Bezerra, F. A. T. de Carvalho, V. Macario Filho", v: "Encontro Nacional de Inteligência Artificial (ENIA)", k: "conference", c: 1, topic: "ml" },
    { y: 2006, t: "C²: A Collaborative Recommendation System Based on Modal Symbolic User Profile", doi: "10.1109/WI.2006.54", a: "B. L. D. Bezerra, F. A. T. de Carvalho, V. Macario Filho", v: "IEEE/WIC/ACM International Conference on Web Intelligence (WI)", k: "conference", c: 11, topic: "ml" },
  ],
};
