export type Status = "active" | "invited" | "suspended";
// a type alias, not an interface, so that a member fits the table's `Record<string, unknown>` rows
export type Member = {
  id: number;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Member";
  status: Status;
  joined: string;
};
export const statusColor: Record<Status, "success" | "warning" | "danger"> = {
  active: "success",
  invited: "warning",
  suspended: "danger",
};
