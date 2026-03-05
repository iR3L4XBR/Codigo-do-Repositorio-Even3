import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Settings() {
  const { user } = useAuth();
  const [apiKey, setApiKey] = useState("");
  const [eventId, setEventId] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const configQuery = trpc.even3.getConfig.useQuery();
  const setConfigMutation = trpc.even3.setConfig.useMutation();
  const testConnectionMutation = trpc.even3.testConnection.useMutation();

  const handleSaveConfig = async () => {
    if (!apiKey.trim()) {
      toast.error("API key is required");
      return;
    }

    setIsSaving(true);
    try {
      const result = await setConfigMutation.mutateAsync({
        apiKey: apiKey.trim(),
        eventId: eventId.trim() || undefined,
      });

      if (result.success) {
        toast.success("Configuration saved successfully");
        if (result.connectionValid) {
          toast.success("API connection validated");
        } else {
          toast.warning("Configuration saved but connection test failed");
        }
        setApiKey("");
        configQuery.refetch();
      } else {
        toast.error(result.message || "Failed to save configuration");
      }
    } catch (error) {
      toast.error("An error occurred while saving configuration");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    try {
      const result = await testConnectionMutation.mutateAsync();

      if (result.success) {
        toast.success("API connection successful");
      } else {
        toast.error(result.message || "Connection test failed");
      }
    } catch (error) {
      toast.error("An error occurred during connection test");
      console.error(error);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="editorial-accent-line mb-6"></div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Configuração
          </h1>
          <p className="editorial-subtitle">
            Gerencie sua chave de API da Even3 e configurações de integração
          </p>
        </div>

        <div className="editorial-grid-2">
          {/* Configuration Card */}
          <Card className="editorial-card">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Chave de API Even3
              </h2>
              <p className="text-muted-foreground text-sm">
                Configure sua chave de autenticação para a API da Even3
              </p>
            </div>

            <div className="editorial-divider my-6"></div>

            <div className="space-y-6">
              {/* API Key Input */}
              <div className="editorial-form-group">
                <label className="editorial-form-label">Chave de API</label>
                <div className="relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Cole sua chave de API aqui"
                    className="editorial-input pr-10"
                  />
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showApiKey ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Sua chave será criptografada e armazenada com segurança
                </p>
              </div>

              {/* Event ID Input */}
              <div className="editorial-form-group">
                <label className="editorial-form-label">ID do Evento (Opcional)</label>
                <input
                  type="text"
                  value={eventId}
                  onChange={(e) => setEventId(e.target.value)}
                  placeholder="ID do evento Even3"
                  className="editorial-input"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSaveConfig}
                  disabled={isSaving || !apiKey.trim()}
                  className="editorial-button-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                  Salvar Configuração
                </button>

                <button
                  onClick={handleTestConnection}
                  disabled={isTesting || !configQuery.data?.hasConfig}
                  className="editorial-button-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isTesting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Testar Conexão
                </button>
              </div>
            </div>
          </Card>

          {/* Status Card */}
          <Card className="editorial-card">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Status da Integração
              </h2>
              <p className="text-muted-foreground text-sm">
                Informações sobre sua configuração atual
              </p>
            </div>

            <div className="editorial-divider my-6"></div>

            <div className="space-y-6">
              {/* Configuration Status */}
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {configQuery.data?.hasConfig ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Configuração</p>
                  <p className="text-sm text-muted-foreground">
                    {configQuery.data?.hasConfig
                      ? "Chave de API configurada"
                      : "Nenhuma chave de API configurada"}
                  </p>
                </div>
              </div>

              {/* Active Status */}
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {configQuery.data?.isActive ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Status</p>
                  <p className="text-sm text-muted-foreground">
                    {configQuery.data?.isActive ? "Ativo" : "Inativo"}
                  </p>
                </div>
              </div>

              {/* Last Test */}
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Último Teste</p>
                  <p className="text-sm text-muted-foreground">
                    {configQuery.data?.lastTestedAt
                      ? new Date(configQuery.data.lastTestedAt).toLocaleString("pt-BR")
                      : "Nunca testado"}
                  </p>
                </div>
              </div>

              {/* User Info */}
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Usuário: <span className="font-medium">{user?.name || user?.email}</span>
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Information Section */}
        <div className="mt-12 md:mt-16">
          <Card className="editorial-card bg-muted/5">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Como obter sua chave de API
            </h3>
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="font-bold text-foreground">1.</span>
                <span>Acesse o painel da Even3 e navegue até Configurações</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-foreground">2.</span>
                <span>Procure pela seção de Integrações ou API</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-foreground">3.</span>
                <span>Gere uma nova chave de API (Authorization Token)</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-foreground">4.</span>
                <span>Cole a chave no campo acima e salve a configuração</span>
              </li>
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}
