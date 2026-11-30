#!/usr/bin/env bash
# Upload a local SimPaiNai creative batch folder to Google Drive (MyDrive/OpenBot-Colab/SimPaiNai-Creative-Factory/...)
# and print clickable Google Drive folder URLs.
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <local_dir> <drive_subpath>   (e.g. $0 colab/outputs/lab-batch2 videos/2026-11-30-lab-batch2)" >&2
  exit 1
fi

LOCAL_DIR="$1"
SUBPATH="${2#/}"
SUBPATH="${SUBPATH%/}"
RCLONE="/data/OpenBot/Shared/colab-storage/local_rclone.sh"
DRIVE_ROOT="gdrive:OpenBot-Colab/SimPaiNai-Creative-Factory"
TARGET="${DRIVE_ROOT}/${SUBPATH}"

if [[ ! -d "$LOCAL_DIR" ]]; then
  echo "Error: local directory not found: $LOCAL_DIR" >&2
  exit 1
fi

"$RCLONE" mkdir "$TARGET"
"$RCLONE" copy "$LOCAL_DIR" "$TARGET" --transfers 4 --checkers 8

# Resolve exact Google Drive folder IDs for root and target
ROOT_ID="$("$RCLONE" lsjson --dirs-only "gdrive:OpenBot-Colab" | python3 -c '
import json, sys
items = json.load(sys.stdin)
for it in items:
    if it.get("Name") == "SimPaiNai-Creative-Factory":
        print(it.get("ID", ""))
        break
')"

PARENT_PATH="${DRIVE_ROOT}"
LEAF_NAME="${SUBPATH}"
if [[ "$SUBPATH" == */* ]]; then
  PARENT_PATH="${DRIVE_ROOT}/${SUBPATH%/*}"
  LEAF_NAME="${SUBPATH##*/}"
fi

TARGET_ID="$("$RCLONE" lsjson --dirs-only "$PARENT_PATH" | python3 -c '
import json, sys
leaf = sys.argv[1]
items = json.load(sys.stdin)
for it in items:
    if it.get("Name") == leaf:
        print(it.get("ID", ""))
        break
' "$LEAF_NAME")"

echo "DRIVE_ROOT_URL=https://drive.google.com/drive/folders/${ROOT_ID}"
echo "DRIVE_FOLDER_URL=https://drive.google.com/drive/folders/${TARGET_ID}"
echo "DRIVE_PATH=${TARGET}"
