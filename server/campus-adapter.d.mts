export function withCampusFixtures<T>(
  use: (client: {
    status: () => Promise<unknown>;
    catalog: (domain: string) => Promise<unknown>;
    listTools: () => Promise<string[]>;
  }) => Promise<T>,
): Promise<T>;
