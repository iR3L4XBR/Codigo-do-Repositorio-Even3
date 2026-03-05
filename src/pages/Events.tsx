import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Loader2, RefreshCw, MapPin, Calendar, Ticket } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Events() {
  const { user } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  // Queries and mutations
  const eventsQuery = trpc.enrolled.listEvents.useQuery();
  const syncMutation = trpc.enrolled.syncEvents.useMutation();

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const result = await syncMutation.mutateAsync();
      if (result.success) {
        toast.success(
          `Sincronização concluída: ${result.itemsSuccessful} eventos importados`
        );
        eventsQuery.refetch();
      } else {
        toast.error(result.message || "Erro ao sincronizar eventos");
      }
    } catch (error) {
      toast.error("Erro ao sincronizar eventos");
      console.error(error);
    } finally {
      setIsSyncing(false);
    }
  };

  const formatDate = (date: any) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === "string" ? parseFloat(price) : price;
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(numPrice);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="editorial-accent-line mb-6"></div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Eventos Disponíveis
          </h1>
          <p className="editorial-subtitle">
            Sincronize e visualize todos os seus eventos da Even3
          </p>
        </div>

        {/* Action Button */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="editorial-button-primary flex items-center gap-2"
          >
            {isSyncing && <Loader2 className="w-4 h-4 animate-spin" />}
            <RefreshCw className="w-4 h-4" />
            Sincronizar Eventos
          </button>
        </div>

        {/* Events Grid */}
        <div className="space-y-6">
          {eventsQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-foreground" />
            </div>
          ) : eventsQuery.data?.events && eventsQuery.data.events.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {eventsQuery.data.events.map((event: any) => (
                  <Card
                    key={event.id}
                    className="border border-border hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
                    onClick={() => setSelectedEvent(event)}
                  >
                    {/* Event Image */}
                    {event.urlImage && (
                      <div className="h-40 bg-muted overflow-hidden">
                        <img
                          src={event.urlImage}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Event Content */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2">
                        {event.title}
                      </h3>

                      {/* Location */}
                      {(event.city || event.venue) && (
                        <div className="flex items-start gap-2 mb-3 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div>
                            {event.venue && <div>{event.venue}</div>}
                            {event.city && (
                              <div>
                                {event.city}
                                {event.state && `, ${event.state}`}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Dates */}
                      {(event.startDate || event.endDate) && (
                        <div className="flex items-start gap-2 mb-3 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div>
                            {event.startDate && (
                              <div>{formatDate(event.startDate)}</div>
                            )}
                            {event.endDate && (
                              <div>até {formatDate(event.endDate)}</div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Tickets */}
                      {event.ticketsCount && event.ticketsCount > 0 && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                          <Ticket className="w-4 h-4" />
                          <span>{event.ticketsCount} tipo(s) de ingresso</span>
                        </div>
                      )}

                      {/* Summary */}
                      {event.summary && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {event.summary}
                        </p>
                      )}

                      {/* Last Synced */}
                      {event.lastSyncedAt && (
                        <p className="text-xs text-muted-foreground">
                          Sincronizado:{" "}
                          {new Date(event.lastSyncedAt).toLocaleDateString(
                            "pt-BR"
                          )}
                        </p>
                      )}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Event Details Modal */}
              {selectedEvent && (
                <div
                  className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                  onClick={() => setSelectedEvent(null)}
                >
                  <Card
                    className="max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="p-8">
                      {/* Close Button */}
                      <button
                        onClick={() => setSelectedEvent(null)}
                        className="float-right text-muted-foreground hover:text-foreground"
                      >
                        ✕
                      </button>

                      {/* Event Image */}
                      {selectedEvent.urlImage && (
                        <div className="mb-6 -mx-8 -mt-8">
                          <img
                            src={selectedEvent.urlImage}
                            alt={selectedEvent.title}
                            className="w-full h-64 object-cover"
                          />
                        </div>
                      )}

                      {/* Title */}
                      <h2 className="text-3xl font-bold text-foreground mb-4">
                        {selectedEvent.title}
                      </h2>

                      {/* Summary */}
                      {selectedEvent.summary && (
                        <p className="text-muted-foreground mb-6">
                          {selectedEvent.summary}
                        </p>
                      )}

                      {/* Location */}
                      {(selectedEvent.city || selectedEvent.venue) && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-foreground mb-2">
                            Local
                          </h3>
                          <div className="text-muted-foreground">
                            {selectedEvent.venue && (
                              <div>{selectedEvent.venue}</div>
                            )}
                            {selectedEvent.city && (
                              <div>
                                {selectedEvent.city}
                                {selectedEvent.state &&
                                  `, ${selectedEvent.state}`}
                              </div>
                            )}
                            {selectedEvent.country && (
                              <div>{selectedEvent.country}</div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Dates */}
                      {(selectedEvent.startDate || selectedEvent.endDate) && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-foreground mb-2">
                            Datas
                          </h3>
                          <div className="text-muted-foreground">
                            {selectedEvent.startDate && (
                              <div>
                                Início: {formatDate(selectedEvent.startDate)}
                              </div>
                            )}
                            {selectedEvent.endDate && (
                              <div>
                                Fim: {formatDate(selectedEvent.endDate)}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Tickets */}
                      {selectedEvent.ticketsData &&
                        selectedEvent.ticketsData.length > 0 && (
                          <div className="mb-6">
                            <h3 className="font-semibold text-foreground mb-4">
                              Ingressos Disponíveis
                            </h3>
                            <div className="space-y-4">
                              {selectedEvent.ticketsData.map(
                                (ticket: any, idx: number) => (
                                  <div
                                    key={idx}
                                    className="border border-border rounded p-4"
                                  >
                                    <h4 className="font-semibold text-foreground mb-2">
                                      {ticket.title}
                                    </h4>
                                    <p className="text-sm text-muted-foreground mb-3">
                                      Quantidade disponível:{" "}
                                      {ticket.registration_quantity}
                                    </p>
                                    <div className="space-y-2">
                                      {ticket.prices.map(
                                        (price: any, pIdx: number) => (
                                          <div
                                            key={pIdx}
                                            className="flex justify-between text-sm"
                                          >
                                            <span className="text-muted-foreground">
                                              {formatPrice(price.price)}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                              até {price.due_date}
                                            </span>
                                          </div>
                                        )
                                      )}
                                    </div>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}

                      {/* URL */}
                      {selectedEvent.url && (
                        <div className="mb-6">
                          <a
                            href={selectedEvent.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline text-sm"
                          >
                            Ver evento na Even3 →
                          </a>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              )}
            </>
          ) : (
            <Card className="p-12 text-center border border-border">
              <p className="text-muted-foreground mb-4">
                Nenhum evento sincronizado
              </p>
              <p className="text-sm text-muted-foreground">
                Clique em "Sincronizar Eventos" para importar eventos da Even3
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
