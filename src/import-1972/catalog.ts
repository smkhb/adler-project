import type { CatalogEntry } from "./types.ts";

// Source order from docs/fontes/fonte.md. Author markers follow the printed appendix, pp. 352–364.
export const catalog: CatalogEntry[] = [
  {
    number: 1,
    authors: [{name: "Homero"}],
    recommendations: [
      {work: "Ilíada", marked: true},
      {work: "Odisseia", marked: true},
    ],
  },
  {
    number: 2,
    authors: [],
    recommendations: [
      {work: "Velho Testamento"},
    ],
  },
  {
    number: 3,
    authors: [{name: "Ésquilo", birth: [-525, "approximate"], death: [-456, "exact"]}],
    recommendations: [
      {group: "Tragédias", marked: true},
    ],
  },
  {
    number: 4,
    authors: [{name: "Sófocles", birth: [-495, "approximate"], death: [-406, "exact"]}],
    recommendations: [
      {group: "Tragédias", marked: true},
    ],
  },
  {
    number: 5,
    authors: [{name: "Heródoto", birth: [-484, "approximate"], death: [-425, "exact"]}],
    recommendations: [
      {work: "História (das Guerras Persas)", marked: true},
    ],
  },
  {
    number: 6,
    authors: [{name: "Eurípides", birth: [-485, "approximate"], death: [-406, "exact"]}],
    recommendations: [
      {group: "Tragédias", marked: true},
      {work: "Medeia", qualifier: "especialmente", memberOf: "Tragédias"},
      {work: "Hipólito", qualifier: "especialmente", memberOf: "Tragédias"},
      {work: "Bacantes", qualifier: "especialmente", memberOf: "Tragédias"},
    ],
  },
  {
    number: 7,
    authors: [{name: "Tucídides", birth: [-460, "approximate"], death: [-400, "exact"]}],
    recommendations: [
      {work: "História da Guerra do Peloponeso", marked: true},
    ],
  },
  {
    number: 8,
    authors: [{name: "Hipócrates", birth: [-460, "approximate"]}],
    recommendations: [
      {group: "Textos médicos", marked: true},
    ],
  },
  {
    number: 9,
    authors: [{name: "Aristófanes", birth: [-448, "approximate"], death: [-380, "exact"]}],
    recommendations: [
      {group: "Comédias", marked: true},
      {work: "As Nuvens", qualifier: "especialmente", memberOf: "Comédias"},
      {work: "Os Pássaros", qualifier: "especialmente", memberOf: "Comédias"},
      {work: "As Rãs", qualifier: "especialmente", memberOf: "Comédias"},
    ],
  },
  {
    number: 10,
    authors: [{name: "Platão", birth: [-427, "approximate"], death: [-347, "exact"]}],
    recommendations: [
      {group: "Diálogos", marked: true},
      {work: "República", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Banquete", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Fédon", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Mênon", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Apologia de Sócrates", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Fedro", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Protágoras", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Górgias", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Sofista", qualifier: "especialmente", memberOf: "Diálogos"},
      {work: "Teeteto", qualifier: "especialmente", memberOf: "Diálogos"},
    ],
  },
  {
    number: 11,
    authors: [{name: "Aristóteles", birth: [-384, "approximate"], death: [-322, "exact"]}],
    recommendations: [
      {group: "Obras", marked: true},
      {work: "Organon", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Física", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Metafísica", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Da Alma", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Ética a Nicômaco", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Política", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Retórica", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Poética", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 12,
    authors: [{name: "Epicuro", marked: true, birth: [-341, "approximate"], death: [-270, "exact"]}],
    recommendations: [
      {work: "Carta a Heródoto"},
      {work: "Carta a Meneceu"},
    ],
  },
  {
    number: 13,
    authors: [{name: "Euclides"}],
    recommendations: [
      {work: "Elementos (de Geometria)", marked: true},
    ],
  },
  {
    number: 14,
    authors: [{name: "Arquimedes", birth: [-287, "approximate"], death: [-212, "exact"]}],
    recommendations: [
      {group: "Obras", marked: true},
      {work: "Do Equilíbrio dos Planos", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Dos Flutuantes", qualifier: "especialmente", memberOf: "Obras"},
      {work: "O Arenário", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 15,
    authors: [{name: "Apolônio de Perga"}],
    recommendations: [
      {work: "Sobre as Seções Cônicas", marked: true},
    ],
  },
  {
    number: 16,
    authors: [{name: "Cícero", marked: true, birth: [-106, "exact"], death: [-43, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {group: "Orações", qualifier: "especialmente"},
      {work: "Da Amizade", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Sobre a Velhice", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 17,
    authors: [{name: "Lucrécio", birth: [-95, "approximate"], death: [-55, "exact"]}],
    recommendations: [
      {work: "Sobre a Natureza das Coisas", marked: true},
    ],
  },
  {
    number: 18,
    authors: [{name: "Virgílio", birth: [-70, "exact"], death: [-19, "exact"]}],
    recommendations: [
      {group: "Obras", marked: true},
    ],
  },
  {
    number: 19,
    authors: [{name: "Horácio", birth: [-65, "exact"], death: [-8, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {group: "Odes", qualifier: "especialmente"},
      {group: "Epodos", qualifier: "especialmente"},
      {work: "A Arte da Poesia", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 20,
    authors: [{name: "Lívio", birth: [-58, "exact"], death: [17, "exact"]}],
    recommendations: [
      {work: "História de Roma"},
    ],
  },
  {
    number: 21,
    authors: [{name: "Ovídio", birth: [-43, "exact"], death: [17, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {work: "Metamorfoses", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 22,
    authors: [{name: "Plutarco", marked: true, birth: [45, "approximate"], death: [120, "exact"]}],
    recommendations: [
      {work: "Vidas dos Nobres Gregos e Romanos", marked: true},
      {work: "Moralia"},
    ],
  },
  {
    number: 23,
    authors: [{name: "Tácito", marked: true, birth: [55, "approximate"], death: [117, "exact"]}],
    recommendations: [
      {work: "Histórias", marked: true},
      {work: "Anais", marked: true},
      {work: "Agrícola"},
      {work: "Germânia"},
    ],
  },
  {
    number: 24,
    authors: [{name: "Nicômaco de Gerasa"}],
    recommendations: [
      {work: "Introdução à Aritmética", marked: true},
    ],
  },
  {
    number: 25,
    authors: [{name: "Epicteto", marked: true, birth: [60, "approximate"], death: [120, "exact"]}],
    recommendations: [
      {work: "Discursos", marked: true},
      {work: "Enchyridion (Manual)"},
    ],
  },
  {
    number: 26,
    authors: [{name: "Ptolomeu", birth: [100, "approximate"], death: [178, "exact"]}],
    recommendations: [
      {work: "Almagesto", marked: true},
    ],
  },
  {
    number: 27,
    authors: [{name: "Luciano", marked: true, birth: [120, "approximate"], death: [190, "approximate"]}],
    recommendations: [
      {group: "Obras"},
      {work: "Sobre o Modo de Escrever História", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Uma História Verídica", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Leilão de Vidas", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 28,
    authors: [{name: "Marco Aurélio", birth: [121, "exact"], death: [180, "exact"]}],
    recommendations: [
      {work: "Meditações", marked: true},
    ],
  },
  {
    number: 29,
    authors: [{name: "Galeno", birth: [130, "approximate"], death: [200, "exact"]}],
    recommendations: [
      {work: "Sobre as Faculdades Naturais", marked: true},
    ],
  },
  {
    number: 30,
    authors: [],
    recommendations: [
      {work: "Novo Testamento"},
    ],
  },
  {
    number: 31,
    authors: [{name: "Plotino", birth: [205, "exact"], death: [270, "exact"]}],
    recommendations: [
      {work: "Enéadas", marked: true},
    ],
  },
  {
    number: 32,
    authors: [{name: "Santo Agostinho", birth: [354, "exact"], death: [430, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {work: "Sobre o Ensino", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Confissões", marked: true, qualifier: "especialmente", memberOf: "Obras"},
      {work: "A Cidade de Deus", marked: true, qualifier: "especialmente", memberOf: "Obras"},
      {work: "A Doutrina Cristã", marked: true, qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 33,
    authors: [],
    recommendations: [
      {work: "A Canção de Rolando"},
    ],
  },
  {
    number: 34,
    authors: [],
    recommendations: [
      {work: "A Canção do Nibelungo"},
    ],
  },
  {
    number: 35,
    authors: [],
    recommendations: [
      {work: "A Saga de Njal"},
    ],
  },
  {
    number: 36,
    authors: [{name: "Santo Tomás de Aquino", birth: [1225, "approximate"], death: [1274, "exact"]}],
    recommendations: [
      {work: "Suma Teológica", marked: true},
    ],
  },
  {
    number: 37,
    authors: [{name: "Dante Alighieri", marked: true, birth: [1265, "exact"], death: [1321, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {work: "Vida Nova", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Sobre a Monarquia", qualifier: "especialmente", memberOf: "Obras"},
      {work: "A Divina Comédia", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 38,
    authors: [{name: "Geoffrey Chaucer", birth: [1340, "approximate"], death: [1400, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {work: "Troilo e Créssida", marked: true, qualifier: "especialmente", memberOf: "Obras"},
      {work: "Os Contos de Canterbury", marked: true, qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 39,
    authors: [{name: "Leonardo da Vinci", birth: [1452, "exact"], death: [1519, "exact"]}],
    recommendations: [
      {work: "Cadernos"},
    ],
  },
  {
    number: 40,
    authors: [{name: "Nicolau Maquiavel", birth: [1469, "exact"], death: [1527, "exact"]}],
    recommendations: [
      {work: "O Príncipe", marked: true},
      {work: "Discursos sobre a Primeira Década de Tito Lívio"},
    ],
  },
  {
    number: 41,
    authors: [{name: "Erasmo de Rotterdam", birth: [1469, "approximate"], death: [1536, "exact"]}],
    recommendations: [
      {work: "O Elogio da Loucura"},
    ],
  },
  {
    number: 42,
    authors: [{name: "Nicolau Copérnico", birth: [1473, "exact"], death: [1543, "exact"]}],
    recommendations: [
      {work: "Sobre as Revoluções das Esferas Celestiais", marked: true},
    ],
  },
  {
    number: 43,
    authors: [{name: "Thomas More", birth: [1478, "approximate"], death: [1535, "exact"]}],
    recommendations: [
      {work: "Utopia"},
    ],
  },
  {
    number: 44,
    authors: [{name: "Martinho Lutero", birth: [1483, "exact"], death: [1546, "exact"]}],
    recommendations: [
      {work: "Três Tratados"},
      {work: "Conversas à Mesa"},
    ],
  },
  {
    number: 45,
    authors: [{name: "François Rabelais", birth: [1495, "approximate"], death: [1553, "exact"]}],
    recommendations: [
      {work: "Gargantua e Pantagruel", marked: true},
    ],
  },
  {
    number: 46,
    authors: [{name: "João Calvino", birth: [1509, "exact"], death: [1564, "exact"]}],
    recommendations: [
      {work: "Institutos da Religião Cristã"},
    ],
  },
  {
    number: 47,
    authors: [{name: "Michel de Montaigne", birth: [1533, "exact"], death: [1592, "exact"]}],
    recommendations: [
      {work: "Ensaios", marked: true},
    ],
  },
  {
    number: 48,
    authors: [{name: "William Gilbert", birth: [1540, "exact"], death: [1603, "exact"]}],
    recommendations: [
      {work: "Sobre o Imã e os Corpos Magnéticos", marked: true},
    ],
  },
  {
    number: 49,
    authors: [{name: "Miguel de Cervantes", birth: [1547, "exact"], death: [1616, "exact"]}],
    recommendations: [
      {work: "Dom Quixote", marked: true},
    ],
  },
  {
    number: 50,
    authors: [{name: "Edmund Spenser", birth: [1552, "approximate"], death: [1599, "exact"]}],
    recommendations: [
      {work: "Protalâmio"},
      {work: "A Rainha das Fadas"},
    ],
  },
  {
    number: 51,
    authors: [{name: "Francis Bacon", marked: true, birth: [1561, "exact"], death: [1626, "exact"]}],
    recommendations: [
      {work: "Ensaios"},
      {work: "A Evolução do Aprendizado", marked: true},
      {work: "Novo Organum", marked: true},
      {work: "Nova Atlântida", marked: true},
    ],
  },
  {
    number: 52,
    authors: [{name: "William Shakespeare", birth: [1564, "exact"], death: [1616, "exact"]}],
    recommendations: [
      {group: "Obras", marked: true},
    ],
  },
  {
    number: 53,
    authors: [{name: "Galileu Galilei", marked: true, birth: [1564, "exact"], death: [1642, "exact"]}],
    recommendations: [
      {work: "O Mensageiro das Estrelas"},
      {work: "Duas Ciências Novas", marked: true},
    ],
  },
  {
    number: 54,
    authors: [{name: "Johannes Kepler", birth: [1571, "exact"], death: [1630, "exact"]}],
    recommendations: [
      {work: "Epitome da Astronomia de Copérnico", marked: true},
      {work: "Sobre a Harmonia do Mundo", marked: true},
    ],
  },
  {
    number: 55,
    authors: [{name: "William Harvey", birth: [1578, "exact"], death: [1657, "exact"]}],
    recommendations: [
      {work: "Sobre o Movimento do Coração e do Sangue nos Animais", marked: true},
      {work: "Sobre a Circulação do Sangue", marked: true},
      {work: "Sobre a Geração dos Animais", marked: true},
    ],
  },
  {
    number: 56,
    authors: [{name: "Thomas Hobbes", birth: [1588, "exact"], death: [1679, "exact"]}],
    recommendations: [
      {work: "Leviatã", marked: true},
    ],
  },
  {
    number: 57,
    authors: [{name: "René Descartes", birth: [1596, "exact"], death: [1650, "exact"]}],
    recommendations: [
      {work: "Regras para a Direção da Mente", marked: true},
      {work: "Discurso sobre o Método", marked: true},
      {work: "Geometria", marked: true},
      {work: "Meditações sobre a Primeira Filosofia", marked: true},
    ],
  },
  {
    number: 58,
    authors: [{name: "John Milton", birth: [1608, "exact"], death: [1674, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {group: "Poemas Curtos", marked: true, qualifier: "especialmente"},
      {work: "Areopagitica", marked: true, qualifier: "especialmente", memberOf: "Obras"},
      {work: "Paraíso Perdido", marked: true, qualifier: "especialmente", memberOf: "Obras"},
      {work: "Samson Agonistes [Sansão Guerreiro]", marked: true, qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 59,
    authors: [{name: "Molière", marked: true, birth: [1622, "exact"], death: [1673, "exact"]}],
    recommendations: [
      {group: "Comédias"},
      {work: "O Misantropo", qualifier: "especialmente", memberOf: "Comédias"},
      {work: "Escola de Mulheres", qualifier: "especialmente", memberOf: "Comédias"},
      {work: "O Doente Imaginário", qualifier: "especialmente", memberOf: "Comédias"},
      {work: "Tartufo", qualifier: "especialmente", memberOf: "Comédias"},
    ],
  },
  {
    number: 60,
    authors: [{name: "Blaise Pascal", birth: [1623, "exact"], death: [1662, "exact"]}],
    recommendations: [
      {work: "As Cartas da Província", marked: true},
      {work: "Pensamentos", marked: true},
      {group: "Tratados científicos", marked: true},
    ],
  },
  {
    number: 61,
    authors: [{name: "Christiaan Huygens", birth: [1629, "exact"], death: [1695, "exact"]}],
    recommendations: [
      {work: "Tratado sobre a Luz", marked: true},
    ],
  },
  {
    number: 62,
    authors: [{name: "Espinosa", birth: [1632, "exact"], death: [1677, "exact"]}],
    recommendations: [
      {work: "Ética", marked: true},
    ],
  },
  {
    number: 63,
    authors: [{name: "John Locke", birth: [1632, "exact"], death: [1704, "exact"]}],
    recommendations: [
      {work: "Carta sobre a Tolerância", marked: true},
      {work: "Sobre o Governo Civil", marked: true, qualifier: "o segundo dos Dois Tratados sobre o Governo"},
      {work: "Ensaio sobre o Entendimento Humano", marked: true},
      {work: "Alguns Pensamentos sobre a Educação"},
    ],
  },
  {
    number: 64,
    authors: [{name: "Jean Baptiste Racine", birth: [1639, "exact"], death: [1699, "exact"]}],
    recommendations: [
      {group: "Tragédias"},
      {work: "Andrômaca", qualifier: "especialmente", memberOf: "Tragédias"},
      {work: "Fedra", qualifier: "especialmente", memberOf: "Tragédias"},
    ],
  },
  {
    number: 65,
    authors: [{name: "Isaac Newton", birth: [1642, "exact"], death: [1727, "exact"]}],
    recommendations: [
      {work: "Philosophiæ Naturalis Principia Mathematica", marked: true},
      {work: "Óptica", marked: true},
    ],
  },
  {
    number: 66,
    authors: [{name: "Gottfried Wilhelm von Leibniz", birth: [1646, "exact"], death: [1716, "exact"]}],
    recommendations: [
      {work: "Discurso de Metafísica"},
      {work: "Novos Ensaios sobre o Entendimento Humano"},
      {work: "A Monadologia"},
    ],
  },
  {
    number: 67,
    authors: [{name: "Daniel Defoe", marked: true, birth: [1660, "exact"], death: [1731, "exact"]}],
    recommendations: [
      {work: "Robinson Crusoé"},
    ],
  },
  {
    number: 68,
    authors: [{name: "Jonathan Swift", marked: true, birth: [1667, "exact"], death: [1745, "exact"]}],
    recommendations: [
      {work: "História de um Tonel"},
      {work: "Diário para Stella"},
      {work: "As Viagens de Gulliver", marked: true},
      {work: "Modesta Proposição"},
    ],
  },
  {
    number: 69,
    authors: [{name: "William Congreve", birth: [1670, "exact"], death: [1729, "exact"]}],
    recommendations: [
      {work: "Assim Vai o Mundo"},
    ],
  },
  {
    number: 70,
    authors: [{name: "George Berkeley", birth: [1685, "exact"], death: [1753, "exact"]}],
    recommendations: [
      {work: "Tratado sobre os Princípios do Conhecimento Humano", marked: true},
    ],
  },
  {
    number: 71,
    authors: [{name: "Alexander Pope", birth: [1688, "exact"], death: [1744, "exact"]}],
    recommendations: [
      {work: "Ensaio sobre a Crítica"},
      {work: "O Rapto da Madeixa"},
      {work: "Ensaio sobre o Homem"},
    ],
  },
  {
    number: 72,
    authors: [{name: "Charles de Secondat, barão de Montesquieu", birth: [1689, "exact"], death: [1755, "exact"]}],
    recommendations: [
      {work: "Cartas Persas"},
      {work: "O Espírito das Leis", marked: true},
    ],
  },
  {
    number: 73,
    authors: [{name: "Voltaire", marked: true, birth: [1694, "exact"], death: [1778, "exact"]}],
    recommendations: [
      {work: "Cartas Filosóficas"},
      {work: "Cândido"},
      {work: "Dicionário Filosófico"},
    ],
  },
  {
    number: 74,
    authors: [{name: "Henry Fielding", birth: [1707, "exact"], death: [1754, "exact"]}],
    recommendations: [
      {work: "Joseph Andrews"},
      {work: "Tom Jones", marked: true},
    ],
  },
  {
    number: 75,
    authors: [{name: "Samuel Johnson", marked: true, birth: [1709, "exact"], death: [1784, "exact"]}],
    recommendations: [
      {work: "A Vaidade dos Desejos Humanos"},
      {work: "Dicionário"},
      {work: "A História de Rasselas, Príncipe da Abissínia"},
      {work: "Vidas dos Poetas Ingleses", qualifier: "especialmente os ensaios sobre Milton e Pope"},
    ],
  },
  {
    number: 76,
    authors: [{name: "David Hume", marked: true, birth: [1711, "exact"], death: [1776, "exact"]}],
    recommendations: [
      {work: "Tratado sobre a Natureza Humana"},
      {work: "Ensaios Morais e Políticos"},
      {work: "Uma Investigação sobre o Entendimento Humano"},
    ],
  },
  {
    number: 77,
    authors: [{name: "Jean Jacques Rousseau", marked: true, birth: [1712, "exact"], death: [1778, "exact"]}],
    recommendations: [
      {work: "Discurso sobre a Origem da Desigualdade", marked: true},
      {work: "Discurso sobre a Economia Política", marked: true},
      {work: "Emílio"},
      {work: "O Contrato Social", marked: true},
    ],
  },
  {
    number: 78,
    authors: [{name: "Laurence Sterne", birth: [1713, "exact"], death: [1768, "exact"]}],
    recommendations: [
      {work: "Tristram Shandy", marked: true},
      {work: "Viagem Sentimental através da França e da Itália"},
    ],
  },
  {
    number: 79,
    authors: [{name: "Adam Smith", birth: [1723, "exact"], death: [1790, "exact"]}],
    recommendations: [
      {work: "Teoria dos Sentimentos Morais"},
      {work: "Riqueza das Nações", marked: true},
    ],
  },
  {
    number: 80,
    authors: [{name: "Immanuel Kant", marked: true, birth: [1724, "exact"], death: [1804, "exact"]}],
    recommendations: [
      {work: "Crítica da Razão Pura", marked: true},
      {work: "Princípios Fundamentais da Metafísica da Moral", marked: true},
      {work: "Crítica da Razão Prática", marked: true},
      {work: "Doutrina do Direito", marked: true},
      {work: "Crítica da Faculdade do Juízo", marked: true},
      {work: "A Paz Perpétua"},
    ],
  },
  {
    number: 81,
    authors: [{name: "Edward Gibbon", birth: [1737, "exact"], death: [1794, "exact"]}],
    recommendations: [
      {work: "Declínio e Queda do Império Romano", marked: true},
      {work: "Autobiografia"},
    ],
  },
  {
    number: 82,
    authors: [{name: "James Boswell", birth: [1740, "exact"], death: [1795, "exact"]}],
    recommendations: [
      {work: "Journal [Diário]", qualifier: "especialmente o London Journal [Diário de Londres]"},
      {work: "Vida de Samuel Johnson", marked: true},
    ],
  },
  {
    number: 83,
    authors: [{name: "Antoine Laurent Lavoisier", birth: [1743, "exact"], death: [1794, "exact"]}],
    recommendations: [
      {work: "Elementos de Química", marked: true},
    ],
  },
  {
    number: 84,
    authors: [{name: "John Jay", birth: [1745, "exact"], death: [1829, "exact"]}, {name: "James Madison", birth: [1751, "exact"], death: [1836, "exact"]}, {name: "Alexander Hamilton", birth: [1757, "exact"], death: [1804, "exact"]}],
    recommendations: [
      {work: "O Federalista"},
      {work: "Artigos da Confederação", marked: true, qualifier: "também", authors: []},
      {work: "Constituição dos Estados Unidos", marked: true, qualifier: "também", authors: []},
      {work: "Declaração de Independência", marked: true, qualifier: "também", authors: []},
    ],
  },
  {
    number: 85,
    authors: [{name: "Jeremy Bentham", birth: [1748, "exact"], death: [1832, "exact"]}],
    recommendations: [
      {work: "Uma Introdução aos Princípios da Moral e da Legislação"},
      {work: "Teoria das Ficções"},
    ],
  },
  {
    number: 86,
    authors: [{name: "Johann Wolfgang von Goethe", birth: [1749, "exact"], death: [1832, "exact"]}],
    recommendations: [
      {work: "Fausto", marked: true},
      {work: "Poesia e Verdade"},
    ],
  },
  {
    number: 87,
    authors: [{name: "Jean-Baptiste Joseph Fourier", birth: [1768, "exact"], death: [1830, "exact"]}],
    recommendations: [
      {work: "Teoria Analítica do Calor", marked: true},
    ],
  },
  {
    number: 88,
    authors: [{name: "Georg Wilhelm Friedrich Hegel", birth: [1770, "exact"], death: [1831, "exact"]}],
    recommendations: [
      {work: "Fenomenologia do Espírito"},
      {work: "Princípios da Filosofia do Direito", marked: true},
      {work: "Filosofia da História", marked: true},
    ],
  },
  {
    number: 89,
    authors: [{name: "William Wordsworth", birth: [1770, "exact"], death: [1850, "exact"]}],
    recommendations: [
      {group: "Poemas"},
      {work: "Lyrical Ballads [Baladas Líricas]", qualifier: "especialmente", memberOf: "Poemas"},
      {work: "Lucy Poems [Poemas de Lucy]", qualifier: "especialmente", memberOf: "Poemas"},
      {group: "sonetos", qualifier: "especialmente"},
      {work: "The Prelude [O Prelúdio]", qualifier: "especialmente", memberOf: "Poemas"},
    ],
  },
  {
    number: 90,
    authors: [{name: "Samuel Taylor Coleridge", birth: [1772, "exact"], death: [1834, "exact"]}],
    recommendations: [
      {group: "Poemas"},
      {work: "\"Kubla Khan\"", qualifier: "especialmente", memberOf: "Poemas"},
      {work: "\"A Balada do Velho Marinheiro\"", qualifier: "especialmente", memberOf: "Poemas"},
      {work: "Biografia Literária"},
    ],
  },
  {
    number: 91,
    authors: [{name: "Jane Austen", birth: [1775, "exact"], death: [1817, "exact"]}],
    recommendations: [
      {work: "Orgulho e Preconceito"},
      {work: "Emma"},
    ],
  },
  {
    number: 92,
    authors: [{name: "Karl von Clausewitz", marked: true, birth: [1780, "exact"], death: [1831, "exact"]}],
    recommendations: [
      {work: "Sobre a Guerra"},
    ],
  },
  {
    number: 93,
    authors: [{name: "Stendhal", birth: [1783, "exact"], death: [1842, "exact"]}],
    recommendations: [
      {work: "O Vermelho e o Negro"},
      {work: "A Cartuxa de Parma"},
      {work: "Sobre o Amor"},
    ],
  },
  {
    number: 94,
    authors: [{name: "George Gordon, Lord Byron", birth: [1788, "exact"], death: [1824, "exact"]}],
    recommendations: [
      {work: "Don Juan"},
    ],
  },
  {
    number: 95,
    authors: [{name: "Arthur Schopenhauer", marked: true, birth: [1788, "exact"], death: [1860, "exact"]}],
    recommendations: [
      {work: "Estudos sobre o Pessimismo"},
    ],
  },
  {
    number: 96,
    authors: [{name: "Michael Faraday", marked: true, birth: [1791, "exact"], death: [1867, "exact"]}],
    recommendations: [
      {work: "A História Química de uma Vela"},
      {work: "Pesquisas Experimentais em Eletricidade", marked: true},
    ],
  },
  {
    number: 97,
    authors: [{name: "Charles Lyell", marked: true, birth: [1797, "exact"], death: [1867, "exact"]}],
    recommendations: [
      {work: "Princípios de Geologia"},
    ],
  },
  {
    number: 98,
    authors: [{name: "Auguste Comte", birth: [1798, "exact"], death: [1857, "exact"]}],
    recommendations: [
      {work: "Curso de Filosofia Positiva"},
    ],
  },
  {
    number: 99,
    authors: [{name: "Honoré de Balzac", marked: true, birth: [1799, "exact"], death: [1850, "exact"]}],
    recommendations: [
      {work: "O Pai Goriot"},
      {work: "Eugénie Grandet"},
    ],
  },
  {
    number: 100,
    authors: [{name: "Ralph Waldo Emerson", marked: true, birth: [1803, "exact"], death: [1882, "exact"]}],
    recommendations: [
      {work: "Homens Representativos"},
      {work: "Ensaios"},
      {work: "Diário"},
    ],
  },
  {
    number: 101,
    authors: [{name: "Nathaniel Hawthorne", marked: true, birth: [1804, "exact"], death: [1864, "exact"]}],
    recommendations: [
      {work: "A Letra Escarlate"},
    ],
  },
  {
    number: 102,
    authors: [{name: "Alexis de Tocqueville", marked: true, birth: [1805, "exact"], death: [1859, "exact"]}],
    recommendations: [
      {work: "A Democracia na América"},
    ],
  },
  {
    number: 103,
    authors: [{name: "John Stuart Mill", marked: true, birth: [1806, "exact"], death: [1873, "exact"]}],
    recommendations: [
      {work: "Sistema de Lógica Dedutiva e Indutiva"},
      {work: "Sobre a Liberdade", marked: true},
      {work: "Considerações sobre o Governo Representativo", marked: true},
      {work: "Utilitarismo", marked: true},
      {work: "A Sujeição das Mulheres"},
      {work: "Autobiografia"},
    ],
  },
  {
    number: 104,
    authors: [{name: "Charles Darwin", marked: true, birth: [1809, "exact"], death: [1882, "exact"]}],
    recommendations: [
      {work: "A Origem das Espécies", marked: true},
      {work: "A Descendência do Homem", marked: true},
      {work: "Autobiografia"},
    ],
  },
  {
    number: 105,
    authors: [{name: "Charles Dickens", marked: true, birth: [1812, "exact"], death: [1870, "exact"]}],
    recommendations: [
      {group: "Obras"},
      {work: "As Aventuras do Sr. Pickwick", qualifier: "especialmente", memberOf: "Obras"},
      {work: "David Copperfield", qualifier: "especialmente", memberOf: "Obras"},
      {work: "Tempos Difíceis", qualifier: "especialmente", memberOf: "Obras"},
    ],
  },
  {
    number: 106,
    authors: [{name: "Claude Bernard", marked: true, birth: [1813, "exact"], death: [1878, "exact"]}],
    recommendations: [
      {work: "Uma Introdução ao Estudo da Medicina Experimental"},
    ],
  },
  {
    number: 107,
    authors: [{name: "Henry David Thoreau", marked: true, birth: [1817, "exact"], death: [1862, "exact"]}],
    recommendations: [
      {work: "Desobediência Civil"},
      {work: "Walden"},
    ],
  },
  {
    number: 108,
    authors: [{name: "Karl Marx", birth: [1818, "exact"], death: [1883, "exact"]}],
    recommendations: [
      {work: "O Capital", marked: true},
      {work: "O Manifesto Comunista", marked: true, qualifier: "também"},
    ],
  },
  {
    number: 109,
    authors: [{name: "George Eliot", birth: [1819, "exact"], death: [1880, "exact"]}],
    recommendations: [
      {work: "Adam Bede"},
      {work: "Middlemarch"},
    ],
  },
  {
    number: 110,
    authors: [{name: "Herman Melville", marked: true, birth: [1819, "exact"], death: [1891, "exact"]}],
    recommendations: [
      {work: "Moby Dick"},
      {work: "Billy Budd"},
    ],
  },
  {
    number: 111,
    authors: [{name: "Fiódor Dostoievski", marked: true, birth: [1821, "exact"], death: [1881, "exact"]}],
    recommendations: [
      {work: "Crime e Castigo"},
      {work: "O Idiota"},
      {work: "Os Irmãos Karamázov", marked: true},
    ],
  },
  {
    number: 112,
    authors: [{name: "Gustave Flaubert", marked: true, birth: [1821, "exact"], death: [1880, "exact"]}],
    recommendations: [
      {work: "Madame Bovary"},
      {work: "Três Histórias"},
    ],
  },
  {
    number: 113,
    authors: [{name: "Henrik Ibsen", birth: [1828, "exact"], death: [1906, "exact"]}],
    recommendations: [
      {group: "Peças"},
      {work: "Hedda Gabler", qualifier: "especialmente", memberOf: "Peças"},
      {work: "Casa de Boneca", qualifier: "especialmente", memberOf: "Peças"},
      {work: "O Pato Selvagem", qualifier: "especialmente", memberOf: "Peças"},
    ],
  },
  {
    number: 114,
    authors: [{name: "Leon Tolstói", birth: [1828, "exact"], death: [1910, "exact"]}],
    recommendations: [
      {work: "Guerra e Paz", marked: true},
      {work: "Anna Karenina"},
      {work: "O Que é Arte?"},
      {group: "Contos"},
    ],
  },
  {
    number: 115,
    authors: [{name: "Mark Twain", marked: true, birth: [1835, "exact"], death: [1910, "exact"]}],
    recommendations: [
      {work: "As Aventuras de Huckleberry Finn"},
      {work: "The Mysterious Stranger [O Estrangeiro Misterioso]"},
    ],
  },
  {
    number: 116,
    authors: [{name: "William James", marked: true, birth: [1842, "exact"], death: [1910, "exact"]}],
    recommendations: [
      {work: "Princípios de Psicologia", marked: true},
      {work: "As Variedades da Experiência Religiosa"},
      {work: "Pragmatismo"},
      {work: "Ensaios de Empirismo Radical"},
    ],
  },
  {
    number: 117,
    authors: [{name: "Henry James", marked: true, birth: [1843, "exact"], death: [1916, "exact"]}],
    recommendations: [
      {work: "Os Americanos"},
      {work: "Os Embaixadores"},
    ],
  },
  {
    number: 118,
    authors: [{name: "Friedrich Wilhelm Nietzsche", birth: [1844, "exact"], death: [1900, "exact"]}],
    recommendations: [
      {work: "Assim Falou Zaratustra"},
      {work: "Além do Bem e do Mal"},
      {work: "Genealogia da Moral"},
      {work: "Vontade de Potência"},
    ],
  },
  {
    number: 119,
    authors: [{name: "Jules Henri Poincaré", birth: [1854, "exact"], death: [1912, "exact"]}],
    recommendations: [
      {work: "Ciência e Hipótese"},
      {work: "Ciência e Método"},
    ],
  },
  {
    number: 120,
    authors: [{name: "Sigmund Freud", birth: [1856, "exact"], death: [1939, "exact"]}],
    recommendations: [
      {work: "A Interpretação dos Sonhos", marked: true},
      {work: "Conferências Introdutórias à Psicanálise", marked: true},
      {work: "O Mal-Estar da Civilização", marked: true},
      {work: "Novas Conferências Introdutórias à Psicanálise", marked: true},
    ],
  },
  {
    number: 121,
    authors: [{name: "George Bernard Shaw", marked: true, birth: [1856, "exact"], death: [1950, "exact"]}],
    recommendations: [
      {group: "Peças", qualifier: "e seus prefácios"},
      {work: "Homem e Super-Homem", qualifier: "especialmente", memberOf: "Peças"},
      {work: "Major Barbara", qualifier: "especialmente", memberOf: "Peças"},
      {work: "César e Cleopatra", qualifier: "especialmente", memberOf: "Peças"},
      {work: "Pigmalião", qualifier: "especialmente", memberOf: "Peças"},
      {work: "Santa Joana", qualifier: "especialmente", memberOf: "Peças"},
    ],
  },
  {
    number: 122,
    authors: [{name: "Max Planck", marked: true, birth: [1858, "exact"], death: [1947, "exact"]}],
    recommendations: [
      {work: "Origin and Development of the Quantum Theory [Origem e Desenvolvimento da Teoria Quântica]"},
      {work: "Where is Science Going? [Para Onde vai a Ciência?]"},
      {work: "Scientific Autobiography [Autobiografia Científica]"},
    ],
  },
  {
    number: 123,
    authors: [{name: "Henri Bergson", birth: [1859, "exact"], death: [1941, "exact"]}],
    recommendations: [
      {work: "Time and Free Will [Tempo e Livre-Arbítrio]"},
      {work: "Matéria e Memória"},
      {work: "A Evolução Criadora"},
      {work: "As Duas Fontes da Moralidade e da Religião"},
    ],
  },
  {
    number: 124,
    authors: [{name: "John Dewey", marked: true, birth: [1859, "exact"], death: [1952, "exact"]}],
    recommendations: [
      {work: "Como Nós Pensamos"},
      {work: "Democracia e Educação"},
      {work: "Experiência e Natureza"},
      {work: "Lógica - a Teoria da Investigação"},
    ],
  },
  {
    number: 125,
    authors: [{name: "Alfred North Whitehead", marked: true, birth: [1861, "exact"], death: [1947, "exact"]}],
    recommendations: [
      {work: "Introdução à Matemática"},
      {work: "A Ciência e o Mundo Moderno"},
      {work: "Os Fins da Educação e Outros Ensaios"},
      {work: "Aventuras das Ideias"},
    ],
  },
  {
    number: 126,
    authors: [{name: "George Santayana", marked: true, birth: [1863, "exact"], death: [1952, "exact"]}],
    recommendations: [
      {work: "A Vida da Razão"},
      {work: "Skepticism and Animal Faith [Ceticismo e Fé Animal]"},
      {work: "Persons and Places [Pessoas e Lugares]"},
    ],
  },
  {
    number: 127,
    authors: [{name: "Lênin", birth: [1870, "exact"], death: [1924, "exact"]}],
    recommendations: [
      {work: "O Estado e a Revolução"},
    ],
  },
  {
    number: 128,
    authors: [{name: "Marcel Proust", birth: [1871, "exact"], death: [1922, "exact"]}],
    recommendations: [
      {work: "Em Busca do Tempo Perdido"},
    ],
  },
  {
    number: 129,
    authors: [{name: "Bertrand Russell", marked: true, birth: [1872, "exact"], death: [1970, "exact"]}],
    recommendations: [
      {work: "Os Problemas da Filosofia"},
      {work: "Análise da Mente"},
      {work: "An Inquiry into Meaning and Truth [Uma Investigação sobre o Sentido e a Verdade]"},
      {work: "Human Knowledge, Its Scope and Limits [O Conhecimento Humano; seu Alcance e seus Limites]"},
    ],
  },
  {
    number: 130,
    authors: [{name: "Thomas Mann", marked: true, birth: [1875, "exact"], death: [1955, "exact"]}],
    recommendations: [
      {work: "A Montanha Mágica"},
      {work: "José e seus Irmãos"},
    ],
  },
  {
    number: 131,
    authors: [{name: "Albert Einstein", marked: true, birth: [1879, "exact"], death: [1955, "exact"]}],
    recommendations: [
      {work: "O Significado da Relatividade"},
      {work: "Sobre o Método da Física Teórica"},
      {work: "A Evolução da Física", qualifier: "com Leopold Infeld", authors: ["Albert Einstein", "Leopold Infeld"]},
    ],
  },
  {
    number: 132,
    authors: [{name: "James Joyce", marked: true, birth: [1882, "exact"], death: [1941, "exact"]}],
    recommendations: [
      {work: "\"Os Mortos\"", qualifier: "de Dublinenses"},
      {work: "Retrato do Artista Quando Jovem"},
      {work: "Ulisses"},
    ],
  },
  {
    number: 133,
    authors: [{name: "Jacques Maritain", birth: [1882, "exact"], death: [1973, "exact"]}],
    recommendations: [
      {work: "Arte e Escolástica"},
      {work: "Os Graus do Conhecimento"},
      {work: "Os Direitos do Homem e a Lei Natural"},
      {work: "Humanismo Integral"},
    ],
  },
  {
    number: 134,
    authors: [{name: "Franz Kafka", birth: [1883, "exact"], death: [1924, "exact"]}],
    recommendations: [
      {work: "O Processo"},
      {work: "O Castelo"},
    ],
  },
  {
    number: 135,
    authors: [{name: "Arnold Toynbee", birth: [1889, "exact"], death: [1975, "exact"]}],
    recommendations: [
      {work: "Um Estudo da História"},
      {work: "A Civilização em Julgamento"},
    ],
  },
  {
    number: 136,
    authors: [{name: "Jean-Paul Sartre", birth: [1905, "exact"], death: [1980, "exact"]}],
    recommendations: [
      {work: "A Náusea"},
      {work: "Entre Quatro Paredes"},
      {work: "O Ser e o Nada"},
    ],
  },
  {
    number: 137,
    authors: [{name: "Alexander Soljenitsin", birth: [1918, "exact"], death: [2008, "exact"]}],
    recommendations: [
      {work: "O Primeiro Círculo"},
      {work: "Pavilhão dos Cancerosos"},
    ],
  },
];
