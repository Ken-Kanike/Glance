#!/bin/sh
# Hangs the same sign on every side of the emulator's virtual room, wherever its camera looks.
set -e
room="$ANDROID_HOME/emulator/resources"
cp "$(dirname "$0")/sign.png" "$room/sign.png"
hang() { printf '\nposter sign%s\nsize 1 1\nposition %s\nrotation 0 %s 0\ndefault sign.png\n' "$1" "$2" "$3"; }
{
  hang 1 '0 0 -1.9' 0
  hang 2 '0 0 1.9' 180
  hang 3 '1.9 0 0' -90
  hang 4 '-1.9 0 0' 90
} >> "$room/Toren1BD.posters"
cat "$room/Toren1BD.posters"
