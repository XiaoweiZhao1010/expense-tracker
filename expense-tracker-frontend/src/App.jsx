import React, { useEffect, useState } from "react";
import "./index.css";
import "./i18n"; // Import i18n configuration
import { useTranslation } from "react-i18next";

const API_URL = "http://192.168.1.150:8080/api/expenses";

function App() {
  const { t, i18n } = useTranslation();
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", category: "" });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch expenses");
        return res.json();
      })
      .then(setExpenses)
      .catch(() => {
        alert(
          "Could not connect to backend. Please check your network and backend server."
        );
        setExpenses([]);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      const res = await fetch(`${API_URL}/${editing._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const updated = await res.json();
      setExpenses(
        expenses.map((exp) => (exp._id === updated._id ? updated : exp))
      );
      setEditing(null);
    } else {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const newExpense = await res.json();
      setExpenses([newExpense, ...expenses]);
    }
    setForm({ title: "", amount: "", category: "" });
  };

  const handleEdit = (exp) => {
    setForm({ title: exp.title, amount: exp.amount, category: exp.category });
    setEditing(exp);
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setExpenses(expenses.filter((exp) => exp._id !== id));
  };

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "2rem auto",
        padding: 20,
        border: "1px solid #cfd9b8ff",
        borderRadius: 8,
        backgroundColor: "#cfd9b8ff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        alignContent: "center",
        textAlign: "center",
        marginTop: 100,
      }}
    >
      <h1>{t("title")}</h1>
      <p
        style={{
          marginBottom: 10,
          fontSize: 16,
          color: "#333",
          textAlign: "right",
          marginRight: 40,
        }}
      >
        <button
          style={{
            backgroundColor: "blue",
            color: "white",
            border: "none",
            padding: "5px 10px",
            marginRight: 8,
            borderRadius: 4,
            cursor: "pointer",
          }}
          onClick={() => i18n.changeLanguage("en")}
        >
          EN
        </button>
        <button
          style={{
            backgroundColor: "green",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: 4,
            cursor: "pointer",
          }}
          onClick={() => i18n.changeLanguage("zh")}
        >
          中文
        </button>
      </p>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          name="title"
          placeholder={t("item")}
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          placeholder={t("amount")}
          value={form.amount}
          onChange={handleChange}
          required
        />
        <input
          name="category"
          placeholder={t("category")}
          value={form.category}
          onChange={handleChange}
          required
        />
        <button type="submit">{editing ? t("update") : t("add")}</button>
        {editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setForm({ title: "", amount: "", category: "" });
            }}
          >
            {t("cancel")}
          </button>
        )}
      </form>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {expenses.map((exp) => (
          <li
            key={exp._id}
            style={{
              marginBottom: 10,
              border: "1.5px solid",
              padding: 10,
              borderRadius: 8,
            }}
          >
            <strong>{exp.title}</strong> —— {t("$")}
            {exp.amount} [{exp.category}] <br />
            <small>
              {new Date(exp.date).toLocaleDateString(i18n.language, {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
              })}
            </small>
            <div>
              <button onClick={() => handleEdit(exp)}>{t("edit")}</button>
              <button
                onClick={() => handleDelete(exp._id)}
                style={{ marginLeft: 8 }}
              >
                {t("delete")}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p style={{ fontWeight: "bold", textAlign: "right", marginRight: 40 }}>
        {t("sum")}: {expenses.reduce((acc, exp) => acc + exp.amount, 0)}
      </p>
    </div>
  );
}

export default App;
