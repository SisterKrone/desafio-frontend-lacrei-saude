# Entregar os estilos no HTML inicial

Os componentes interativos precisam aparecer estilizados antes da hidratação. Usaremos styled-components v6 com o compilador do Next.js e um registro de estilos no layout raiz para inserir o CSS durante a renderização no servidor. O registro concentra a integração e permite manter o layout como componente de servidor, seguindo o [guia oficial](https://nextjs.org/docs/app/guides/css-in-js#styled-components).
