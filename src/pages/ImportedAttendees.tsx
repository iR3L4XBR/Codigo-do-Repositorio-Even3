import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Loader2, RefreshCw, Download } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function ImportedAttendees() {
  const { user } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);

  // Queries and mutations
  const attendeesQuery = trpc.enrolled.listEnrolledAttendees.useQuery();
  const syncMutation = trpc.enrolled.syncEnrolledAttendees.useMutation();

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const result = await syncMutation.mutateAsync();
      if (result.success) {
        toast.success(
          `Sincronização concluída: ${result.itemsSuccessful} participantes importados`
        );
        attendeesQuery.refetch();
      } else {
        toast.error(result.message || "Erro ao sincronizar participantes");
      }
    } catch (error) {
      toast.error("Erro ao sincronizar participantes");
      console.error(error);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleExport = () => {
    if (!attendeesQuery.data?.attendees || attendeesQuery.data.attendees.length === 0) {
      toast.error("Nenhum participante para exportar");
      return;
    }

    const csv = [
      ["Nome", "Email", "Gênero", "Categoria", "Data de Registro", "Confirmado"],
      ...attendeesQuery.data.attendees.map((a) => [
        a.name,
        a.email || "",
        a.gender || "",
        a.registrationCategory || "",
        a.registrationDate || "",
        a.confirmed ? "Sim" : "Não",
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `participantes-inscritos-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    toast.success("Arquivo exportado com sucesso");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="editorial-accent-line mb-6"></div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Participantes Inscritos
          </h1>
          <p className="editorial-subtitle">
            Sincronize e visualize participantes inscritos na Even3
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="editorial-button-primary flex items-center gap-2"
          >
            {isSyncing && <Loader2 className="w-4 h-4 animate-spin" />}
            <RefreshCw className="w-4 h-4" />
            Sincronizar Participantes
          </button>
          <button
            onClick={handleExport}
            className="editorial-button-secondary flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>
        </div>

        {/* Attendees List */}
        <div className="space-y-4">
          {attendeesQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-foreground" />
            </div>
          ) : attendeesQuery.data?.attendees && attendeesQuery.data.attendees.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Nome</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Gênero</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Categoria</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Confirmado</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Sincronizado</th>
                  </tr>
                </thead>
                <tbody>
                  {attendeesQuery.data.attendees.map((attendee) => (
                    <tr key={attendee.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 text-foreground">{attendee.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{attendee.email}</td>
                      <td className="py-3 px-4 text-muted-foreground">{attendee.gender}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {attendee.registrationCategory || "-"}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            attendee.confirmed
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {attendee.confirmed ? "Sim" : "Não"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">
                        {attendee.lastSyncedAt
                          ? new Date(attendee.lastSyncedAt).toLocaleDateString("pt-BR")
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Card className="p-12 text-center border border-border">
              <p className="text-muted-foreground mb-4">Nenhum participante inscrito sincronizado</p>
              <p className="text-sm text-muted-foreground">
                Clique em "Sincronizar Participantes" para importar participantes da Even3
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
