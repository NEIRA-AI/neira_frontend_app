export function testPromptVariableNames(template: string): string[] {
  return [
    ...new Set(
      [...template.matchAll(/\{\{\s*([A-Za-z_][A-Za-z0-9_]{0,63})\s*\}\}/g)]
        .map((match) => match[1])
        .filter((name): name is string => Boolean(name)),
    ),
  ];
}
