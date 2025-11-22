import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await axios.get(`${API_URL}/user/${user.id}`);
      setOrders(data);
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Mes commandes</h2>
      {orders.length === 0 ? <p>Aucune commande</p> : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order._id} className="p-4 border rounded-xl">
              <p><b>Commande :</b> {order._id}</p>
              <p><b>Produits :</b> {order.products.map(p => `${p.productId.name} x${p.quantity}`).join(", ")}</p>
              <p><b>Date :</b> {new Date(order.createdAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyOrders;
