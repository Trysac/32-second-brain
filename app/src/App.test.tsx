import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LlmHttpError } from "@bolete/engine";
import type { LlmPort } from "@bolete/engine";
import { App } from "./App";
import chatRaw from "../../seed/andina-chat.txt?raw";
import csvRaw from "../../seed/andina-stock.csv?raw";

const failing: LlmPort = {
  classify: async () => {
    throw new LlmHttpError(402);
  },
};

async function useSample() {
  const user = userEvent.setup();
  render(<App llm={failing} />);
  await user.click(screen.getByRole("button", { name: "Usar datos de ejemplo" }));
  return user;
}

async function upload(chat: string, csv: string) {
  const user = userEvent.setup();
  render(<App llm={failing} />);
  await user.upload(screen.getByLabelText("Chat de WhatsApp (.txt)"), new File([chat], "chat.txt", { type: "text/plain" }));
  await user.upload(screen.getByLabelText("Planilla de stock (.csv)"), new File([csv], "stock.csv", { type: "text/csv" }));
  await user.click(screen.getByRole("button", { name: "Analizar mis archivos" }));
  return user;
}

describe("onboarding", () => {
  it("lists what Bolete never asks for and offers the sample", () => {
    render(<App llm={failing} />);
    expect(screen.getByText(/credenciales de impuestos/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Usar datos de ejemplo" })).toBeInTheDocument();
  });

  it("shows a clear error for a chat that is not a WhatsApp export", async () => {
    await upload("hola esto no es un chat", csvRaw);
    expect(await screen.findByRole("alert")).toHaveTextContent("No reconocí el formato del chat");
  });

  it("shows a clear error for a sheet without a stock column", async () => {
    await upload(chatRaw, "nombre,color\nuno,rojo\n");
    expect(await screen.findByRole("alert")).toHaveTextContent(/stock/i);
  });
});

describe("R12 sample label", () => {
  it("labels the sample X-ray and shows 3 cited contradictions", async () => {
    await useSample();
    expect(await screen.findByText("Datos de ejemplo")).toBeVisible();
    const items = screen.getAllByRole("article");
    expect(items).toHaveLength(3);
    expect(within(items[0]!).getByText(/línea 11/i)).toBeInTheDocument();
    expect(within(items[0]!).getByText(/fila 2/i)).toBeInTheDocument();
  });

  it("labels the fallback when the service cannot be reached", async () => {
    await upload(chatRaw, csvRaw);
    expect(await screen.findByText("Datos de ejemplo")).toBeVisible();
    expect(screen.getByRole("status")).toHaveTextContent(/no pude consultar/i);
  });
});

describe("R11 tiers, draft and undo", () => {
  async function ledger() {
    const user = await useSample();
    await user.click(await screen.findByRole("button", { name: "Ver el libro de contradicciones" }));
    return { user, items: screen.getAllByRole("article") };
  }

  it("shows tier and the exact draft before approval", async () => {
    const { items } = await ledger();
    expect(items[0]).toHaveAttribute("data-tier", "azul");
    expect(items[2]).toHaveAttribute("data-tier", "rojo");
    expect(within(items[0]!).getByText(/se enviará este borrador/i)).toBeInTheDocument();
    expect(within(items[0]!).getByText(/te confirmamos 12 cajas de aceite/i)).toBeInTheDocument();
    expect(within(items[0]!).queryByRole("button", { name: "Deshacer" })).toBeNull();
  });

  it("approves a blue item and undoes it in one tap", async () => {
    const { user, items } = await ledger();
    await user.click(within(items[0]!).getByRole("button", { name: "Aprobar" }));
    expect(within(items[0]!).getByText("Aprobado")).toBeInTheDocument();
    await user.click(within(items[0]!).getByRole("button", { name: "Deshacer" }));
    expect(within(items[0]!).queryByText("Aprobado")).toBeNull();
    expect(within(items[0]!).getByRole("button", { name: "Aprobar" })).toBeInTheDocument();
  });

  it("asks for explicit confirmation on red items and offers no undo", async () => {
    const { user, items } = await ledger();
    const red = items[2]!;
    expect(within(red).getByText(/necesita también la aprobación de celia/i)).toBeInTheDocument();
    expect(within(red).getByRole("button", { name: "Aprobar" })).toBeDisabled();
    await user.click(within(red).getByRole("checkbox"));
    await user.click(within(red).getByRole("button", { name: "Aprobar" }));
    expect(within(red).getByText("Aprobado")).toBeInTheDocument();
    expect(within(red).queryByRole("button", { name: "Deshacer" })).toBeNull();
  });

  it("ends with Verificado, Supuesto and No pude revisar", async () => {
    await ledger();
    expect(screen.getByText(/Verificado: 2/)).toBeInTheDocument();
    expect(screen.getByText(/Supuesto: 1/)).toBeInTheDocument();
    expect(screen.getByText(/No pude revisar: 2/)).toBeInTheDocument();
    expect(screen.getByText(/\[FALTA: cantidad que llega el jueves\]/)).toBeInTheDocument();
  });
});

describe("use cases 2 and 3", () => {
  it("shows client rules with quote and reconfirm", async () => {
    const user = await useSample();
    await user.click(await screen.findByRole("button", { name: "Ver el libro de contradicciones" }));
    await user.click(screen.getByRole("tab", { name: "Reglas de clientes" }));
    expect(screen.getByText(/solo recibe antes de las 10/i)).toBeInTheDocument();
    await user.click(screen.getAllByRole("button", { name: "Reconfirmar" })[0]!);
    expect(screen.getByText(/reconfirmada hoy/i)).toBeInTheDocument();
  });

  it("shows only exceptions on the operations home and closes one in one tap", async () => {
    const user = await useSample();
    await user.click(await screen.findByRole("button", { name: "Ver el libro de contradicciones" }));
    await user.click(screen.getByRole("tab", { name: "Inicio de excepciones" }));
    const before = screen.getAllByRole("listitem").length;
    await user.click(screen.getAllByRole("button", { name: "Posponer" })[0]!);
    expect(screen.getAllByRole("listitem").length).toBe(before - 1);
  });
});
