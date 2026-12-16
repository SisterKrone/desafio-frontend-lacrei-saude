# T07 · Lighthouse em produção local

Medições de 16/12/2026, das 18h08 às 18h10 (Brasília), conforme `fetchTime`. Commit `e486a25`. Lighthouse 13.8.0 e Google Chrome 159.0.8154.107 instalado no Windows (identificado nos relatórios como HeadlessChrome/159.0.0.0).

## Resultados

As notas vão de 0 a 100. Cada sequência segue a ordem das três execuções. A mediana é a nota central após ordenar os três valores de cada categoria.

| Rota | Perfil | Desempenho | Mediana | Acessibilidade | Mediana |
|---|---|---|---:|---|---:|
| `/` | Mobile | 100, 100, 99 | 100 | 100, 100, 100 | 100 |
| `/` | Desktop | 69, 100, 100 | 100 | 100, 100, 100 | 100 |
| `/atendimento` | Mobile | 99, 99, 97 | 99 | 100, 100, 100 | 100 |
| `/atendimento` | Desktop | 99, 99, 99 | 99 | 100, 100, 100 | 100 |

Todas as medianas superaram os mínimos de 80 em desempenho e 90 em acessibilidade, além das metas de 90 em desempenho mobile e 95 em acessibilidade.

**Variação na página inicial em desktop.** A primeira execução teve desempenho 69, abaixo do mínimo. O Lighthouse exibiu tempo total de bloqueio (TBT) de 1.170 ms, seguido de 0 ms nas duas execuções seguintes. Os valores brutos arredondados ao milissegundo foram 1.174, 0 e 4 ms. A causa da variação permanece indeterminada. As três execuções entraram no cálculo.

## Método e evidências

A coleta iniciou o build de produção com `next start` em `127.0.0.1:3487` e abriu o Chrome sem interface via Playwright. Após verificar a resposta HTTP de cada rota, executou o Lighthouse em sequência, com o perfil mobile padrão e a configuração desktop, ambos com limitação simulada. Cada execução verificou a URL final, o perfil e a ausência de erro de execução. Os 12 relatórios ficaram sem avisos.

O arquivo [t07-lighthouse.zip](t07-lighthouse.zip) contém 12 pares HTML e JSON. Os nomes combinam rota (`home` ou `atendimento`), perfil e número da execução. As medições refletem o ambiente local. A nota de acessibilidade cobre as verificações automatizadas do Lighthouse.

## Reprodução pela linha de comando

Com o Chrome instalado e o commit `e486a25` em uso, abra dois terminais PowerShell na raiz do projeto. No primeiro, prepare o build e mantenha o servidor em execução.

```powershell
pnpm install --frozen-lockfile
pnpm build
pnpm start -H 127.0.0.1 -p 3487
```

Quando o servidor estiver pronto, execute no segundo terminal os comandos equivalentes. A CLI abre o Chrome a cada execução e acrescenta os sufixos `.report.html` e `.report.json` aos arquivos.

```powershell
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force -Path ./docs/evidencias/t07-lh | Out-Null
foreach ($route in @('home', 'atendimento')) {
    $url = 'http://127.0.0.1:3487/'
    if ($route -eq 'atendimento') { $url += 'atendimento' }
    Invoke-WebRequest -UseBasicParsing -Uri $url | Out-Null
    foreach ($profile in @('mobile', 'desktop')) {
        $options = @('--chrome-flags=--headless', '--only-categories=performance,accessibility',
                    '--throttling-method=simulate', '--output=html', '--output=json')
        if ($profile -eq 'desktop') { $options += '--preset=desktop' }
        foreach ($i in 1..3) {
            $base = "./docs/evidencias/t07-lh/$route-$profile-$i"
            pnpm dlx lighthouse@13.8.0 $url @options "--output-path=$base"
            if ($LASTEXITCODE -ne 0) { throw "Falha em $base" }
            $r = Get-Content -Raw -Encoding UTF8 "$base.report.json" | ConvertFrom-Json
            if ($r.runtimeError -or $r.finalDisplayedUrl -ne $url -or $r.configSettings.formFactor -ne $profile) {
                throw "Relatório inválido em $base"
            }
        }
    }
}
```
