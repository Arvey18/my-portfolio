/** Theme store state: the current style ('light' or 'dark') and the action to change it. */
export type Theme = {
  style: string;
  changeTheme: (style: string) => void;
};
