// Copyright 2026 eBay Inc.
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

// GraphQL Code Generator config. Produces a fully-typed SDK (types +
// operations + a `getSdk` function built on graphql-request) from the eBay
// GraphQL schema and the operation documents in src/graphql/operations. This is
// the Node.js analogue of the Java SDK's Apollo codegen and replaces the
// previous untyped, string-document GraphQL client.
import type { CodegenConfig } from "@graphql-codegen/cli";

// The typescript-operations plugin already emits every input/enum type its
// operations reference, so a single self-contained sdk.ts (operations + getSdk)
// is generated. Adding the standalone `typescript` plugin here would duplicate
// those input/enum types for this schema, so it is intentionally omitted.
const config: CodegenConfig = {
  schema: "specs/eBay_Graph.graphqls",
  documents: "src/graphql/operations/**/*.graphql",
  generates: {
    "src/generated/graphql/sdk.ts": {
      plugins: ["typescript-operations", "typescript-graphql-request"],
      config: {
        // Use a named `gql` import so it is callable under NodeNext module
        // resolution (the default namespace import is not callable).
        gqlImport: "graphql-tag#gql",
        // graphql-request builds and sends the query; no raw wrapper needed.
        rawRequest: false,
        // Keep __typename so discriminated unions (Success/Error) are usable.
        skipTypename: false,
        scalars: {
          DateTime: "string",
          Date: "string",
          Long: "number",
          BigDecimal: "string",
        },
      },
    },
  },
};

export default config;
