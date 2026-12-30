# Connect a machine to the hosted docs server

`https://mcp.fromlab.work/context` answers questions about library, framework and
tool documentation over MCP. It is a private server: you need its API key from the owner.
Requests without the key are refused. The steps are for macOS and Linux.

## 1. Save the key (a person does this, not an agent)

Run this in a normal terminal and paste the key when asked. Nothing shows while you paste.

```sh
mkdir -p ~/.config/fromlab && printf 'Paste the key, then Enter: ' && read -rs K && (umask 077; printf 'export MCP_API_KEY=%s\n' "$K" > ~/.config/fromlab/mcp.env); unset K; echo
```

## 2. Let your agent do the rest

Paste this to the agent:

```text
Follow "Steps for the agent" in https://github.com/mr-narender/context/blob/main/hosted/CONNECT.md
```

### Steps for the agent

Never read, print or ask for the key. It is already saved in `~/.config/fromlab/mcp.env`.

1. Add this line once to the shell startup file (`~/.zshrc` for zsh, `~/.bashrc` for bash):

   ```sh
   [ -f ~/.config/fromlab/mcp.env ] && . ~/.config/fromlab/mcp.env
   ```

2. If Claude Code is installed, run this. Keep the single quotes: they store the variable's name, not the key.

   ```sh
   claude mcp add --scope user --transport http context https://mcp.fromlab.work/context --header 'Authorization: Bearer ${MCP_API_KEY}'
   ```

3. If Codex is installed, run this:

   ```sh
   codex mcp add context --url https://mcp.fromlab.work/context --bearer-token-env-var MCP_API_KEY
   ```

4. Add this line to the global agent instructions (`~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`):

   ```text
   For library, framework, SDK or CLI docs, use the context server's get_docs tool first.
   ```

5. Ask the person to open a new terminal and do step 3 below.

## 3. Check

```sh
claude mcp list
```

`context` must say **Connected**. A 401 or "Missing environment variables" means the key was not loaded:
repeat step 1, then open a new terminal.
