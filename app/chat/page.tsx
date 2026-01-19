"use client";
import { Fragment, useState } from "react";
import { useChat } from "@ai-sdk/react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Response } from "@/components/ai-elements/response";
import { Loader } from "@/components/ai-elements/loader";
interface MessagePart {
  type: string;
  text?: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  parts: MessagePart[];
}
export default function ChatPage() {
  const [input, setInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // Pour afficher le loader dès l'envoi
  const { messages, sendMessage, status } = useChat();
  const handleSubmit = async (message: PromptInputMessage) => {
    if (!message.text?.trim()) return;

    // 1. On affiche le loader immédiatement
    setIsSubmitting(true);
    // 2. On vide l'input tout de suite (meilleure UX)
    setInput("");

    try {
      // Envoi réel du message
      await sendMessage({
        text: message.text,
      });
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
      // Optionnel : tu peux ajouter une notification d'erreur ici
    } finally {
      // On cache notre loader "manuel" une fois que le statut change
      // (normalement le status "streaming" prendra le relais)
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 relative size-full h-[calc(100vh-4rem)]">
      {/* Contenu principal */}
      <div className="max-w-5xl mx-auto px-6 py-6 relative h-[calc(100vh-88px)]">
        <div className="flex flex-col size-full">
          <Conversation className="h-full flex-1">
            <ConversationContent className="space-y-6 pb-12">
              {/* Écran d'accueil quand pas de messages */}
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mb-6 shadow-inner">
                    <svg
                      className="w-10 h-10 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-700 mb-2">
                    Commencez la conversation
                  </h2>
                  <p className="text-slate-500 max-w-md mb-8">
                    Posez n&apos;importe quelle question et obtenez des réponses
                    basées sur vos documents
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                    {[
                      "Qu'est-ce que React ?",
                      "Explique-moi le RAG",
                      "Comment améliorer mes performances ?",
                      "Résume mes documents",
                    ].map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => setInput(suggestion)}
                        className="px-4 py-3 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all text-sm text-left text-slate-700 hover:text-blue-600"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Affichage des messages */}
              {/* Affichage des messages */}
              {messages.map((message: ChatMessage) => (
                <div key={message.id}>
                  {message.parts?.map((part: MessagePart, i: number) => {
                    if (part.type !== "text") return null;

                    return (
                      <Fragment key={`${message.id}-${i}`}>
                        <Message
                          from={message.role}
                          className={
                            message.role === "user"
                              ? "flex justify-end"
                              : "flex justify-start"
                          }
                        >
                          <MessageContent
                            className={`
                max-w-[85%] rounded-2xl px-5 py-3 shadow-sm
                ${
                  message.role === "user"
                    ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white"
                    : "bg-white border border-slate-200 text-slate-800"
                }
              `}
                          >
                            <Response className="prose prose-sm max-w-none">
                              {part.text}
                            </Response>
                          </MessageContent>
                        </Message>
                      </Fragment>
                    );
                  })}
                </div>
              ))}
              {/* Loader : affiché quand on envoie + pendant toute la génération */}
              {(isSubmitting ||
                status === "submitted" ||
                status === "streaming") && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl px-5 py-3 shadow-sm border border-slate-200">
                    <Loader />
                  </div>
                </div>
              )}
            </ConversationContent>

            <ConversationScrollButton />
          </Conversation>

          {/* Zone de saisie - style moderne 2025 */}
          <div className="mt-6 bg-white rounded-2xl shadow-xl border border-slate-200/70 hover:border-blue-300/50 transition-all duration-200">
            <PromptInput onSubmit={handleSubmit}>
              <PromptInputBody className="relative flex items-end gap-4 p-5">
                <PromptInputTextarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Posez votre question ici..."
                  className={`
                    flex-1 resize-none border-0 focus:ring-0 bg-transparent
                    text-slate-800 placeholder:text-slate-400
                    text-base leading-6
                    min-h-[52px] max-h-[220px]
                    pr-16           // espace pour le bouton rond à droite
                  `}
                />

                <PromptInputSubmit
                  className={`
                    absolute right-6 bottom-6
                    w-11 h-11
                    bg-gradient-to-br from-blue-500 to-indigo-600
                    hover:from-blue-600 hover:to-indigo-700
                    text-white rounded-full
                    flex items-center justify-center
                    shadow-md hover:shadow-lg
                    transition-all duration-200
                    disabled:opacity-40 disabled:cursor-not-allowed
                  `}
                  disabled={!input.trim() || isSubmitting}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </PromptInputSubmit>
              </PromptInputBody>
            </PromptInput>
          </div>
        </div>
      </div>
    </div>
  );
}
