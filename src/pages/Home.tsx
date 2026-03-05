import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { CheckCircle2, Users, FileText, Settings as SettingsIcon } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="container mx-auto py-20 md:py-32 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="editorial-accent-line"></div>
              </div>

              <h1 className="text-6xl md:text-8xl font-bold text-foreground leading-tight">
                Even3
                <br />
                Integration
              </h1>

              <p className="editorial-subtitle text-xl md:text-2xl max-w-2xl mx-auto">
                Sincronize participantes com a Even3 de forma simples e segura
              </p>
            </div>

            <div className="pt-8">
              <a
                href={getLoginUrl()}
                className="inline-block px-8 py-4 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-all text-lg"
              >
                Começar Agora
              </a>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-card border-t border-border">
          <div className="container mx-auto py-20 md:py-32 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">
                Recursos Principais
              </h2>

              <div className="editorial-grid-3">
                {/* Feature 1 */}
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Users className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">
                    Gerenciamento de Participantes
                  </h3>
                  <p className="text-muted-foreground text-center text-sm">
                    Crie e sincronize participantes com a Even3 em segundos
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <FileText className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">
                    Logs Detalhados
                  </h3>
                  <p className="text-muted-foreground text-center text-sm">
                    Rastreie todas as requisições e respostas da API
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <SettingsIcon className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">
                    Configuração Segura
                  </h3>
                  <p className="text-muted-foreground text-center text-sm">
                    Suas chaves de API são criptografadas e protegidas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto py-20 md:py-32 px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Pronto para começar?
            </h2>
            <p className="text-lg text-muted-foreground">
              Integre sua aplicação com a Even3 em poucos minutos
            </p>
            <a
              href={getLoginUrl()}
              className="inline-block px-8 py-4 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-all text-lg"
            >
              Fazer Login
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated view
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="editorial-accent-line mb-6"></div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Bem-vindo, {user?.name?.split(" ")[0]}
          </h1>
          <p className="editorial-subtitle">
            Gerencie sua integração com a Even3 de forma eficiente
          </p>
        </div>

        {/* Quick Actions */}
        <div className="editorial-grid-3 mb-12 md:mb-16">
          {/* Add Participant */}
          <a href="/attendees" className="group">
            <Card className="editorial-card hover:shadow-lg transition-shadow h-full">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    Novo Participante
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Adicione e sincronize participantes com a Even3
                  </p>
                </div>
              </div>
            </Card>
          </a>

          {/* View Logs */}
          <a href="/logs" className="group">
            <Card className="editorial-card hover:shadow-lg transition-shadow h-full">
              <div className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    Visualizar Logs
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Acompanhe todas as requisições da API
                  </p>
                </div>
              </div>
            </Card>
          </a>

          {/* Settings */}
          <a href="/settings" className="group">
            <Card className="editorial-card hover:shadow-lg transition-shadow h-full">
              <div className="flex items-start gap-4">
                <SettingsIcon className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    Configurações
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Gerencie sua chave de API
                  </p>
                </div>
              </div>
            </Card>
          </a>
        </div>

        {/* Info Section */}
        <Card className="editorial-card bg-muted/5">
          <h2 className="text-2xl font-bold text-foreground mb-6">Como usar</h2>
          <ol className="space-y-4 text-muted-foreground">
            <li className="flex gap-4">
              <span className="font-bold text-foreground flex-shrink-0">1.</span>
              <span>Acesse Configurações e configure sua chave de API da Even3</span>
            </li>
            <li className="flex gap-4">
              <span className="font-bold text-foreground flex-shrink-0">2.</span>
              <span>Teste a conexão para validar sua configuração</span>
            </li>
            <li className="flex gap-4">
              <span className="font-bold text-foreground flex-shrink-0">3.</span>
              <span>Acesse Participantes e adicione novos participantes</span>
            </li>
            <li className="flex gap-4">
              <span className="font-bold text-foreground flex-shrink-0">4.</span>
              <span>Acompanhe o status de sincronização em Logs</span>
            </li>
          </ol>
        </Card>
      </div>
    </div>
  );
}
