import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";
import { useInventory } from "../hooks/useInventory";

function formatCurrency(value) {
  const number = Number.isNaN(Number(value)) ? 0 : Number(value);
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(number);
}

function formatLastUpdated(timestamp) {
  if (!timestamp) {
    return "Not updated yet";
  }
  const formatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
  return formatter.format(new Date(timestamp));
}

export default function ProductScreen() {
  const {
    product,
    lastUpdated,
    createProduct,
    incrementStock,
    decrementStock,
  } = useInventory();
  const [sku, setSku] = useState(product.sku);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(
    product.price ? String(product.price) : ""
  );
  const [initialStock, setInitialStock] = useState(
    product.quantity ? String(product.quantity) : ""
  );
  const [error, setError] = useState("");

  const quantity = product.quantity || 0;
  const isExistingProduct = !!product.sku;

  const disableRemove = quantity === 0;

  const summaryLabel = useMemo(() => {
    if (!isExistingProduct) {
      return "No product created yet";
    }
    return `${product.name} (${product.sku})`;
  }, [isExistingProduct, product.name, product.sku]);

  function handleCreateProduct() {
    setError("");
    if (!sku || !name) {
      setError("SKU and Name are required");
      return;
    }
    const numericPrice = Number(price);
    const numericQuantity = Number(initialStock || "0");
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setError("Price must be a non-negative number");
      return;
    }
    if (!Number.isInteger(numericQuantity) || numericQuantity < 0) {
      setError("Initial stock must be a non-negative whole number");
      return;
    }
    try {
      createProduct({
        sku,
        name,
        price: numericPrice,
        quantity: numericQuantity,
      });
    } catch (e) {
      setError(e.message);
    }
  }

  function handleIncrement() {
    try {
      incrementStock(1);
    } catch (e) {
      setError(e.message);
    }
  }

  function handleDecrement() {
    try {
      decrementStock(1);
    } catch (e) {
      setError(e.message);
    }
  }

  const behavior = Platform.OS === "ios" ? "padding" : "height";

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={behavior}
      keyboardVerticalOffset={64}
    >
      <ScrollView
        className="flex-1 bg-slate-50 p-4"
        contentContainerStyle={{ paddingBottom: 24, paddingTop: 4 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Product
        </Text>
        <Text className="mb-4 text-lg font-bold text-slate-900">
          Create and manage stock
        </Text>
        {!isExistingProduct ? (
          <Text className="mb-3 text-sm text-slate-500">No items found</Text>
        ) : null}
        <View className="-mx-2 flex-row flex-wrap">
          <View className="w-full px-2 md:w-1/2">
            <Card>
              <Text className="mb-4 text-sm font-semibold text-slate-800">
                Product details
              </Text>
              <Input
                label="SKU"
                value={sku}
                onChangeText={setSku}
                placeholder="SKU-001"
                autoCapitalize="characters"
              />
              <Input
                label="Name"
                value={name}
                onChangeText={setName}
                placeholder="Sample product"
                autoCapitalize="words"
              />
              <Input
                label="Price"
                value={price}
                onChangeText={setPrice}
                placeholder="0.00"
                keyboardType="decimal-pad"
              />
              <Input
                label="Initial stock"
                value={initialStock}
                onChangeText={setInitialStock}
                placeholder="0"
                keyboardType="number-pad"
              />
              {error ? (
                <Text className="mb-2 text-xs text-rose-600">{error}</Text>
              ) : null}
              <Button
                title={isExistingProduct ? "Update product" : "Create product"}
                onPress={handleCreateProduct}
              />
            </Card>
          </View>
          <View className="w-full px-2 md:w-1/2">
            <Card>
              <View className="mb-3 flex-row items-center justify-between">
                <View>
                  <Text className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Current stock
                  </Text>
                  <Text className="text-lg font-semibold text-slate-900">
                    {quantity}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-xs text-slate-500">Last updated</Text>
                  <Text className="text-xs font-medium text-slate-700">
                    {formatLastUpdated(lastUpdated)}
                  </Text>
                </View>
              </View>
              <View className="mb-3">
                <Text className="text-xs text-slate-500">{summaryLabel}</Text>
                <Text className="text-xs font-medium text-slate-700">
                  {isExistingProduct ? formatCurrency(product.price) : ""}
                </Text>
              </View>
              <View className="flex-row space-x-3">
                <View className="flex-1">
                  <Button title="Add 1" onPress={handleIncrement} />
                </View>
                <View className="flex-1">
                  <Button
                    title="Remove 1"
                    onPress={handleDecrement}
                    disabled={disableRemove}
                    variant="secondary"
                  />
                </View>
              </View>
            </Card>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
