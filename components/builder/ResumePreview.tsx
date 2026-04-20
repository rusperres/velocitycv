type Props = {
  loading: boolean;
  pdfUrl: string;
};

export default function ResumePreview({ loading, pdfUrl }: Props) {
  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm overflow-hidden">
      <h2 className="font-semibold text-lg mb-4">AI Output</h2>

      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-[400px] bg-gray-100 rounded"></div>
        </div>
      )}

      {!pdfUrl && !loading && (
        <p className="text-gray-500 text-sm">
          Your generated resume will appear here.
        </p>
      )}

      {pdfUrl && (
        <div className="flex flex-col h-full">
          <p className="text-green-600 text-sm font-medium mb-2">
            ✓ Resume Ready & Downloaded!
          </p>

          <iframe
            src={pdfUrl}
            className="w-full flex-grow border rounded-lg min-h-[500px]"
            title="Resume Preview"
          />
        </div>
      )}
    </div>
  );
}