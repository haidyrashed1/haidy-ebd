
import * as db from "./orders-db.js";

export async function loadOrders() {
  return await db.findAllOrders();
}

export function myOrders(orders) {
  return orders.filter(
    order => order.city === "Cairo" && order.status === "cancelled"
  );
}

export function summarize(orders) {
  return orders.reduce(
    (total, order) => total + order.price * order.quantity,
    0
  );
}

export async function describeOrder(id) {
  try {
    const order = await db.findOrderById(id);
    return `${order.student}: ${order.item} x${order.quantity}`;
  } catch {
    return `Could not find order ${id}`;
  }
}

export function toJsonLines(orders) {
  return JSON.stringify(
    orders.map(order => ({
      student: order.student,
      item: order.item
    }))
  );
}
