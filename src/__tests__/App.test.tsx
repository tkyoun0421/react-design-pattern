import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe("Todo App", () => {
  test("할 일을 추가하면 리스트에 나타나고 입력창이 비워진다", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole("textbox", { name: /할 일/i });
    const addButton = screen.getByRole("button", { name: /추가/i });

    await user.type(input, "첫 번째 할 일");
    await user.click(addButton);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(within(items[0]).getByText("첫 번째 할 일")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  test("체크박스를 클릭하면 완료 상태가 토글된다", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole("textbox", { name: /할 일/i });
    const addButton = screen.getByRole("button", { name: /추가/i });

    await user.type(input, "todo A");
    await user.click(addButton);

    const item = screen.getByRole("listitem");
    const checkbox = within(item).getByRole("checkbox", { name: /완료/i });

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  test("삭제 버튼을 누르면 항목이 제거된다", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole("textbox", { name: /할 일/i });
    const addButton = screen.getByRole("button", { name: /추가/i });

    await user.type(input, "todo A");
    await user.click(addButton);
    await user.type(input, "todo B");
    await user.click(addButton);

    let items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);

    const deleteButtonA = within(items[0]).getByRole("button", { name: /삭제/i });
    await user.click(deleteButtonA);

    items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(within(items[0]).getByText("todo B")).toBeInTheDocument();
  });

  test("필터 버튼(전체/진행중/완료)로 보이는 항목이 바뀐다", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole("textbox", { name: /할 일/i });
    const addButton = screen.getByRole("button", { name: /추가/i });

    // 2개 추가
    await user.type(input, "A");
    await user.click(addButton);
    await user.type(input, "B");
    await user.click(addButton);

    // A를 완료 처리
    const items = screen.getAllByRole("listitem");
    const checkboxA = within(items[0]).getByRole("checkbox", { name: /완료/i });
    await user.click(checkboxA);

    const allButton = screen.getByRole("button", { name: /전체/i });
    const activeButton = screen.getByRole("button", { name: /진행중/i });
    const completedButton = screen.getByRole("button", { name: /완료$/i });

    // 전체: A, B
    await user.click(allButton);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);

    // 진행중: B
    await user.click(activeButton);
    const activeItems = screen.getAllByRole("listitem");
    expect(activeItems).toHaveLength(1);
    expect(within(activeItems[0]).getByText("B")).toBeInTheDocument();

    // 완료: A
    await user.click(completedButton);
    const completedItems = screen.getAllByRole("listitem");
    expect(completedItems).toHaveLength(1);
    expect(within(completedItems[0]).getByText("A")).toBeInTheDocument();
  });
});
