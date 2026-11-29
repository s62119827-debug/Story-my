set -e
mkdir -p out/sheets
for id in $(jq -r '.sheets[]' handoff/meta.json); do
  npx remotion still "$id" "out/sheets/$id.png"
done
