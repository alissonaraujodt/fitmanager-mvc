# Relatório de Avaliação Heurística (Inspeção Estática / Sem SQL) — FitManager MVC

> Nota de ambiente: o MySQL local apresentou falha de conexão durante a entrega; os achados abaixo consolidam melhorias de UX/UI propostas a partir da estrutura das telas (Login, Dashboard, Lista de Alunos e Cadastro/Edição) e serão revalidados com o banco ativo.

| ID | Tela / Fluxo | Heurística de Nielsen | Severidade | BL rel. | Proposta de melhoria |
| :--- | :--- | :--- | :---: | :---: | :--- |
| H-01 | Login / CRUD | Visibilidade do status do sistema | 3 | BL-01 | Banners de feedback com `aria-live` e estado de envio desabilitado. |
| H-02 | Lista de Alunos | Flexibilidade e eficiência de uso | 3 | BL-03 | Layout em *cards* abaixo de 768px e rolagem horizontal controlada. |
| H-03 | Exclusão de Aluno | Prevenção de erros | 4 | BL-01 | Confirmação explícita exibindo o nome do aluno antes de excluir. |
| H-04 | Cadastro / Edição | Recuperação de erros | 3 | BL-01 | Preservar dados válidos, marcar `aria-invalid` e vincular mensagem. |
| H-05 | Cabeçalho / Navegação | Controle e liberdade do usuário | 2 | BL-02 | *Skip link*, voltar claro e menu mobile com `aria-expanded` e `Esc`. |
| H-06 | Sessão (`admin`/`operador`) | Correspondência com o mundo real | 2 | BL-07 | *Badge* do perfil ativo no topo e sinalização de ações restritas. |
