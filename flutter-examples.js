const studyTasks = [
  { id: "revisar", label: "Revisar para a prova", done: false },
  { id: "leitura", label: "Ler duas páginas", done: true },
  { id: "resumo", label: "Fazer um resumo", done: false },
  { id: "exercicios", label: "Resolver três exercícios", done: true }
];

const flutterEntry = `import 'package:flutter/material.dart';

void main() {
  runApp(const MeuPainelApp());
}`;

const flutterTheme = `      theme: ThemeData(
        colorSchemeSeed: const Color(0xFF6340D8),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF6340D8),
          foregroundColor: Colors.white,
        ),
      ),`;

const dartTasks = `const tarefas = <String>[
${studyTasks.map(function (task) { return "  '" + task.label + "',"; }).join("\n")}
];`;

const initiallyDone = studyTasks.flatMap(function (task, index) {
  return task.done ? [index] : [];
});

const flutterStages = [
  {
    id: "tela",
    label: "Monte a tela",
    missionIds: ["arvore", "scaffold", "layout"],
    action: "Testar a primeira tela",
    expected: "Veja a barra “Meu Painel” e o título “Minhas metas de estudo” logo abaixo. Troque o título no código e execute de novo para ver onde ele muda.",
    explanation: "Scaffold organiza a página. AppBar cria a barra de cima e Column empilha os textos na tela.",
    source: `${flutterEntry}

class MeuPainelApp extends StatelessWidget {
  const MeuPainelApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
${flutterTheme}
      home: Scaffold(
        appBar: AppBar(title: const Text('Meu Painel')),
        body: const Padding(
          padding: EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Minhas metas de estudo', style: TextStyle(fontSize: 24)),
              SizedBox(height: 8),
              Text('Suas missões vão aparecer aqui.'),
            ],
          ),
        ),
      ),
    );
  }
}`
  },
  {
    id: "tarefas",
    label: "Mostre as tarefas",
    missionIds: ["variavel", "tipos", "print", "funcao", "lista"],
    action: "Testar a lista de tarefas",
    expected: "Confira se as quatro tarefas aparecem sob “Minhas metas de estudo”. Mude uma frase da lista tarefas e execute de novo para ver o item correspondente na tela.",
    explanation: "A lista tarefas guarda os textos. Leia o trecho for como “para cada tarefa, mostre um item”. ListView mantém os itens empilhados e permite rolar se faltar espaço.",
    source: `${flutterEntry}

${dartTasks}

class MeuPainelApp extends StatelessWidget {
  const MeuPainelApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
${flutterTheme}
      home: Scaffold(
        appBar: AppBar(title: const Text('Meu Painel')),
        body: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            const Text('Minhas metas de estudo', style: TextStyle(fontSize: 24)),
            const SizedBox(height: 8),
            for (final tarefa in tarefas) ListTile(title: Text(tarefa)),
          ],
        ),
      ),
    );
  }
}`
  },
  {
    id: "painel",
    label: "Marque o progresso",
    missionIds: ["operadores", "condicao", "estado"],
    action: "Testar o painel completo",
    expected: "O painel começa com 2 de 4 missões feitas. Marque “Revisar para a prova” e confira 3 de 4 e a barra maior. Desmarque a tarefa para voltar a 2 de 4. Ao marcar todas, aparece “Meta alcançada!”.",
    explanation: "Cada tarefa tem uma caixa de seleção. setState guarda a mudança e o painel recalcula o total de tarefas feitas e a barra de progresso.",
    source: `${flutterEntry}

${dartTasks}

class MeuPainelApp extends StatelessWidget {
  const MeuPainelApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
${flutterTheme}
      home: const PainelDeMissoes(),
    );
  }
}

class PainelDeMissoes extends StatefulWidget {
  const PainelDeMissoes({super.key});

  @override
  State<PainelDeMissoes> createState() => _PainelDeMissoesState();
}

class _PainelDeMissoesState extends State<PainelDeMissoes> {
  // Cada posição corresponde a uma tarefa. Duas começam marcadas.
  final concluidas = List<bool>.generate(
    tarefas.length,
    (indice) => const <int>{${initiallyDone.join(", ")}}.contains(indice),
  );

  @override
  Widget build(BuildContext context) {
    final meta = tarefas.length;
    final feitas = concluidas.where((marcada) => marcada).length;
    final faltam = meta - feitas;

    return Scaffold(
      appBar: AppBar(title: const Text('Meu Painel')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          const Text('Minhas metas de estudo', style: TextStyle(fontSize: 24)),
          const SizedBox(height: 8),
          Text('$feitas de $meta missões feitas'),
          const SizedBox(height: 8),
          LinearProgressIndicator(
            value: meta == 0 ? 0 : feitas / meta,
            semanticsLabel: 'Progresso das missões',
            semanticsValue: '$feitas de $meta',
          ),
          const SizedBox(height: 8),
          if (feitas >= meta)
            const Text('Meta alcançada!')
          else
            Text('Missões restantes: $faltam'),
          for (int indice = 0; indice < meta; indice++)
            CheckboxListTile(
              title: Text(tarefas[indice]),
              contentPadding: EdgeInsets.zero,
              controlAffinity: ListTileControlAffinity.leading,
              value: concluidas[indice],
              onChanged: (marcada) {
                setState(() {
                  concluidas[indice] = marcada == true;
                });
              },
            ),
        ],
      ),
    );
  }
}`
  }
];
