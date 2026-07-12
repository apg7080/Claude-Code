#!/usr/bin/env bash
# PostToolUse hook: lints NovaMed files right after Claude edits them.
# Exit 2 => stderr is fed back to Claude so it fixes the issue immediately.
# Checks are the two defect classes this repo has actually shipped:
#   1. Hardcoded font families (PR #1 bug class)
#   2. components.css classes toggled from scenes.js (PR #2 bug class)

set -uo pipefail

FILE=$(python3 -c 'import json,sys; print(json.load(sys.stdin).get("tool_input",{}).get("file_path",""))' 2>/dev/null) || exit 0
[ -n "$FILE" ] && [ -f "$FILE" ] || exit 0

case "$FILE" in
  *novamed-core/*|*novamed-demos/*|*novamed-prototype/*) ;;
  *) exit 0 ;;
esac

REPO_ROOT=$(cd "$(dirname "$0")/../.." && pwd)
PROBLEMS=""

# 1. Hardcoded fonts (allowed only in tokens.css, where --font is defined).
if [[ "$FILE" != *tokens.css ]]; then
  # Flag named families even when var(--font) appears as a fallback —
  # 'Segoe UI', var(--font) was the exact shipped bug.
  HITS=$(grep -nE "(font-family|font:)[^;]*(Segoe UI|Arial|Helvetica|Roboto|Times)" "$FILE" || true)
  [ -n "$HITS" ] && PROBLEMS+="Hardcoded font-family (use var(--font), Noto Sans only):\n$HITS\n"
fi

# 2. Component classes used as JS state flags.
if [[ "$FILE" == *.js ]]; then
  COMPONENTS="$REPO_ROOT/novamed-core/components.css"
  if [ -f "$COMPONENTS" ]; then
    while IFS= read -r line; do
      CLS=$(echo "$line" | sed -E "s/.*classList\.(add|remove|toggle)\(['\"]([^'\"]+)['\"].*/\2/")
      [ -n "$CLS" ] || continue
      case "$CLS" in is-*|visible|vis|pressed|highlight|focused) continue ;; esac
      if grep -q "^\.${CLS}[ ,{.:[]" "$COMPONENTS" 2>/dev/null || grep -q "^\.${CLS}\$" "$COMPONENTS" 2>/dev/null; then
        PROBLEMS+="Class '$CLS' is a component defined in components.css but is toggled from JS in $FILE. JS state flags must be 'is-*' prefixed (this exact pattern collapsed the billing demo — see PR #2).\n"
      fi
    done < <(grep -nE "classList\.(add|remove|toggle)\(['\"]" "$FILE" || true)
  fi
fi

if [ -n "$PROBLEMS" ]; then
  printf "NovaMed lint (.claude/hooks/lint-novamed.sh) found issues in %s:\n%b" "$FILE" "$PROBLEMS" >&2
  exit 2
fi
exit 0
