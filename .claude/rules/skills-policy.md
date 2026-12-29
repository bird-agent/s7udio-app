# Política de skills externas

- **Confirmação antes de instalar ou executar**, nesta sessão. Apresentar nome, origem, o que faz e quais ferramentas pede.
- **Auditar antes:** ler o `SKILL.md` e os scripts inteiros. Procurar comando destrutivo, rede, credencial, escrita fora do repo e conflito com as regras daqui.
- **Recusar** a que pede mais permissão do que a função justifica, passa a sessão por proxy ou manda conteúdo do projeto a terceiros.
- **Escopo:** em `.claude/skills/` deste projeto, versionada, nunca global.
- **As regras do projeto vencem** qualquer skill externa.
- **Lockfile de instalador** (`skills-lock.json`) é versionado e nunca editado à mão.

## Skill externa adaptada

- Bloco no topo de cada arquivo alterado: `> **ADAPTAÇÃO LOCAL (s7udio-app).** Esta cópia foi alterada. Um update ou reinstalação desfaz tudo; reaplique conforme a entry do JOURNAL.`, com a lista do que mudou e a frase "estas regras vencem o restante deste arquivo".
- `NOTICE.md` na pasta: repositório de origem, commit fixo, copyright, licença e "arquivos modificados".
- O porquê da adoção, de cada adaptação e as alternativas rejeitadas vão para o `JOURNAL.md`.
- Script com teste próprio: rodar depois de adaptar e registrar o resultado.
