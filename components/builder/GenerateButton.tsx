import Button from "../ui/Button";

type Props = {
  loading: boolean;
  onClick: () => void;
};

export default function GenerateButton({ loading, onClick }: Props) {
  return (
    <Button
      onClick={onClick}
      disabled={loading}
      className="w-full py-4 text-base font-bold tracking-tight shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          Tailoring Resume...
        </span>
      ) : (
        "Generate Resume →"
      )}
    </Button>
  );
}