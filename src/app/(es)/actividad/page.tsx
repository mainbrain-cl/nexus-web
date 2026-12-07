import { ActivityListPage, listMetadata } from "@/components/ActivityListPage";

export const metadata = listMetadata("es");

export default function ActivityPage() {
  return <ActivityListPage locale="es" />;
}
