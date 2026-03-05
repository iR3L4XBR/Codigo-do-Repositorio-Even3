import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Logs() {
  const { user } = useAuth();
  const logsQuery = trpc.even3.getLogs.useQuery({ limit: 100 });

  const getStatusIcon = (statusCode: number | null | undefined) => {
    if (!statusCode) return <Clock className="w-4 h-4 text-yellow-600" />;
    if (statusCode >= 200 && statusCode < 300) {
      return <CheckCircle2 className="w-4 h-4 text-green-600" />;
    }
    return <AlertCircle className="w-4 h-4 text-red-600" />;
  };

  const getStatusColor = (statusCode: number | null | undefined) => {
    if (!statusCode) return "text-yellow-600";
    if (statusCode >= 200 && statusCode < 300) return "text-green-600";
    return "text-red-600";
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "POST":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "PUT":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "DELETE":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="editorial-accent-line mb-6"></div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Logs de API
          </h1>
          <p className="editorial-subtitle">
            Histórico de requisições e respostas da integração com Even3
          </p>
        </div>

        {/* Logs Table */}
        <div>
          {logsQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : logsQuery.data?.logs && logsQuery.data.logs.length > 0 ? (
            <div className="space-y-4">
              {logsQuery.data.logs.map((log) => (
                <Card key={log.id} className="editorial-card">
                  <div className="space-y-4">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 flex items-center gap-3">
                        {getStatusIcon(log.statusCode)}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${getMethodColor(log.method)}`}>
                              {log.method}
                            </span>
                            <code className="text-sm font-mono text-foreground">{log.endpoint}</code>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {new Date(log.createdAt).toLocaleString("pt-BR")}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${getStatusColor(log.statusCode ?? undefined)}`}>
                          {log.statusCode || "N/A"}
                        </p>
                        {log.duration && (
                          <p className="text-xs text-muted-foreground">{log.duration}ms</p>
                        )}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="editorial-divider"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="editorial-label mb-2">Status</p>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(log.statusCode ?? undefined)}
                          <span className="text-foreground">
                            {log.statusCode ? `HTTP ${log.statusCode}` : "Pendente"}
                          </span>
                        </div>
                      </div>

                      <div>
                        <p className="editorial-label mb-2">Duração</p>
                        <p className="text-foreground">
                          {log.duration ? `${log.duration}ms` : "N/A"}
                        </p>
                      </div>

                      {log.errorMessage && (
                        <div className="col-span-1 md:col-span-2">
                          <p className="editorial-label mb-2">Erro</p>
                          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded p-3">
                            <p className="text-xs text-red-700 dark:text-red-300 font-mono break-all">
                              {log.errorMessage}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="editorial-card text-center py-12">
              <p className="text-muted-foreground">Nenhum log de API registrado ainda</p>
              <p className="text-xs text-muted-foreground mt-2">
                Os logs aparecerão aqui quando você começar a usar a integração
              </p>
            </Card>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-12 md:mt-16">
          <Card className="editorial-card bg-muted/5">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Sobre os Logs
            </h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                Os logs registram todas as requisições feitas à API da Even3, incluindo:
              </p>
              <ul className="space-y-2 ml-4">
                <li>• Endpoint acessado</li>
                <li>• Método HTTP utilizado (GET, POST, etc)</li>
                <li>• Status HTTP da resposta</li>
                <li>• Tempo de resposta em milissegundos</li>
                <li>• Mensagens de erro, se houver</li>
              </ul>
              <p className="pt-2">
                Esses dados são úteis para debugging e auditoria da integração.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
