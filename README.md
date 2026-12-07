# Rex's Recon Skill Pack

Showcase and install guide for Rex's Recon Skill Pack: 38 defensive OSINT skills + a keyless CLI. Authorized targets only: systems you own or have written permission to assess.

- **Live app:** https://rexs-recon-skill-pack.grok.me/
- **Docs** (separate installs for Linux, Windows, macOS, iOS, and Android, plus the catalog): https://masterxhackerx420-oss.github.io/rex-recon-skill-pack/
- **Source repo:** https://github.com/masterxhackerx420-oss/rex-recon-skill-pack
- **This showcase site:** https://masterxhackerx420-oss.github.io/rexs-recon-skill-pack/

## Install

Clone the source repo, then pick your platform. Pure Python 3.9+, no third-party dependencies.

### Linux

```bash
git clone https://github.com/masterxhackerx420-oss/rex-recon-skill-pack.git rex-recon-skill-pack
cd rex-recon-skill-pack
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -U pip
python -m pip install -e .
reconpack validate
```

### Windows

In PowerShell:

```powershell
git clone https://github.com/masterxhackerx420-oss/rex-recon-skill-pack.git rex-recon-skill-pack
cd rex-recon-skill-pack
py -3 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -U pip
python -m pip install -e .
reconpack validate
```

If activation is blocked, run `Set-ExecutionPolicy -Scope Process RemoteSigned` once for that window, or call `.venv\Scripts\python.exe -m reconpack validate` without activating.

### macOS

Install Python 3.9+ from python.org or Homebrew (`brew install python`), then:

```bash
git clone https://github.com/masterxhackerx420-oss/rex-recon-skill-pack.git rex-recon-skill-pack
cd rex-recon-skill-pack
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -U pip
python -m pip install -e .
reconpack validate
```

### iOS — a-Shell / iSH

```bash
# a-Shell, from the repo folder
python3 -m reconpack list

# iSH (Alpine)
apk add python3 py3-pip git
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
```

### Android — Termux

```bash
pkg install python git
git clone https://github.com/masterxhackerx420-oss/rex-recon-skill-pack.git rex-recon-skill-pack
cd rex-recon-skill-pack
python -m venv .venv
source .venv/bin/activate
pip install -e .
reconpack validate
```

If a phone shell cannot create a virtualenv, run `python3 -m reconpack` from the repo root.

See the [docs site](https://masterxhackerx420-oss.github.io/rex-recon-skill-pack/) for optional keys and the full skill catalog.
