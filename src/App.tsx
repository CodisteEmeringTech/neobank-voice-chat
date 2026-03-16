import { useConversation } from "@elevenlabs/react";
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { useSearchParams } from "react-router";
import { toast, Toaster } from "sonner";

function App() {
  const conversation = useConversation({
    agentId: "agent_01jzmacangfcs947efmwyn0g3g",
  });

  const hasStartedRef = useRef(false);

  const startConversation = useCallback(async () => {
    try {
      // Request microphone permission and start conversation
      await navigator.mediaDevices.getUserMedia({ audio: true });

      const session = await conversation.startSession();
      console.log("Conversation started:", session);
    } catch (error: any) {
      console.error("Failed to start conversation:", error);
      toast.error(
        error.message ||
          "Failed to start conversation. Please check your microphone permissions."
      );
    }
  }, [conversation]);

  const endConversation = useCallback(async () => {
    try {
      await conversation.endSession();
    } catch (error: any) {
      console.error("Failed to start conversation:", error);
      toast.error(error.message || "Failed to end conversation.");
    }
  }, [conversation]);

  const isConnected = conversation.status === "connected";
  const isConnecting = conversation.status === "connecting";

  const [searchParams] = useSearchParams();
  const isDarkMode = searchParams.get("theme") === "dark";

  useLayoutEffect(() => {
    try {
      const theme = searchParams.get("theme");
      if (theme) {
        document.documentElement.setAttribute("data-theme", theme);
        if (theme === "dark") {
          document.body.classList.add("dark");
        } else {
          document.body.classList.remove("dark");
        }
      } else {
        document.documentElement.removeAttribute("data-theme");
        document.body.classList.remove("dark");
      }
    } catch {
      //
    }
  }, [searchParams]);

  useEffect(() => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      startConversation();
    }
  }, [startConversation]);

  return (
    <>
      <Toaster richColors />
      <div className="flex flex-col h-dvh bg-white dark:bg-black transition-colors duration-300 bg-[url('/bg-2.png')] bg-size-[100%_200px] bg-bottom bg-repeat-x">
        <div className="flex items-center h-full flex-1 justify-center">
          <div className="text-center">
            <div className="relative">
              {isDarkMode ? (
                <Fragment>
                  <video
                    width="320"
                    height="240"
                    controls={false}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="auto"
                    onContextMenu={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseUp={(e) => e.preventDefault()}
                    onClick={(e) => e.preventDefault()}
                    onDoubleClick={(e) => e.preventDefault()}
                    onDrag={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    onDragEnd={(e) => e.preventDefault()}
                    onKeyDown={(e) => e.preventDefault()}
                    onKeyUp={(e) => e.preventDefault()}
                    onFocus={(e) => e.preventDefault()}
                    onBlur={(e) => e.preventDefault()}
                    style={{
                      display:
                        conversation.isSpeaking && isConnected
                          ? "none"
                          : "block",
                      pointerEvents: "none",
                    }}
                  >
                    <source
                      src="https://neo-bank-bot.s3.eu-central-1.amazonaws.com/voice-ai/dark-one.mp4"
                      type="video/mp4"
                    />
                  </video>
                  <video
                    width="320"
                    height="240"
                    controls={false}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="auto"
                    onContextMenu={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseUp={(e) => e.preventDefault()}
                    onClick={(e) => e.preventDefault()}
                    onDoubleClick={(e) => e.preventDefault()}
                    onDrag={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    onDragEnd={(e) => e.preventDefault()}
                    onKeyDown={(e) => e.preventDefault()}
                    onKeyUp={(e) => e.preventDefault()}
                    onFocus={(e) => e.preventDefault()}
                    onBlur={(e) => e.preventDefault()}
                    style={{
                      display:
                        conversation.isSpeaking && isConnected
                          ? "block"
                          : "none",
                      pointerEvents: "none",
                    }}
                  >
                    <source
                      src="https://neo-bank-bot.s3.eu-central-1.amazonaws.com/voice-ai/dark-two.mp4"
                      type="video/mp4"
                    />
                  </video>
                </Fragment>
              ) : (
                <Fragment>
                  <video
                    width="320"
                    height="240"
                    controls={false}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="auto"
                    onContextMenu={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseUp={(e) => e.preventDefault()}
                    onClick={(e) => e.preventDefault()}
                    onDoubleClick={(e) => e.preventDefault()}
                    onDrag={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    onDragEnd={(e) => e.preventDefault()}
                    onKeyDown={(e) => e.preventDefault()}
                    onKeyUp={(e) => e.preventDefault()}
                    onFocus={(e) => e.preventDefault()}
                    onBlur={(e) => e.preventDefault()}
                    style={{
                      display:
                        conversation.isSpeaking && isConnected
                          ? "none"
                          : "block",
                      pointerEvents: "none",
                    }}
                  >
                    <source
                      src="https://neo-bank-bot.s3.eu-central-1.amazonaws.com/voice-ai/light-one.mp4"
                      type="video/mp4"
                    />
                  </video>
                  <video
                    width="320"
                    height="240"
                    controls={false}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="auto"
                    onContextMenu={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseUp={(e) => e.preventDefault()}
                    onClick={(e) => e.preventDefault()}
                    onDoubleClick={(e) => e.preventDefault()}
                    onDrag={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    onDragEnd={(e) => e.preventDefault()}
                    onKeyDown={(e) => e.preventDefault()}
                    onKeyUp={(e) => e.preventDefault()}
                    onFocus={(e) => e.preventDefault()}
                    onBlur={(e) => e.preventDefault()}
                    style={{
                      display:
                        conversation.isSpeaking && isConnected
                          ? "block"
                          : "none",
                      pointerEvents: "none",
                    }}
                  >
                    <source
                      src="https://neo-bank-bot.s3.eu-central-1.amazonaws.com/voice-ai/light-two.mp4"
                      type="video/mp4"
                    />
                  </video>
                </Fragment>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center px-[30px] pb-[30px]">
          <button
            onClick={startConversation}
            disabled={isConnected || isConnecting}
          >
            {isConnecting ? (
              <div className="w-[48px] h-[48px] flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <img
                src={isDarkMode ? "/dark-mic.svg" : "/voice-button.svg"}
                alt="Start Conversation"
              />
            )}
          </button>

          {isConnected ? (
            <button onClick={endConversation} className="ms-auto">
              <img
                src={isDarkMode ? "/dark-cancel.svg" : "/cancel-button.svg"}
                alt="End Conversation"
              />
            </button>
          ) : null}
        </div>
      </div>
    </>
  );
}

export default App;
