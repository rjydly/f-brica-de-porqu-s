#!/bin/bash
# taller/pr.sh "título" cuerpo.md : abre la petición de la rama actual (ya subida), la fusiona y pone la rama al día
cd "$(dirname "$0")/.."; R=$(git remote get-url origin | sed -E 's#\.git$##; s#.*[/:]([^/]+/[^/]+)$#\1#'); B=$(git branch --show-current)
N=$(gh api repos/$R/pulls -f title="$1" -f head="$B" -f base=main -F body=@"$2" --jq .number) || exit 1
gh api -X PUT repos/$R/pulls/$N/merge -f merge_method=merge --jq .message && git fetch -q origin main && git merge -q --ff-only origin/main && git push -q origin "$B"; echo "https://github.com/$R/pull/$N"
