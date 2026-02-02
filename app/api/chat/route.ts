import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { messages, documents } = await request.json();

    if (!documents || documents.length === 0) {
      return NextResponse.json(
        { error: "No documents provided" },
        { status: 400 }
      );
    }

    // Build context from all documents
    const documentContext = documents
      .map((doc: { name: string; content: string }, index: number) => {
        return `Document ${index + 1}: ${doc.name}\n\n${doc.content}`;
      })
      .join("\n\n---\n\n");

    // Build conversation history
    const conversationHistory = messages
      .map((msg: { role: string; content: string }) => {
        return {
          role: msg.role,
          content: msg.content,
        };
      })
      .slice(0, -1); // Remove the last message (current user message)

    const currentUserMessage = messages[messages.length - 1].content;

    // Create system prompt with document context
    const systemPrompt = `You are a helpful AI assistant that analyzes PDF documents and answers questions about them. You have access to the following documents:

${documentContext}

Please provide accurate, detailed answers based solely on the content of these documents. If information is not present in the documents, clearly state that. When referencing specific information, mention which document it comes from.`;

    // Call Claude API
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        ...conversationHistory,
        {
          role: "user",
          content: currentUserMessage,
        },
      ],
    });

    const assistantMessage =
      response.content[0].type === "text" ? response.content[0].text : "";

    return NextResponse.json({
      message: assistantMessage,
    });
  } catch (error) {
    console.error("Error in chat:", error);
    return NextResponse.json(
      { error: "Failed to process chat request" },
      { status: 500 }
    );
  }
}
