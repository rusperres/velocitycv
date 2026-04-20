import Card from "../ui/Card";

type Props = {
  loading: boolean;
  pdfUrl: string;
};

export default function ResumePreview({ loading, pdfUrl }: Props) {
  return (
    <Card className="overflow-hidden border-[#2A3344] bg-[#111827]">
      <h2 className="font-bold text-xl mb-6 text-[#F9FAFB]">Preview</h2>

      {loading && (
        <div className="space-y-4 animate-soft-pulse">
          <div className="h-4 bg-[#1F2937] rounded w-3/4"></div>
          <div className="h-[500px] bg-[#1F2937] rounded border border-[#2A3344]"></div>
        </div>
      )}

      {!pdfUrl && !loading && (
        <div className="h-[500px] flex items-center justify-center border-2 border-dashed border-[#2A3344] rounded-xl text-[#9CA3AF]">
          Your generated resume will appear here.
        </div>
      )}

      {pdfUrl && (
        <div className="flex flex-col h-full animate-in fade-in duration-500">
          <p className="text-[#3B82F6] text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-[#3B82F6] animate-ping"></span>
            ✓ Resume Ready & Downloaded!
          </p>

          <iframe
            src={pdfUrl}
            className="w-full flex-grow border border-[#2A3344] rounded-xl min-h-[600px] shadow-2xl shadow-black/40"
            title="Resume Preview"
          />
        </div>
      )}
    </Card>
  );
}