export default function (plop) {
  plop.setWelcomeMessage("What would you like to generate?");

  // ─── Page generator ──────────────────────────────────
  plop.setGenerator("page", {
    description: "Create a route page in src/pages/",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Page name (PascalCase, e.g. About):",
        validate: (v) =>
          /^[A-Z][a-zA-Z0-9]*$/.test(v) ||
          "Use PascalCase (start with capital)",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/pages/{{pascalCase name}}.tsx",
        templateFile: "generators/templates/page.hbs",
      },
      {
        type: "modify",
        path: "src/App.tsx",
        pattern: /((?:import [^\n]+;\n)+)/,
        template: `$1import {{pascalCase name}} from "@/pages/{{pascalCase name}}";\n`,
      },
      {
        type: "modify",
        path: "src/App.tsx",
        pattern: /(\n[ \t]*)(<\/Routes>)/,
        template: `$1  <Route path="/{{kebabCase name}}" element={<{{pascalCase name}} />} />$1$2`,
      },
    ],
  });

  // ─── Component generator ─────────────────────────────
  plop.setGenerator("component", {
    description: "Create a component in src/components/<folder>/",
    prompts: [
      {
        type: "input",
        name: "folder",
        message:
          "Folder inside src/components/ (common, layout, user, or new):",
        default: "common",
        validate: (v) =>
          /^[a-z][a-zA-Z0-9]*$/.test(v) ||
          "Use camelCase (start lowercase, no slashes/special chars)",
      },
      {
        type: "input",
        name: "name",
        message: "Component name (PascalCase, e.g. Card):",
        validate: (v) =>
          /^[A-Z][a-zA-Z0-9]*$/.test(v) ||
          "Use PascalCase (start with capital)",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/components/{{folder}}/{{pascalCase name}}.tsx",
        templateFile: "generators/templates/component.hbs",
      },
    ],
  });

  // ─── Service generator ───────────────────────────────
  plop.setGenerator("service", {
    description: "Create a service + types pair follows users.ts pattern",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Resource name (singular, camelCase, e.g. user):",
        validate: (v) =>
          /^[a-z][a-zA-Z0-9]*$/.test(v) || "Use camelCase (start lowercase)",
      },
      {
        type: "input",
        name: "plural",
        message: "Plural form (e.g. users):",
        default: (answers) => `${answers.name}s`,
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/types/{{name}}.ts", // user.ts
        templateFile: "generators/templates/service-type.hbs",
      },
      {
        type: "add",
        path: "src/services/{{plural}}.ts", // users.ts
        templateFile: "generators/templates/service.hbs",
      },
    ],
  });
  // ─── Hook generator ───────────────────────────────
  plop.setGenerator("hook", {
    description: "Create a custom hook in src/hooks/",
    prompts: [
      {
        type: "input",
        name: "name",
        message:
          "Hook name (without 'use' prefix, camelCase, e.g. Auth → useAuth):",
        validate: (v) =>
          /^[a-z][a-zA-Z0-9]*$/.test(v) || "camelCase, start lowercase",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/hooks/use{{pascalCase name}}.ts",
        templateFile: "generators/templates/hook.hbs",
      },
    ],
  });

  // ─── CRUD generator ───────────────────────────────
  plop.setGenerator("crud", {
    description:
      "Create a full CRUD module (list, create, edit, service, types)",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Resource name (singular camelCase, e.g. product):",
        validate: (v) =>
          /^[a-z][a-zA-Z0-9]*$/.test(v) || "camelCase, start lowercase",
      },
      {
        type: "input",
        name: "plural",
        message: "Plural form (e.g. products):",
        default: (a) => `${a.name}s`,
      },
    ],
    actions: [
      // 1. Types
      {
        type: "add",
        path: "src/types/{{name}}.ts",
        templateFile: "generators/templates/crud-types.hbs",
      },
      // 2. Service
      {
        type: "add",
        path: "src/services/{{plural}}.ts",
        templateFile: "generators/templates/crud-service.hbs",
      },
      // 3. List component
      {
        type: "add",
        path: "src/components/{{name}}/{{name}}List.tsx",
        templateFile: "generators/templates/crud-list.hbs",
      },
      // 4. Create form
      {
        type: "add",
        path: "src/components/{{name}}/{{name}}CreateForm.tsx",
        templateFile: "generators/templates/crud-create.hbs",
      },
      // 5. Edit form
      {
        type: "add",
        path: "src/components/{{name}}/{{name}}EditForm.tsx",
        templateFile: "generators/templates/crud-edit.hbs",
      },
    ],
  });
}
