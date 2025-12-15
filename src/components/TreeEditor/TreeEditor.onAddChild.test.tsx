import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import TreeEditor from "./TreeEditor";

describe("TreeEditor – onAddChild", () => {
    beforeEach(() => {
        vi.spyOn(window, "alert").mockImplementation(() => {});
    });

    it("erstellt eine Antwort als Kind einer Frage", async () => {
        render(<TreeEditor />);
        const addAnswerButton =await screen.findByLabelText("Antwort hinzufügen");

        const answersBefore = screen.queryAllByPlaceholderText(/Neue Antwort.../);

        fireEvent.click(addAnswerButton);

        const answersAfter = await screen.findAllByPlaceholderText(/Neue Antwort.../);
        expect(answersAfter.length).toBe(answersBefore.length + 1);
    });

    it("verhindert mehr als eine Folgefrage bei einer Antwort", async () => {
        render(<TreeEditor />);

        const addAnswerButton = await screen.findByLabelText("Antwort hinzufügen");
        fireEvent.click(addAnswerButton);

        const addQuestionButtons = await screen.findAllByTitle("Frage hinzufügen");

        const firstAnswerAddQuestionButton = addQuestionButtons[0];

        const questionsBefore = screen.queryAllByPlaceholderText(/Neue Frage.../);
        fireEvent.click(firstAnswerAddQuestionButton);
        const questionsAfterFirst = await screen.findAllByPlaceholderText(/Neue Frage.../);
        expect(questionsAfterFirst.length).toBe(questionsBefore.length + 1);

        fireEvent.click(firstAnswerAddQuestionButton);
        expect(window.alert).toHaveBeenCalledWith(
            "Eine Antwort kann nur zu einer einzigen Folgefrage führen."
        );

        const questionsAfterSecond = screen.getAllByPlaceholderText(/Neue Frage.../);
        expect(questionsAfterSecond.length).toBe(questionsAfterFirst.length);
    });
});
