# Simular a busca com dados estáticos

Um serviço assíncrono tipado lê dez perfis fictícios de um JSON local e os disponibiliza em um Route Handler estático em `/api/profissionais`. A página baixa a lista uma vez e combina os filtros localmente, evitando enviar os termos digitados ao servidor. O volume reduzido permite essa abordagem sem paginação.
