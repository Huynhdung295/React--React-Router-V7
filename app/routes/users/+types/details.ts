export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  joinDate: string;
  lastLogin: string;
}

export interface Activity {
  id: number;
  action: string;
  timestamp: string;
  ip: string;
}

export interface LoaderData {
  user: User;
  activities: Activity[];
}

export interface LoaderArgs {
  request: Request;
  params: Record<string, string>;
}

export interface ComponentProps {
  loaderData: LoaderData;
}

export namespace Route {
  export type LoaderArgs = LoaderArgs;
  export type ComponentProps = ComponentProps;
}