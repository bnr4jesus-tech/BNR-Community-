
interface BibleApiVerse {
    book_id: string;
    book_name: string;
    chapter: number;
    verse: number;
    text: string;
}

interface BibleApiResponse {
    reference: string;
    verses: BibleApiVerse[];
    text: string;
    translation_id: string;
    translation_name: string;
    translation_note: string;
}

/**
 * Fetches the text for a specific chapter of a book from the Bible API.
 * @param book The name of the book (e.g., "John").
 * @param chapter The chapter number.
 * @returns A promise that resolves to an object containing the formatted text and reference.
 */
export const fetchChapterText = async (book: string, chapter: number): Promise<{ text: string, reference: string }> => {
    const url = `https://bible-api.com/${encodeURIComponent(book)}+${chapter}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            // The API might return a 404 for invalid chapters/books in a non-ok response
            const errorData = await response.json().catch(() => null);
            if (errorData && errorData.error) {
                 throw new Error(errorData.error);
            }
            throw new Error('Network response was not ok.');
        }
        
        const data: BibleApiResponse = await response.json();

        // The API returns the full chapter text in a single 'text' property, which is convenient.
        // We can use it directly. We also return the reference for display.
        if (!data.text) {
            throw new Error("The requested chapter or book could not be found.");
        }
        
        return {
            text: data.text.trim(),
            reference: data.reference,
        };

    } catch (error) {
        console.error('Error fetching Bible chapter:', error);
        throw new Error('Failed to load the Bible passage. Please check the book and chapter and try again.');
    }
};
