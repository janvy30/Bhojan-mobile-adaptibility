import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";

import ResponsiveContainer from "../../src/responsive/ResponsiveContainer";

import ClientsSection from "../../src/components/dashboard/ClientsSection";
import DashboardHeader from "../../src/components/dashboard/DashboardHeader";
import StatsCards from "../../src/components/dashboard/StatsCards";
import CustomizeColumnsModal from "../../src/components/dashboard/CustomizeColumnsModal";

import {
  COLUMN_STORAGE_KEY,
  defaultColumns,
  mergeSavedColumns
} from "../../src/constants/clientColumns";

import { getStorage, setStorage } from "../../src/platform/storage";

export default function Dashboard() {

  const [columns, setColumns] = useState<any[]>([]);
  const [showCustomize, setShowCustomize] = useState(false);

  // LOAD saved column settings (mobile + web safe)
  useEffect(() => {
    async function loadColumns() {
      const saved = await getStorage(COLUMN_STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setColumns(mergeSavedColumns(parsed));
      } else {
        setColumns(defaultColumns);
      }
    }

    loadColumns();
  }, []);

  // SAVE column settings
  useEffect(() => {
    async function saveColumns() {
      if (columns.length > 0) {
        await setStorage(
          COLUMN_STORAGE_KEY,
          JSON.stringify(columns)
        );
      }
    }

    saveColumns();
  }, [columns]);

  return (
    <ResponsiveContainer>

      {/* HEADER */}
      <DashboardHeader
        onCustomizeColumns={() => setShowCustomize(true)}
      />

      {/* STATS */}
      <StatsCards />

      {/* CLIENTS */}
      <ClientsSection columns={columns} />

      {/* MODAL */}
      <CustomizeColumnsModal
        visible={showCustomize}
        columns={columns}
        setColumns={setColumns}
        onClose={() => setShowCustomize(false)}
      />

    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC"
  }
});