#!/bin/bash
# Regenerates REST clients using @hey-api/openapi-ts (Node.js equivalent of Java's Kiota).
# Mirrors listing-management-java-sdk/generate.sh flow.
set -e

echo "Generating Listing Management Node.js SDK REST clients..."
rm -rf src/generated

echo "Generating Feed API client..."
npx @hey-api/openapi-ts -i specs/openapi/feed.json -o src/generated/feed -c @hey-api/client-fetch

echo "Generating Inventory API client..."
npx @hey-api/openapi-ts -i specs/openapi/inventory.json -o src/generated/inventory -c @hey-api/client-fetch

echo "Generating Media API client..."
npx @hey-api/openapi-ts -i specs/openapi/media.json -o src/generated/media -c @hey-api/client-fetch

echo "Generating Stores API client..."
npx @hey-api/openapi-ts -i specs/openapi/stores.json -o src/generated/stores -c @hey-api/client-fetch

echo "Generating typed GraphQL SDK (graphql-code-generator)..."
# Fully-typed GraphQL SDK (types + operations + getSdk over graphql-request),
# generated from the eBay GraphQL schema and the operation documents in
# src/graphql/operations. Node.js analogue of the Java SDK's Apollo codegen;
# replaces the previous untyped, string-document GraphQL client.
npx graphql-codegen --config codegen.ts

echo "Applying license headers to all generated files..."
HEADER='// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
'
while IFS= read -r f; do
  if ! grep -q "Licensed under the Apache License, Version 2.0" "$f"; then
    printf '%s\n%s' "$HEADER" "$(cat "$f")" > "$f"
  fi
done < <(find src/generated -name '*.ts')

echo "Code generation complete!"
