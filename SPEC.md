# Mithidle — especificação para Codex

Jogo de navegador idle em pixel art, com coleção, equipes, missões automáticas e progressão offline. Objetivo: validar retenção e receita sustentável; não há garantia de lucro. Nome provisório, verificar marca.

## Produto e MVP
Começar com região grega e 8 personagens: Zeus, Atena, Hades, Poseidon, Hermes, Medusa, Cérbero e Minotauro. Equipes de 3, uma missão ativa, duração 5/15/60 min, limite offline 8 h, níveis 1–20. Ouro, experiência e fragmentos virtuais; recompensas reivindicadas uma única vez. Tutorial: montar equipe, iniciar missão, coletar e melhorar personagem. Sem dinheiro real no MVP.

## Direção artística
Pixel art original 2D, sprites 48 ou 64 px, ícones 32 px, 4 quadros de repouso, escala nearest-neighbor. Placeholders identificados; registrar autoria e licença de cada recurso. Interface responsiva em português e inglês.

## Arquitetura
React, TypeScript e Vite; Python FastAPI, SQLAlchemy, Alembic e PostgreSQL. Monólito modular, Docker Compose local, API OpenAPI. Servidor autoritativo para tempo, saldos e recompensas. Calcular progresso offline sob demanda com timestamps UTC; transações e idempotência para impedir duplicação. Escalar horizontalmente após medir gargalos; workers e cache somente quando necessários. Backups com restauração testada.

## Dados e API
Entidades: users, sessions, character_templates, owned_characters, regions, missions, mission_runs, inventory_items, wallets, ledger_entries, reward_claims, config_versions e audit_logs. UUID, chaves estrangeiras e valores inteiros. Separar catálogo e instâncias. Validar propriedade e equipe em toda operação.
Rotas: POST /auth/register, POST /auth/login, GET /catalog, GET /me, POST /teams, POST /missions/start, POST /missions/{id}/claim, POST /characters/{id}/upgrade, GET /inventory. Senhas com hash seguro, sessões protegidas e limites de requisições.

## Economia e negócio
Gratuito com cosméticos e assinatura opcional após validar retenção. Não vender promessa de retorno. Medir D1/D7/D30, usuários ativos, conversão, receita média, CAC e margem. Exemplo hipotético: 10 mil usuários mensais × 2% pagantes × R$ 20 = R$ 4 mil brutos, antes de custos e impostos. Testar carga em 100, 1.000 e 10.000 usuários simultâneos, sem prometer capacidade não medida. Marketplace e saques ficam fora do MVP; exigir análise jurídica, tributária e de pagamentos antes de ativar. Evitar sorteios pagos.

## Catálogo e wiki
As entradas abaixo são candidatos, não uma lista exaustiva nem aprovação cultural. Nomes tradicionais não autorizam copiar artes, traduções, marcas ou adaptações modernas. Verificar direitos por território. Consultar comunidades sobre religiões vivas e tradições indígenas; respeitar restrições de representação. Não tratar tradições distintas como uma única cultura.
Jesus Cristo é a figura de maior poder na narrativa ficcional, categoria Supremo, desbloqueada por jornada especial, sem venda ou sorteio. Não é uma classificação objetiva de religiões. Avaliar representação com comunidades antes de publicar.
Cada entrada da wiki deve registrar id, nome, variantes, tradição específica, tipo, resumo, fontes verificadas, contexto cultural, região, classe, habilidades, raridade de jogo, arte e licença, status editorial e disponibilidade. Habilidades e atributos são ficção do jogo, não fatos religiosos. Nenhuma entrada de expansão é obrigatória no MVP.

### Grega
Zeus, Hera, Poseidon, Hades, Atena, Apolo, Ártemis, Ares, Hermes, Afrodite, Medusa, Cérbero, Minotauro, Hidra de Lerna, Hércules, Aquiles, Perseu, Teseu, Hefesto, Deméter, Dionísio, Perséfone, Héstia, Cronos, Prometeu, Pégaso, Quimera, Sereias.

### Nórdica
Odin, Thor, Loki, Freyja, Frigg, Tyr, Heimdall, Baldr, Fenrir, Jörmungandr, Hel, Sleipnir, Freyr, Njord, Skadi, Idun, Nidhogg.

### Egípcia
Rá, Ísis, Osíris, Hórus, Anúbis, Seth, Hathor, Thoth, Bastet, Sekhmet, Sobek, Maat, Ptah, Khnum, Ammit.

### Romana
Júpiter, Juno, Netuno, Plutão, Minerva, Marte, Vênus, Mercúrio, Diana, Vesta, Ceres, Vulcano.

