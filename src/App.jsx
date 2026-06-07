import React, { useState, useEffect } from "react";
import {
  Scale,
  FolderKanban,
  Calendar,
  Video,
  Plus,
  MapPin,
  Search,
  Trash2,
  ArrowLeft,
  Building2,
  Briefcase,
  Copy,
  Check,
} from "lucide-react";

const STATUS_OPTIONS = [
  "Inicial",
  "Audiência Agendada",
  "Prazo em Curso",
  "Em andamento",
  "Aguardando Documento",
  "Concluído",
  "Arquivado",
];

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState("processos");
  const [comarcas, setComarcas] = useState([]);
  const [processos, setProcessos] = useState([]);
  const [agenda, setAgenda] = useState([]);
  const [comarcaSelecionada, setComarcaSelecionada] = useState(null);
  const [filtroBusca, setFiltroBusca] = useState("");
  const [copiadoId, setCopiadoId] = useState(null);

  const [novoProcesso, setNovoProcesso] = useState({
    numero: "",
    cliente: "",
    status: "Inicial",
  });
  const [novaComarca, setNovaComarca] = useState("");

  const [novoCompromisso, setNovoCompromisso] = useState({
    titulo: "",
    cliente: "",
    dataHora: "",
    comarcaNome: "",
  });

  useEffect(() => {
    const comarcasSalvas = localStorage.getItem("comarcas");
    const processosSalvos = localStorage.getItem("processos");
    const agendaSalva = localStorage.getItem("agenda");

    if (comarcasSalvas && processosSalvos) {
      setComarcas(JSON.parse(comarcasSalvas));
      setProcessos(JSON.parse(processosSalvos));
    } else {
      const comarcasIniciais = [
        { id: 1, nome: "Três Corações" },
        { id: 2, nome: "Varginha" },
      ];

      const processosIniciais = [
        {
          id: 1,
          numero: "0012345-67.2026.8.13.0693",
          cliente: "João Silva",
          status: "Audiência Agendada",
          comarcaId: 1,
        },
        {
          id: 2,
          numero: "0098765-43.2026.8.13.0707",
          cliente: "Maria Oliveira",
          status: "Prazo em Curso",
          comarcaId: 2,
        },
      ];

      localStorage.setItem("comarcas", JSON.stringify(comarcasIniciais));
      localStorage.setItem("processos", JSON.stringify(processosIniciais));
      setComarcas(comarcasIniciais);
      setProcessos(processosIniciais);
    }

    if (agendaSalva) {
      setAgenda(JSON.parse(agendaSalva));
    } else {
      const agendaInicial = [
        {
          id: 1,
          titulo: "Audiência de Instrução e Julgamento",
          cliente: "João Silva vs. Confecções Sul-Minas",
          dataHora: "2026-06-06T14:30",
          comarcaNome: "Três Corações",
          linkTeams: "https://teams.live.com/meet/943152648",
        },
        {
          id: 2,
          titulo: "Reunião de Alinhamento de Provas",
          cliente: "Maria Oliveira",
          dataHora: "2026-06-07T10:00",
          comarcaNome: "Varginha",
          linkTeams: "https://teams.live.com/meet/551239841",
        },
      ];
      localStorage.setItem("agenda", JSON.stringify(agendaInicial));
      setAgenda(agendaInicial);
    }
  }, []);

  const salvarProcessos = (lista) => {
    setProcessos(lista);
    localStorage.setItem("processos", JSON.stringify(lista));
  };

  const salvarComarcas = (lista) => {
    setComarcas(lista);
    localStorage.setItem("comarcas", JSON.stringify(lista));
  };

  const salvarAgenda = (lista) => {
    setAgenda(lista);
    localStorage.setItem("agenda", JSON.stringify(lista));
  };

  const adicionarComarca = (e) => {
    e.preventDefault();
    if (!novaComarca.trim()) return;

    const atualizadas = [
      ...comarcas,
      { id: Date.now(), nome: novaComarca.trim() },
    ];
    salvarComarcas(atualizadas);
    setNovaComarca("");
  };

  const adicionarProcesso = (e) => {
    e.preventDefault();
    if (!novoProcesso.numero || !novoProcesso.cliente || !comarcaSelecionada)
      return;

    const atualizados = [
      ...processos,
      {
        ...novoProcesso,
        id: Date.now(),
        comarcaId: comarcaSelecionada.id,
      },
    ];

    salvarProcessos(atualizados);

    if (novoProcesso.status === "Audiência Agendada") {
      const salaId = Math.floor(Math.random() * 900000000) + 100000000;
      const novaAudiencia = {
        id: Date.now() + 1,
        titulo: "Audiência Inicial Conectada",
        cliente: `Caso: ${novoProcesso.cliente}`,
        dataHora: new Date().toISOString().slice(0, 16),
        comarcaNome: comarcaSelecionada.nome,
        linkTeams: `https://teams.live.com/meet/${salaId}`,
      };
      salvarAgenda([...agenda, novaAudiencia]);
    }

    setNovoProcesso({ numero: "", cliente: "", status: "Inicial" });
  };

  const adicionarCompromisso = (e) => {
    e.preventDefault();
    if (
      !novoCompromisso.titulo ||
      !novoCompromisso.cliente ||
      !novoCompromisso.dataHora
    )
      return;

    const salaId = Math.floor(Math.random() * 900000000) + 100000000;
    const novo = {
      ...novoCompromisso,
      id: Date.now(),
      linkTeams: `https://teams.live.com/meet/${salaId}`,
    };

    salvarAgenda([...agenda, novo]);
    setNovoCompromisso({
      titulo: "",
      cliente: "",
      dataHora: "",
      comarcaNome: "",
    });
  };

  const excluirProcesso = (id) => {
    const confirmar = window.confirm("Deseja realmente excluir este processo?");
    if (!confirmar) return;

    const atualizados = processos.filter((proc) => proc.id !== id);
    salvarProcessos(atualizados);
  };

  const excluirCompromisso = (id) => {
    if (!window.confirm("Remover este compromisso da agenda?")) return;
    const atualizados = agenda.filter((item) => item.id !== id);
    salvarAgenda(atualizados);
  };

  const atualizarStatusProcesso = (id, novoStatus) => {
    const atualizados = processos.map((proc) =>
      proc.id === id ? { ...proc, status: novoStatus } : proc,
    );
    salvarProcessos(atualizados);
  };

  const copiarConvite = (compromisso) => {
    const texto = `Prezado(a) cliente,\n\nConfirmamos a sua *${compromisso.titulo}*.\n🗓️ Data/Hora: ${new Date(compromisso.dataHora).toLocaleString("pt-BR")}\n🏛️ Comarca: ${compromisso.comarcaNome || "Geral"}\n\nEntre na reunião pelo Microsoft Teams clicando no link abaixo:\n🔗 ${compromisso.linkTeams}\n\nAtenciosamente,\nEscritório de Advocacia Pro-Gestão`;

    navigator.clipboard.writeText(texto);
    setCopiadoId(compromisso.id);
    setTimeout(() => setCopiadoId(null), 2500);
  };

  const processosFiltrados = processos.filter(
    (p) =>
      p.comarcaId === comarcaSelecionada?.id &&
      (p.cliente.toLowerCase().includes(filtroBusca.toLowerCase()) ||
        p.numero.includes(filtroBusca)),
  );

  const totalProcessos = processos.length;
  const totalComarcas = comarcas.length;
  const processosAudiencia = processos.filter(
    (p) => p.status === "Audiência Agendada",
  ).length;

  const getStatusClasses = (status) => {
    switch (status) {
      case "Audiência Agendada":
        return "bg-amber-100 text-amber-800 border border-amber-200";
      case "Prazo em Curso":
        return "bg-blue-100 text-blue-800 border border-blue-200";
      case "Concluído":
        return "bg-emerald-100 text-emerald-800 border border-emerald-200";
      case "Arquivado":
        return "bg-slate-200 text-slate-700 border border-slate-300";
      case "Em andamento":
        return "bg-violet-100 text-violet-800 border border-violet-200";
      case "Aguardando Documento":
        return "bg-rose-100 text-rose-800 border border-rose-200";
      default:
        return "bg-slate-100 text-slate-700 border border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-30 shrink-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 text-amber-700 p-2.5 rounded-xl">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Advocacia Pro-Gestão
              </h1>
              <p className="text-sm text-slate-500">
                Gestão de processos, comarcas e audiências
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="w-full max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row gap-6 flex-1 items-start">
        <aside className="w-full lg:w-72 shrink-0 sticky top-24">
          <div className="bg-slate-900 text-slate-200 rounded-2xl p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-4 px-2">
              Navegação
            </p>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setAbaAtiva("processos");
                  setComarcaSelecionada(null);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  abaAtiva === "processos"
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "hover:bg-slate-800"
                }`}
              >
                <FolderKanban size={18} />
                Processos por comarca
              </button>

              <button
                onClick={() => setAbaAtiva("agenda")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  abaAtiva === "agenda"
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "hover:bg-slate-800"
                }`}
              >
                <Calendar size={18} />
                Agenda & Teams
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 w-full space-y-6 min-w-0">
          <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total de processos</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    {totalProcessos}
                  </h3>
                </div>
                <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                  <Briefcase size={20} />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Comarcas cadastradas</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    {totalComarcas}
                  </h3>
                </div>
                <div className="bg-amber-100 text-amber-700 p-3 rounded-xl">
                  <Building2 size={20} />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Audiências na Agenda</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    {agenda.length}
                  </h3>
                </div>
                <div className="bg-emerald-100 text-emerald-700 p-3 rounded-xl">
                  <Calendar size={20} />
                </div>
              </div>
            </div>
          </section>

          {abaAtiva === "processos" && (
            <div className="w-full space-y-6">
              {!comarcaSelecionada ? (
                <div className="space-y-6 w-full">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <MapPin className="text-slate-500" /> Selecione a comarca
                      de atuação
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Acesse os processos por comarca e gerencie os registros.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
                    {comarcas.map((comarca) => {
                      const total = processos.filter(
                        (p) => p.comarcaId === comarca.id,
                      ).length;
                      return (
                        <button
                          key={comarca.id}
                          onClick={() => setComarcaSelecionada(comarca)}
                          className="text-left bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-amber-300 transition w-full"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-bold text-lg text-slate-900">
                                {comarca.nome}
                              </h3>
                              <p className="text-sm text-slate-500 mt-1">
                                {total} processo{total !== 1 ? "s" : ""}{" "}
                                cadastrado{total !== 1 ? "s" : ""}
                              </p>
                            </div>
                            <div className="bg-slate-100 text-slate-600 rounded-xl px-3 py-1 text-xs font-semibold shrink-0">
                              Comarca
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-xl w-full">
                    <h4 className="font-semibold text-slate-900 mb-4">
                      Cadastrar nova comarca
                    </h4>
                    <form onSubmit={adicionarComarca} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: Três Corações"
                        value={novaComarca}
                        onChange={(e) => setNovaComarca(e.target.value)}
                        className="flex-1 border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-500"
                      />
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 font-medium shrink-0"
                      >
                        <Plus size={16} /> Incluir
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 w-full">
                  <button
                    onClick={() => {
                      setComarcaSelecionada(null);
                      setFiltroBusca("");
                    }}
                    className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
                  >
                    <ArrowLeft size={16} /> Voltar para comarcas
                  </button>

                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm w-full">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                          Processos da comarca{" "}
                          <span className="text-amber-600">
                            {comarcaSelecionada.nome}
                          </span>
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                          Atualize status, pesquise registros e exclua
                          processos.
                        </p>
                      </div>
                      <div className="relative w-full lg:w-80 shrink-0">
                        <Search className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                        <input
                          type="text"
                          placeholder="Buscar por cliente ou nº"
                          value={filtroBusca}
                          onChange={(e) => setFiltroBusca(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden w-full">
                    <div className="overflow-x-auto w-full">
                      <table className="w-full text-left min-w-[600px]">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr className="text-xs uppercase tracking-wide text-slate-500">
                            <th className="px-4 py-4">Nº do processo</th>
                            <th className="px-4 py-4">Cliente</th>
                            <th className="px-4 py-4">Status</th>
                            <th className="px-4 py-4 text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {processosFiltrados.length === 0 ? (
                            <tr>
                              <td
                                colSpan="4"
                                className="px-4 py-10 text-center text-slate-400"
                              >
                                Nenhum processo localizado.
                              </td>
                            </tr>
                          ) : (
                            processosFiltrados.map((proc) => (
                              <tr
                                key={proc.id}
                                className="hover:bg-slate-50/80 transition"
                              >
                                <td className="px-4 py-4 font-mono font-semibold text-slate-900">
                                  {proc.numero}
                                </td>
                                <td className="px-4 py-4 font-medium text-slate-800">
                                  {proc.cliente}
                                </td>
                                <td className="px-4 py-4">
                                  <div className="flex flex-col gap-2 max-w-[180px]">
                                    <span
                                      className={`inline-flex w-fit px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusClasses(proc.status)}`}
                                    >
                                      {proc.status}
                                    </span>
                                    <select
                                      value={proc.status}
                                      onChange={(e) =>
                                        atualizarStatusProcesso(
                                          proc.id,
                                          e.target.value,
                                        )
                                      }
                                      className="border border-slate-300 rounded-lg px-2 py-1 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                                    >
                                      {STATUS_OPTIONS.map((st) => (
                                        <option key={st} value={st}>
                                          {st}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </td>
                                <td className="px-4 py-4 text-right">
                                  <button
                                    onClick={() => excluirProcesso(proc.id)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
                                  >
                                    <Trash2 size={14} /> Excluir
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm w-full">
                    <h3 className="font-bold text-slate-900 mb-4">
                      Adicionar novo processo
                    </h3>
                    <form
                      onSubmit={adicionarProcesso}
                      className="grid grid-cols-1 md:grid-cols-4 gap-4"
                    >
                      <input
                        type="text"
                        placeholder="Número do processo"
                        required
                        value={novoProcesso.numero}
                        onChange={(e) =>
                          setNovoProcesso({
                            ...novoProcesso,
                            numero: e.target.value,
                          })
                        }
                        className="border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="Nome do cliente"
                        required
                        value={novoProcesso.cliente}
                        onChange={(e) =>
                          setNovoProcesso({
                            ...novoProcesso,
                            cliente: e.target.value,
                          })
                        }
                        className="border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-500"
                      />
                      <select
                        value={novoProcesso.status}
                        onChange={(e) =>
                          setNovoProcesso({
                            ...novoProcesso,
                            status: e.target.value,
                          })
                        }
                        className="border border-slate-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-500"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium text-sm py-2.5 transition"
                      >
                        Salvar processo
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {abaAtiva === "agenda" && (
            <div className="w-full space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Painel de audiências virtuais
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  Gere links dinâmicos e envie convites integrados ao Microsoft
                  Teams.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm w-full">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Calendar size={18} className="text-amber-500" /> Agendar Nova
                  Audiência / Reunião
                </h3>
                <form
                  onSubmit={adicionarCompromisso}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">
                      Título / Tipo
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Conciliação"
                      required
                      value={novoCompromisso.titulo}
                      onChange={(e) =>
                        setNovoCompromisso({
                          ...novoCompromisso,
                          titulo: e.target.value,
                        })
                      }
                      className="border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">
                      Caso / Cliente
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Roberto vs INSS"
                      required
                      value={novoCompromisso.cliente}
                      onChange={(e) =>
                        setNovoCompromisso({
                          ...novoCompromisso,
                          cliente: e.target.value,
                        })
                      }
                      className="border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">
                      Data e Hora
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={novoCompromisso.dataHora}
                      onChange={(e) =>
                        setNovoCompromisso({
                          ...novoCompromisso,
                          dataHora: e.target.value,
                        })
                      }
                      className="border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">
                      Comarca (Opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Três Corações"
                      value={novoCompromisso.comarcaNome}
                      onChange={(e) =>
                        setNovoCompromisso({
                          ...novoCompromisso,
                          comarcaNome: e.target.value,
                        })
                      }
                      className="border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-bold text-sm py-2.5 transition w-full"
                  >
                    Agendar Reunião
                  </button>
                </form>
              </div>

              <div className="space-y-4 w-full">
                {agenda.length === 0 ? (
                  <div className="bg-white p-8 rounded-2xl text-center text-slate-400 border border-slate-200">
                    Nenhuma audiência na agenda.
                  </div>
                ) : (
                  agenda.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:justify-between md:items-center gap-4 w-full"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                            {new Date(item.dataHora).toLocaleString("pt-BR", {
                              dateStyle: "short",
                              timeStyle: "short",
                            })}
                          </div>
                          {item.comarcaNome && (
                            <span className="text-xs bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md font-medium">
                              Comarca: {item.comarcaNome}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-slate-900 text-lg truncate">
                          {item.titulo}
                        </h3>
                        <p className="text-sm text-slate-600 mt-0.5 truncate">
                          {item.cliente}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
                        <button
                          onClick={() => copiarConvite(item)}
                          className="p-2.5 rounded-xl border border-slate-200 text-slate-600 bg-slate-50 hover:bg-slate-100 transition flex items-center gap-1.5 text-xs font-medium"
                        >
                          {copiadoId === item.id ? (
                            <>
                              <Check size={14} className="text-emerald-600" />
                              <span className="text-emerald-700 font-bold">
                                Copiado!
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} />
                              <span>Copiar Texto</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => window.open(item.linkTeams, "_blank")}
                          className="bg-[#464EB8] hover:bg-[#3b429f] text-white px-3 py-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 shadow-sm transition-colors"
                        >
                          <Video size={16} /> Abrir Teams
                        </button>

                        <button
                          onClick={() => excluirCompromisso(item.id)}
                          className="p-2.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-100 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
