import { ScrollView, StyleSheet, Text, View } from "react-native";

import UsersRow from "./UsersRow";
import UsersTableHeader from "./UsersTableHeader";

import { useUsers } from "../../../context/UsersContext";
import { useDevice } from "../../../responsive/useDevice";

export default function UsersTable({ search, role, status, page }: any) {

  const { users } = useUsers();
  const device = useDevice();

  const ITEMS_PER_PAGE = 5;

  // Apply search + filters
  const filteredUsers = users.filter((user: any) => {

    const searchMatch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.role.toLowerCase().includes(search.toLowerCase());

    const roleMatch = role ? user.role === role : true;
    const statusMatch = status ? user.status === status : true;

    return searchMatch && roleMatch && statusMatch;
  });

  // Pagination
  const startIndex = (page - 1) * ITEMS_PER_PAGE;

  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // ⭐ MOBILE CARD VIEW
  if (device === "mobile") {

    return (

      <View style={styles.mobileContainer}>

        {paginatedUsers.length === 0 ? (

          <Text style={styles.noData}>No users found</Text>

        ) : (

          paginatedUsers.map((user: any, index: number) => {

            const roleNumber =
              filteredUsers
                .slice(0, startIndex + index + 1)
                .filter((u: any) => u.role === user.role).length;

            return (

              <View key={user.id} style={styles.card}>

                <View style={styles.cardHeader}>
                  <Text style={styles.name}>{user.name}</Text>
                  <Text style={styles.role}>{user.role} #{roleNumber}</Text>
                </View>

                <Text style={styles.meta}>📧 {user.email}</Text>
                <Text style={styles.meta}>📞 {user.phone}</Text>
                <Text style={styles.meta}>Status: {user.status}</Text>

                {/* reuse row actions */}
                <UsersRow
                  user={user}
                  roleNumber={roleNumber}
                  isMobile
                />

              </View>

            );

          })

        )}

      </View>

    );

  }

  // ⭐ TABLET + DESKTOP TABLE VIEW
  return (

    <View style={styles.container}>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >

        <View
          style={[
            styles.table,
            device === "tablet" && styles.tabletTable
          ]}
        >

          <UsersTableHeader />

          {paginatedUsers.length === 0 ? (

            <Text style={styles.noData}>No users found</Text>

          ) : (

            paginatedUsers.map((user: any, index: number) => {

              const roleNumber =
                filteredUsers
                  .slice(0, startIndex + index + 1)
                  .filter((u: any) => u.role === user.role).length;

              return (
                <UsersRow
                  key={user.id}
                  user={user}
                  roleNumber={roleNumber}
                />
              );

            })

          )}

        </View>

      </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    width: "100%"
  },

  table: {
    flex: 1,
    width: "100%",
    minWidth: 1100,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 10
  },

  tabletTable: {
    minWidth: 800
  },

  noData: {
    padding: 20,
    textAlign: "center",
    color: "#6b7280"
  },

  /* ⭐ MOBILE CARD STYLES */

  mobileContainer: {
    width: "100%",
    gap: 12
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    elevation: 2
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8
  },

  name: {
    fontSize: 16,
    fontWeight: "600"
  },

  role: {
    color: "#6b7280"
  },

  meta: {
    color: "#4b5563",
    marginBottom: 4
  }

});