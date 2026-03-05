import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus, CheckCircle2, Clock, AlertCircle, Edit2, Trash2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Attendees() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingAttendeeId, setEditingAttendeeId] = useState<number | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    badgeName: "",
    email: "",
    gender: "M" as "M" | "F",
    ticketPriceId: "",
    price: "",
  });

  // Queries and mutations
  const attendeesQuery = trpc.even3.listAttendees.useQuery();
  const eventQuery = trpc.even3.getEvent.useQuery();
  const createAttendeeM = trpc.even3.createAttendee.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGenderChange = (value: "M" | "F") => {
    setFormData((prev) => ({
      ...prev,
      gender: value,
    }));
  };

  const handleTicketChange = (value: string) => {
    const ticket = eventQuery.data?.tickets?.find((t) => t.ticketPriceId.toString() === value);
    setFormData((prev) => ({
      ...prev,
      ticketPriceId: value,
      price: ticket?.ticketPrice || "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.badgeName.trim() || !formData.email.trim() || !formData.ticketPriceId) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createAttendeeM.mutateAsync({
        name: formData.name.trim(),
        badgeName: formData.badgeName.trim(),
        email: formData.email.trim(),
        gender: formData.gender,
        ticketPriceId: parseInt(formData.ticketPriceId),
        price: formData.price.trim(),
      });

      if (result.success) {
        toast.success("Participante criado com sucesso");
        setFormData({
          name: "",
          badgeName: "",
          email: "",
          gender: "M",
          ticketPriceId: "",
          price: "",
        });
        setIsOpen(false);
        attendeesQuery.refetch();
      } else {
        toast.error(result.message || "Erro ao criar participante");
      }
    } catch (error) {
      toast.error("Erro ao criar participante");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditClick = async (attendeeId: number) => {
    // For now, this is a placeholder for edit functionality
    // In a full implementation, you would fetch attendee details and open an edit dialog
    toast.info("Funcionalidade de edição em desenvolvimento");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "synced":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "synced":
        return "status-synced";
      case "pending":
        return "status-pending";
      case "failed":
        return "status-failed";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "synced":
        return "Sincronizado";
      case "pending":
        return "Pendente";
      case "failed":
        return "Falha";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16 flex items-start justify-between">
          <div className="flex-1">
            <div className="editorial-accent-line mb-6"></div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Participantes
            </h1>
            <p className="editorial-subtitle">
              Gerencie e sincronize participantes com a Even3
            </p>
          </div>

          {/* Add Participant Dialog */}
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <button className="editorial-button-primary flex items-center gap-2 ml-4">
                <Plus className="w-4 h-4" />
                <span className="hidden md:inline">Novo Participante</span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Adicionar Novo Participante</DialogTitle>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="editorial-grid-2">
                  {/* Name */}
                  <div className="editorial-form-group">
                    <label className="editorial-form-label">Nome Completo *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="João Silva"
                      className="editorial-input"
                      required
                    />
                  </div>

                  {/* Badge Name */}
                  <div className="editorial-form-group">
                    <label className="editorial-form-label">Nome do Crachá *</label>
                    <input
                      type="text"
                      name="badgeName"
                      value={formData.badgeName}
                      onChange={handleInputChange}
                      placeholder="J. Silva"
                      className="editorial-input"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="editorial-form-group">
                    <label className="editorial-form-label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="joao@example.com"
                      className="editorial-input"
                      required
                    />
                  </div>

                  {/* Gender */}
                  <div className="editorial-form-group">
                    <label className="editorial-form-label">Gênero *</label>
                    <Select value={formData.gender} onValueChange={handleGenderChange}>
                      <SelectTrigger className="editorial-input">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Masculino</SelectItem>
                        <SelectItem value="F">Feminino</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Ticket Selection */}
                  <div className="editorial-form-group">
                    <label className="editorial-form-label">ID do Ticket *</label>
                    <input
                      type="number"
                      name="ticketPriceId"
                      value={formData.ticketPriceId}
                      onChange={handleInputChange}
                      placeholder="912470"
                      className="editorial-input"
                      required
                    />
                  </div>

                  {/* Price */}
                  <div className="editorial-form-group">
                    <label className="editorial-form-label">Preço</label>
                    <input
                      type="text"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="editorial-input"
                      disabled
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="editorial-button-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="editorial-button-primary flex items-center gap-2"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    Criar Participante
                  </button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Attendees List */}
        <div className="space-y-4">
          {attendeesQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-foreground" />
            </div>
          ) : attendeesQuery.data?.attendees && attendeesQuery.data.attendees.length > 0 ? (
            attendeesQuery.data.attendees.map((attendee) => (
              <Card key={attendee.id} className="p-6 border border-border hover:border-foreground/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(attendee.syncStatus)}
                      <h3 className="text-lg font-semibold text-foreground">{attendee.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${getStatusBadge(attendee.syncStatus)}`}>
                        {getStatusLabel(attendee.syncStatus)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{attendee.badgeName}</p>
                    <p className="text-sm text-muted-foreground mb-2">{attendee.email}</p>
                    <p className="text-xs text-muted-foreground">
                      Criado em: {new Date(attendee.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                    {attendee.syncedAt && (
                      <p className="text-xs text-muted-foreground">
                        Sincronizado em: {new Date(attendee.syncedAt).toLocaleDateString("pt-BR")}
                      </p>
                    )}
                    {attendee.errorMessage && (
                      <p className="text-xs text-red-600 mt-2">Erro: {attendee.errorMessage}</p>
                    )}
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEditClick(attendee.id)}
                      className="p-2 hover:bg-muted rounded transition-colors"
                      title="Editar participante"
                    >
                      <Edit2 className="w-4 h-4 text-foreground" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded transition-colors"
                      title="Deletar participante"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center border border-border">
              <p className="text-muted-foreground mb-4">Nenhum participante cadastrado ainda</p>
              <p className="text-sm text-muted-foreground">
                Clique em "Novo Participante" para adicionar o primeiro participante
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
