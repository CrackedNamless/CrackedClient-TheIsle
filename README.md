# CrackedClient-TheIsle

Overlay for **The Isle: Evrima** on Windows: map, minimap, health, food, water and growth, different on each server.

- **The Dino Den:** voice, quests, live map (M), the server's sites inside the game (F1), teleport keys, Clawcoins.
- **Yellowtones:** the site's live map (M), Prime Elder, group on the map.
- **Other servers:** food, water and stamina from the game's own icons, position and growth with Tab.

It reads only what is on the screen and what the servers' own sites tell the signed-in player. It does not touch the game's memory.

## Install

1. Download **[CrackedClient-TheIsle-Setup.exe](https://github.com/CrackedNamless/CrackedClient-TheIsle/releases/latest/download/CrackedClient-TheIsle-Setup.exe)** and start it. It always downloads and installs the newest version.
2. Windows may warn about an unknown publisher, because the program is not signed with a paid certificate: "More info", then "Run anyway".

It needs no administrator rights. To remove the client use "Installed apps" in the Windows settings. Without the installer: extract the `…-win-x64.zip` of the [latest release](../../releases/latest) into a folder that you can write to.

## Updates

The client starts with Windows, hidden next to the clock (can be switched off in Settings). It looks for a new release at the start and every 5 minutes, downloads it, closes, replaces its files and opens again. This takes a few seconds and also happens while you play; only an open panel (map, chat) is waited for. If a new version does not start, the previous one is put back. Settings and layouts are kept.

Releases are signed; the client refuses files that are not.

## Italian chat

On a Windows with Italian among its languages, or after you turn it on in the menu of the mods (F9 in the game), the client downloads a translator in the background while you play (4.6 GB, slowly, once). Then the chat of the game appears in Italian in the same place, and what you write in Italian is sent in English. Everything is translated on your PC. It is only downloaded when 6.5 GB of memory are free next to the game. F9 also stops the download, or turns the translation off. The files are in their own [release](../../releases/tag/mod-chat-ita-1).

## Folders

- `app/`: the program (run `npm install` in it for the libraries).
- `tools/`: the scripts that build, test and publish it.
- `installer/`: the installer and uninstaller (C#, built with the compiler of Windows).
- `art/`: icon and background.

## Notice

Unofficial fan project, not affiliated with The Isle, The Dino Den or Yellowtones. It is based in part on the DinoDen Client; that code and the names belong to their owners. No licence is granted for it.

Home scene: original drawing; animal outlines from PhyloPic, public domain (CC0), by Manuel Brea Lueiro, Michael P. Taylor and Scott Hartman. Typeface: Archivo, SIL Open Font License (`art/archivo-OFL.txt`).
