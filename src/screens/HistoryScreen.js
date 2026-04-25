import React, { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { useInventory } from "../hooks/useInventory";
import Card from "../components/Card";
import Button from "../components/Button";

function formatTimestamp(timestamp) {
  const formatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
  return formatter.format(new Date(timestamp));
}

export default function HistoryScreen() {
  const { transactions, product } = useInventory();
  const pageSize = 10;
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(transactions.length / pageSize));

  const visibleTransactions = useMemo(() => {
    const end = page * pageSize;
    return transactions.slice(0, end);
  }, [transactions, page]);

  function handleLoadMore() {
    if (page < totalPages) {
      setPage((current) => current + 1);
    }
  }

  function renderTransaction(item) {
    const isAdd = item.type === "ADD";
    const color = isAdd ? "text-emerald-600" : "text-rose-600";
    const sign = isAdd ? "+" : "-";
    return (
      <View key={item.id} className="w-full px-2 pb-3 md:w-1/2 lg:w-1/3">
        <View className="rounded-lg border border-slate-200 bg-white p-3">
          <View className="mb-2 flex-row items-center justify-between">
            <Text className={`text-sm font-semibold ${color}`}>
              {sign}
              {item.amount} units
            </Text>
            <Text className="text-[10px] text-slate-400">{item.id}</Text>
          </View>
          <Text className="text-xs text-slate-500">
            {product.name || "Product"} • {item.sku}
          </Text>
          <Text className="mt-1 text-xs text-slate-500">
            {formatTimestamp(item.timestamp)}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-50 p-4">
      <Text className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
        History
      </Text>
      <Text className="mb-4 text-lg font-bold text-slate-900">
        Stock movements
      </Text>
      <Card>
        <View className="mb-3 flex-row items-center justify-between">
          <View>
            <Text className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Transactions
            </Text>
            <Text className="text-lg font-semibold text-slate-900">
              {transactions.length}
            </Text>
          </View>
          <View className="items-end">
            <Text className="text-xs text-slate-500">
              Page {page} of {totalPages}
            </Text>
          </View>
        </View>
        {transactions.length === 0 ? (
          <Text className="text-sm text-slate-500">No items found</Text>
        ) : (
          <>
            <View className="-mx-2 flex-row flex-wrap">
              {visibleTransactions.map(renderTransaction)}
            </View>
            {page < totalPages ? (
              <View className="mt-3">
                <Button
                  title="Load more"
                  onPress={handleLoadMore}
                  variant="secondary"
                />
              </View>
            ) : null}
          </>
        )}
      </Card>
    </View>
  );
}
