import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function IntegrationResults() {
  const { user } = useAuth();

  // Queries
  const resultsQuery = trpc.enrolled.getSyncResults.useQuery({ limit: 100 });
  const statsQuery = trpc.enrolled.getSyncStatistics.useQuery();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "success":
        return "Sucesso";
      case "failed":
        return "Falha";
      case "pending":
        return "Pendente";
      default:
        return status;
    }
  };

  const getSyncTypeLabel = (syncType: string) => {
    switch (syncType) {
      case "attendee_create":
        return "Criação de Participante";
      case "attendee_import":
        return "Importação de Participantes";
      case "event_sync":
        return "Sincronização de Evento";
      default:
        return syncType;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="editorial-accent-line mb-6"></div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Resultados de Integração
          </h1>
          <p className="editorial-subtitle">
            Acompanhe o histórico de sincronizações com a Even3
          </p>
        </div>

        {/* Statistics */}
        {statsQuery.data?.statistics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            <Card className="p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Total de Sincronizações</p>
              <p className="text-3xl font-bold text-foreground">
                {statsQuery.data.statistics.totalSyncs}
              </p>
            </Card>
            <Card className="p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Bem-sucedidas</p>
              <p className="text-3xl font-bold text-green-600">
                {statsQuery.data.statistics.successfulSyncs}
              </p>
            </Card>
            <Card className="p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Falhadas</p>
              <p className="text-3xl font-bold text-red-600">
                {statsQuery.data.statistics.failedSyncs}
              </p>
            </Card>
            <Card className="p-6 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Taxa de Sucesso</p>
              <p className="text-3xl font-bold text-foreground">
                {statsQuery.data.statistics.successRate.toFixed(1)}%
              </p>
            </Card>
          </div>
        )}

        {/* Results Table */}
        <div className="space-y-4">
          {resultsQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-foreground" />
            </div>
          ) : resultsQuery.data?.results && resultsQuery.data.results.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Tipo</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">
                      Processados
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">
                      Bem-sucedidos
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Falhados</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Duração</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {resultsQuery.data.results.map((result) => (
                    <tr key={result.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(result.status)}
                          <span className={`text-xs px-2 py-1 rounded ${getStatusBadge(result.status)}`}>
                            {getStatusLabel(result.status)}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-foreground">
                        {getSyncTypeLabel(result.syncType)}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{result.itemsProcessed}</td>
                      <td className="py-3 px-4 text-green-600 font-semibold">
                        {result.itemsSuccessful}
                      </td>
                      <td className="py-3 px-4 text-red-600 font-semibold">{result.itemsFailed}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {result.duration ? `${result.duration}ms` : "-"}
                      </td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">
                        {new Date(result.createdAt).toLocaleDateString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Card className="p-12 text-center border border-border">
              <p className="text-muted-foreground mb-4">Nenhum resultado de sincronização</p>
              <p className="text-sm text-muted-foreground">
                Os resultados das sincronizações aparecerão aqui
              </p>
            </Card>
          )}
        </div>

        {/* Error Messages */}
        {resultsQuery.data?.results && resultsQuery.data.results.some((r) => r.errorMessage) && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Mensagens de Erro Recentes</h2>
            <div className="space-y-4">
              {resultsQuery.data.results
                .filter((r) => r.errorMessage)
                .slice(0, 5)
                .map((result) => (
                  <Card key={result.id} className="p-6 border border-red-200 bg-red-50">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-semibold text-red-900">{getSyncTypeLabel(result.syncType)}</p>
                        <p className="text-sm text-red-800 mt-1">{result.errorMessage}</p>
                        <p className="text-xs text-red-700 mt-2">
                          {new Date(result.createdAt).toLocaleDateString("pt-BR", {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
