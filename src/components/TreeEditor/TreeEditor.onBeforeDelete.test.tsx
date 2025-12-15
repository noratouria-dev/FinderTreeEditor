import { render, screen, fireEvent, waitFor  } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import TreeEditor from "./TreeEditor";

describe("TreeEditor – onBeforeDelete (Teilbaum-Löschung)", () => {
    beforeEach(() => {
        vi.spyOn(window, "confirm").mockReset();
    });

    it("löscht ein Blatt ohne Confirm-Dialog", async () => {
        render(<TreeEditor />);

        const addAnswerButton = await screen.findByLabelText("Antwort hinzufügen");
        fireEvent.click(addAnswerButton);

        const addQuestionButtons = await screen.findAllByTitle("Frage hinzufügen");
        fireEvent.click(addQuestionButtons[0]); 

        const deleteButtons = await screen.findAllByTitle("Knoten löschen");
        const leavesBefore = screen.getAllByPlaceholderText(/Neue Frage.../);

        const leafDeleteButton = deleteButtons[deleteButtons.length - 1];
        fireEvent.click(leafDeleteButton);

        await waitFor(() => {
            const leavesAfter = screen.queryAllByPlaceholderText(/Neue Frage.../);
             expect(leavesAfter.length).toBe(leavesBefore.length - 1);
         });

  
        expect(window.confirm).not.toHaveBeenCalled();
    });

    it("fragt beim Löschen eines Teilbaums nach und entfernt Eltern + Kinder", async () => {
        vi.spyOn(window, "confirm").mockReturnValue(true);

        render(<TreeEditor />);

        const addAnswerButton = await screen.findByLabelText("Antwort hinzufügen");
        fireEvent.click(addAnswerButton);

        const addQuestionButtons = await screen.findAllByTitle("Frage hinzufügen");
        fireEvent.click(addQuestionButtons[0]);

        const questionsBefore = screen.getAllByPlaceholderText(/Neue Frage.../);
        const answersBefore = screen.getAllByPlaceholderText(/Neue Antwort.../);

        const deleteButtons = await screen.findAllByTitle("Knoten löschen");
        const deleteMiddle = deleteButtons[1]; 
        fireEvent.click(deleteMiddle);

        expect(window.confirm).toHaveBeenCalled();
        
        await waitFor(() => {

        const questionsAfter = screen.queryAllByPlaceholderText(/Neue Frage.../);
        const answersAfter = screen.queryAllByPlaceholderText(/Neue Antwort.../);
        expect(questionsAfter.length).toBeLessThan(questionsBefore.length);
        expect(answersAfter.length).toBeLessThan(answersBefore.length);
        });
    });

    it("bricht das Löschen ab, wenn der Confirm-Dialog negiert wird", async () => {
        vi.spyOn(window, "confirm").mockReturnValue(false);

        render(<TreeEditor />);

        const addAnswerButton = await screen.findByLabelText("Antwort hinzufügen");
        fireEvent.click(addAnswerButton);

        const addQuestionButtons = await screen.findAllByTitle("Frage hinzufügen");
        fireEvent.click(addQuestionButtons[0]);

        const questionsBefore = screen.getAllByPlaceholderText(/Neue Frage.../);
        const answersBefore = screen.getAllByPlaceholderText(/Neue Antwort.../);

        const deleteButtons = await screen.findAllByTitle("Knoten löschen");
        const deleteMiddle = deleteButtons[1];
        fireEvent.click(deleteMiddle);

        expect(window.confirm).toHaveBeenCalled();

        // Nichts darf gelöscht sein
        const questionsAfter = screen.getAllByPlaceholderText(/Neue Frage.../);
        const answersAfter = screen.getAllByPlaceholderText(/Neue Antwort.../);
        expect(questionsAfter.length).toBe(questionsBefore.length);
        expect(answersAfter.length).toBe(answersBefore.length);
    });
});
