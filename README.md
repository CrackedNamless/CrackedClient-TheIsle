# CrackedClient-TheIsle

Overlay for **The Isle: Evrima** on Windows: map, minimap, health, food, water and growth, different on each server.

- **The Dino Den:** voice, quests, live map (M), the server's sites inside the game (F1), teleport keys, Clawcoins.
- **Yellowtones:** the site's live map (M), Prime Elder, group on the map.
- **Other servers:** food, water and stamina from the game's own icons, position and growth with Tab.

It reads only what is on the screen and what the servers' own sites tell the signed-in player. It does not touch the game's memory.

## Install

1. Open the [latest release](../../releases/latest) and download `CrackedClient-TheIsle-…-win-x64.zip`.
2. Extract it into a folder that you can write to, for example on the desktop (not in `C:\Program Files`).
3. Start `CrackedClient-TheIsle.exe`. Windows may warn about an unknown publisher, because the program is not signed with a paid certificate.

## Updates

The client starts with Windows, hidden next to the clock (can be switched off in Settings). It looks for a new release at the start and every 5 minutes, downloads it, closes, replaces its files and opens again. While you play on a server it waits until you leave. If a new version does not start, the previous one is put back. Settings and layouts are kept.

Releases are signed; the client refuses files that are not.

## Folders

- `app/`: the program (run `npm install` in it for the libraries).
- `tools/`: the scripts that build, test and publish it.
- `art/`: icon and background.

## Notice

Unofficial fan project, not affiliated with The Isle, The Dino Den or Yellowtones. It is based in part on the DinoDen Client; that code and the names belong to their owners. No licence is granted for it.