### Hindu
Vishnu, Shiva, Brahma, Lakshmi, Saraswati, Ganesha, Durga, Kali, Krishna, Rama, Hanuman, Parvati, Indra, Garuda.

### Japonesa
Amaterasu, Susanoo, Tsukuyomi, Inari, Izanagi, Izanami, kitsune, tengu, kappa, oni, yuki-onna, Yamata no Orochi.

### Chinesa
Sun Wukong, Zhu Bajie, Tang Sanzang, Sha Wujing, Nezha, Erlang Shen, Chang’e, Imperador de Jade, Guanyin, dragão chinês, jiangshi.

### Mesopotâmica
Gilgamesh, Enkidu, Ishtar, Marduk, Enki, Enlil, Ereshkigal, Tiamat, Humbaba, Pazuzu.

### Celta e irlandesa
Lugh, Brigid, Dagda, Morrígan, Cú Chulainn, Fionn mac Cumhaill, Aengus, banshee.

### Eslava
Perun, Veles, Mokosh, Svarog, Baba Yaga, Koschei, leshy, rusalka.

### Mesoamericana
Quetzalcóatl, Tezcatlipoca, Tlaloc, Huitzilopochtli, Kukulkán, Itzamná, Chaac, Hunahpú, Xbalanqué.

### Andina
Viracocha, Inti, Pachamama, Illapa, Mama Quilla, Supay.

### Iorubá e afro-diaspórica
Exu, Ogum, Oxóssi, Xangô, Iemanjá, Oxum, Iansã, Obatalá, Nanã.

### Persa e zoroastriana
Ahura Mazda, Angra Mainyu, Mithra, Anahita, Rostam, Simurgh.

### Polinésia e Māori
Māui, Tāne, Tangaroa, Rangi, Papa, Pele, Hina.

### Inuíte
Sedna, Nanook, Qalupalik, Ijiraq.

### Folclore brasileiro
Saci-Pererê, Curupira, Boitatá, Iara, Cuca, Boto-cor-de-rosa, Mula sem Cabeça, Corpo-Seco, Mapinguari, Caipora, Negrinho do Pastoreio, Vitória-Régia, Lobisomem.

### Judaica e bíblica
Abraão, Sara, Moisés, Davi, Salomão, Ester, Elias, Gabriel, Miguel, Leviatã, golem.

### Cristã
Jesus Cristo, Maria, José, Pedro, Paulo, João, Gabriel, Miguel, Rafael.

### Africana ocidental
Anansi, Nyame, Mawu, Lisa.

### Filipina
Bakunawa, Bathala, Aswang.

### Coreana
Gumiho, Haemosu, Dangun.

### Sudeste Asiático
Garuda, Naga, Barong.

### Fino-úgrica
Väinämöinen, Ukko, Louhi.

### Báltica
Perkūnas, Laima, Saule.

### Aborígene australiana
A definir com representantes de cada povo.

### Indígenas norte-americanas
Thunderbird, Coyote (identificar tradição específica).

### Arturiana
Rei Arthur, Merlin, Morgana, Lancelot, Galahad, Percival, Guinevere, Mordred, Gawain, Dama do Lago.

### Bestiário medieval
Grifo, fênix, basilisco, mantícora, unicórnio, quimera, dragão, gárgula.

### Criptídeos e lendas urbanas
Pé-Grande, Mothman, Chupa-cabra, Yeti, monstro do lago Ness, Homem do Saco, Mulher de Branco, La Llorona, El Silbón, Nahual.

### Literatura clássica
Drácula, criatura de Frankenstein, Alice, Sherlock Holmes, Dr. Jekyll, Mr. Hyde, Dorian Gray, Capitão Nemo, Homem Invisível, Coelho Branco.

## Roadmap e critérios de aceite
0. Repositório, README, ambiente local, API de saúde e página inicial; executar com instruções reproduzíveis.
1. Cadastro, catálogo e equipe; isolamento entre contas e validação de equipe.
2. Missões, evolução e recompensa offline; testes de limite, concorrência e reivindicação repetida; persistência após reinício.
3. Interface pixel art, tutorial, métricas e piloto; fluxo completo no navegador e celular.
4. Monetização opcional e expansão após validação; marketplace apenas após revisão jurídica e econômica.
## Instruções ao Codex
Leia este arquivo e inspecione o repositório. Crie README.md, AGENTS.md, CLAUDE.md e wiki/ com uma página por personagem, usando IDs estáveis. Não invente fontes: marque entradas não verificadas como rascunho. Implemente apenas a fase 0 inicialmente. Informe comandos, testes executados e pendências. Não habilite pagamentos ou saques. Solicite aprovação antes de mudanças destrutivas. Não inclua segredos.
